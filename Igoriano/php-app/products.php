<?php
require_once 'config/database.php';
require_once 'includes/functions.php';

session_start();

$database = new Database();
$db = $database->getConnection();

// Processar ações
$message = '';
$messageType = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['action'])) {
        switch ($_POST['action']) {
            case 'create':
                $requiredFields = ['name', 'sku', 'price'];
                $errors = validateRequired($requiredFields, $_POST);
                
                if (empty($errors)) {
                    $productData = [
                        'name' => sanitizeInput($_POST['name']),
                        'slug' => generateSlug($_POST['name']),
                        'description' => sanitizeInput($_POST['description'] ?? ''),
                        'short_description' => sanitizeInput($_POST['short_description'] ?? ''),
                        'sku' => sanitizeInput($_POST['sku']),
                        'price' => floatval($_POST['price']),
                        'sale_price' => !empty($_POST['sale_price']) ? floatval($_POST['sale_price']) : null,
                        'stock_quantity' => intval($_POST['stock_quantity'] ?? 0),
                        'category_id' => !empty($_POST['category_id']) ? intval($_POST['category_id']) : null,
                        'brand' => sanitizeInput($_POST['brand'] ?? ''),
                        'status' => $_POST['status'] ?? 'active'
                    ];
                    
                    if (createProduct($db, $productData)) {
                        $message = 'Produto criado com sucesso!';
                        $messageType = 'success';
                    } else {
                        $message = 'Erro ao criar produto.';
                        $messageType = 'error';
                    }
                } else {
                    $message = implode('<br>', $errors);
                    $messageType = 'error';
                }
                break;
        }
    }
}

// Buscar produtos e categorias
$products = getAllProducts($db);
$categories = getAllCategories($db);
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gerenciar Produtos - Sistema PHP</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#3B82F6',
                        secondary: '#8B5CF6',
                        accent: '#F59E0B'
                    }
                }
            }
        }
    </script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-gray-50 min-h-screen">
    <!-- Navigation -->
    <nav class="bg-white shadow-lg border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <h1 class="text-2xl font-bold text-primary">
                            <i class="fas fa-database mr-2"></i>
                            Sistema PHP
                        </h1>
                    </div>
                    <div class="hidden md:ml-6 md:flex md:space-x-8">
                        <a href="index.php" class="text-gray-500 hover:text-gray-700 px-1 pt-1 pb-4 text-sm font-medium">
                            Dashboard
                        </a>
                        <a href="users.php" class="text-gray-500 hover:text-gray-700 px-1 pt-1 pb-4 text-sm font-medium">
                            Usuários
                        </a>
                        <a href="products.php" class="text-primary border-b-2 border-primary px-1 pt-1 pb-4 text-sm font-medium">
                            Produtos
                        </a>
                    </div>
                </div>
                <div class="flex items-center space-x-4">
                    <button onclick="openModal('productModal')" class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                        <i class="fas fa-plus mr-2"></i>
                        Novo Produto
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
            <div class="flex justify-between items-center mb-8">
                <h2 class="text-3xl font-bold text-gray-900">Gerenciar Produtos</h2>
                <div class="text-sm text-gray-500">
                    Total: <?php echo count($products); ?> produtos
                </div>
            </div>

            <!-- Messages -->
            <?php if (!empty($message)): ?>
                <div class="mb-6 p-4 rounded-lg <?php echo $messageType === 'success' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'; ?>">
                    <div class="flex items-center">
                        <i class="fas <?php echo $messageType === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'; ?> mr-2"></i>
                        <?php echo $message; ?>
                    </div>
                </div>
            <?php endif; ?>

            <!-- Products Grid -->
            <?php if (empty($products)): ?>
                <div class="bg-white shadow-lg rounded-lg border border-gray-200 p-12 text-center">
                    <i class="fas fa-box text-6xl text-gray-300 mb-4"></i>
                    <h3 class="text-lg font-medium text-gray-900 mb-2">Nenhum produto encontrado</h3>
                    <p class="text-gray-500 mb-6">Comece criando seu primeiro produto.</p>
                    <button onclick="openModal('productModal')" class="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
                        <i class="fas fa-plus mr-2"></i>
                        Criar Primeiro Produto
                    </button>
                </div>
            <?php else: ?>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <?php foreach ($products as $product): ?>
                        <div class="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                            <!-- Product Image Placeholder -->
                            <div class="h-48 bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                                <i class="fas fa-image text-white text-4xl opacity-50"></i>
                            </div>
                            
                            <!-- Product Info -->
                            <div class="p-6">
                                <div class="flex justify-between items-start mb-2">
                                    <h3 class="text-lg font-semibold text-gray-900 line-clamp-2">
                                        <?php echo htmlspecialchars($product['name']); ?>
                                    </h3>
                                    <?php echo getStatusBadge($product['status']); ?>
                                </div>
                                
                                <p class="text-sm text-gray-600 mb-3 line-clamp-2">
                                    <?php echo htmlspecialchars($product['short_description'] ?: $product['description']); ?>
                                </p>
                                
                                <div class="space-y-2 mb-4">
                                    <div class="flex justify-between text-sm">
                                        <span class="text-gray-500">SKU:</span>
                                        <span class="font-medium"><?php echo htmlspecialchars($product['sku']); ?></span>
                                    </div>
                                    
                                    <div class="flex justify-between text-sm">
                                        <span class="text-gray-500">Categoria:</span>
                                        <span class="font-medium">
                                            <?php echo $product['category_name'] ? htmlspecialchars($product['category_name']) : 'Sem categoria'; ?>
                                        </span>
                                    </div>
                                    
                                    <div class="flex justify-between text-sm">
                                        <span class="text-gray-500">Estoque:</span>
                                        <span class="font-medium <?php echo $product['stock_quantity'] > 0 ? 'text-green-600' : 'text-red-600'; ?>">
                                            <?php echo $product['stock_quantity']; ?> unidades
                                        </span>
                                    </div>
                                </div>
                                
                                <!-- Price -->
                                <div class="mb-4">
                                    <?php if ($product['sale_price'] && $product['sale_price'] < $product['price']): ?>
                                        <div class="flex items-center space-x-2">
                                            <span class="text-lg font-bold text-green-600">
                                                <?php echo formatCurrency($product['sale_price']); ?>
                                            </span>
                                            <span class="text-sm text-gray-500 line-through">
                                                <?php echo formatCurrency($product['price']); ?>
                                            </span>
                                        </div>
                                    <?php else: ?>
                                        <span class="text-lg font-bold text-gray-900">
                                            <?php echo formatCurrency($product['price']); ?>
                                        </span>
                                    <?php endif; ?>
                                </div>
                                
                                <!-- Actions -->
                                <div class="flex space-x-2">
                                    <button class="flex-1 bg-primary text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
                                        <i class="fas fa-edit mr-1"></i>
                                        Editar
                                    </button>
                                    <button class="bg-red-50 text-red-600 hover:bg-red-100 px-3 py-2 rounded-lg transition-colors">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>
    </main>

    <!-- Product Modal -->
    <div id="productModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 hidden z-50">
        <div class="flex items-center justify-center min-h-screen p-4">
            <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-screen overflow-y-auto">
                <div class="px-6 py-4 border-b border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-900">Novo Produto</h3>
                </div>
                
                <form method="POST" class="p-6">
                    <input type="hidden" name="action" value="create">
                    
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <!-- Left Column -->
                        <div class="space-y-6">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Nome do Produto *</label>
                                <input type="text" name="name" required
                                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">SKU *</label>
                                <input type="text" name="sku" required
                                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                            </div>
                            
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Preço *</label>
                                    <input type="number" name="price" step="0.01" required
                                           class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Preço Promocional</label>
                                    <input type="number" name="sale_price" step="0.01"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                                </div>
                            </div>
                            
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
                                    <select name="category_id" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                                        <option value="">Selecione uma categoria</option>
                                        <?php foreach ($categories as $category): ?>
                                            <option value="<?php echo $category['id']; ?>">
                                                <?php echo htmlspecialchars($category['name']); ?>
                                            </option>
                                        <?php endforeach; ?>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Marca</label>
                                    <input type="text" name="brand"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                                </div>
                            </div>
                            
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Quantidade em Estoque</label>
                                    <input type="number" name="stock_quantity" value="0"
                                           class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
                                    <select name="status" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                                        <option value="active">Ativo</option>
                                        <option value="inactive">Inativo</option>
                                        <option value="draft">Rascunho</option>
                                        <option value="out_of_stock">Fora de Estoque</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Right Column -->
                        <div class="space-y-6">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Descrição Curta</label>
                                <textarea name="short_description" rows="3"
                                          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                          placeholder="Breve descrição do produto..."></textarea>
                            </div>
                            
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Descrição Completa</label>
                                <textarea name="description" rows="8"
                                          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                          placeholder="Descrição detalhada do produto..."></textarea>
                            </div>
                            
                            <!-- Image Upload Placeholder -->
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Imagens do Produto</label>
                                <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                    <i class="fas fa-cloud-upload-alt text-3xl text-gray-400 mb-2"></i>
                                    <p class="text-sm text-gray-500">Clique para fazer upload ou arraste as imagens aqui</p>
                                    <p class="text-xs text-gray-400 mt-1">PNG, JPG, GIF até 10MB</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-200">
                        <button type="button" onclick="closeModal('productModal')"
                                class="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                            Cancelar
                        </button>
                        <button type="submit"
                                class="px-6 py-2 bg-primary text-white hover:bg-blue-600 rounded-lg transition-colors">
                            <i class="fas fa-save mr-2"></i>
                            Criar Produto
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <script>
        function openModal(modalId) {
            document.getElementById(modalId).classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.add('hidden');
            document.body.style.overflow = 'auto';
        }

        // Close modal when clicking outside
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('bg-gray-600')) {
                closeModal('productModal');
            }
        });

        // Escape key to close modals
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal('productModal');
            }
        });

        // Auto-generate SKU from product name
        document.querySelector('input[name="name"]').addEventListener('input', function(e) {
            const name = e.target.value;
            const sku = name.toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 10);
            if (sku && !document.querySelector('input[name="sku"]').value) {
                document.querySelector('input[name="sku"]').value = sku + Math.floor(Math.random() * 1000);
            }
        });
    </script>
</body>
</html>
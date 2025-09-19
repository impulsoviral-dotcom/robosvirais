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
                $requiredFields = ['name', 'email', 'password'];
                $errors = validateRequired($requiredFields, $_POST);
                
                if (empty($errors)) {
                    $userData = [
                        'name' => sanitizeInput($_POST['name']),
                        'email' => sanitizeInput($_POST['email']),
                        'password' => $_POST['password'],
                        'phone' => sanitizeInput($_POST['phone'] ?? ''),
                        'address' => sanitizeInput($_POST['address'] ?? ''),
                        'city' => sanitizeInput($_POST['city'] ?? ''),
                        'state' => sanitizeInput($_POST['state'] ?? ''),
                        'zip_code' => sanitizeInput($_POST['zip_code'] ?? ''),
                        'birth_date' => $_POST['birth_date'] ?? null,
                        'gender' => $_POST['gender'] ?? null
                    ];
                    
                    if (createUser($db, $userData)) {
                        $message = 'Usuário criado com sucesso!';
                        $messageType = 'success';
                    } else {
                        $message = 'Erro ao criar usuário.';
                        $messageType = 'error';
                    }
                } else {
                    $message = implode('<br>', $errors);
                    $messageType = 'error';
                }
                break;
                
            case 'update':
                $id = intval($_POST['id']);
                $userData = [
                    'name' => sanitizeInput($_POST['name']),
                    'email' => sanitizeInput($_POST['email']),
                    'phone' => sanitizeInput($_POST['phone'] ?? ''),
                    'address' => sanitizeInput($_POST['address'] ?? ''),
                    'city' => sanitizeInput($_POST['city'] ?? ''),
                    'state' => sanitizeInput($_POST['state'] ?? ''),
                    'zip_code' => sanitizeInput($_POST['zip_code'] ?? ''),
                    'birth_date' => $_POST['birth_date'] ?? null,
                    'gender' => $_POST['gender'] ?? null
                ];
                
                if (!empty($_POST['password'])) {
                    $userData['password'] = $_POST['password'];
                }
                
                if (updateUser($db, $id, $userData)) {
                    $message = 'Usuário atualizado com sucesso!';
                    $messageType = 'success';
                } else {
                    $message = 'Erro ao atualizar usuário.';
                    $messageType = 'error';
                }
                break;
                
            case 'delete':
                $id = intval($_POST['id']);
                if (deleteUser($db, $id)) {
                    $message = 'Usuário deletado com sucesso!';
                    $messageType = 'success';
                } else {
                    $message = 'Erro ao deletar usuário.';
                    $messageType = 'error';
                }
                break;
        }
    }
}

// Buscar usuários
$users = getAllUsers($db);
$editUser = null;

if (isset($_GET['edit'])) {
    $editUser = getUserById($db, intval($_GET['edit']));
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gerenciar Usuários - Sistema PHP</title>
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
                        <a href="users.php" class="text-primary border-b-2 border-primary px-1 pt-1 pb-4 text-sm font-medium">
                            Usuários
                        </a>
                        <a href="products.php" class="text-gray-500 hover:text-gray-700 px-1 pt-1 pb-4 text-sm font-medium">
                            Produtos
                        </a>
                    </div>
                </div>
                <div class="flex items-center space-x-4">
                    <button onclick="openModal('userModal')" class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                        <i class="fas fa-plus mr-2"></i>
                        Novo Usuário
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
            <div class="flex justify-between items-center mb-8">
                <h2 class="text-3xl font-bold text-gray-900">Gerenciar Usuários</h2>
                <div class="text-sm text-gray-500">
                    Total: <?php echo count($users); ?> usuários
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

            <!-- Users Table -->
            <div class="bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden">
                <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
                    <h3 class="text-lg font-semibold text-gray-900">Lista de Usuários</h3>
                </div>
                
                <?php if (empty($users)): ?>
                    <div class="p-12 text-center">
                        <i class="fas fa-users text-6xl text-gray-300 mb-4"></i>
                        <h3 class="text-lg font-medium text-gray-900 mb-2">Nenhum usuário encontrado</h3>
                        <p class="text-gray-500 mb-6">Comece criando seu primeiro usuário.</p>
                        <button onclick="openModal('userModal')" class="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
                            <i class="fas fa-plus mr-2"></i>
                            Criar Primeiro Usuário
                        </button>
                    </div>
                <?php else: ?>
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-gray-200">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Usuário
                                    </th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Contato
                                    </th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Localização
                                    </th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Data de Criação
                                    </th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Ações
                                    </th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y divide-gray-200">
                                <?php foreach ($users as $user): ?>
                                    <tr class="hover:bg-gray-50">
                                        <td class="px-6 py-4 whitespace-nowrap">
                                            <div class="flex items-center">
                                                <div class="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                                    <span class="text-primary font-semibold text-lg">
                                                        <?php echo strtoupper(substr($user['name'], 0, 1)); ?>
                                                    </span>
                                                </div>
                                                <div class="ml-4">
                                                    <div class="text-sm font-medium text-gray-900">
                                                        <?php echo htmlspecialchars($user['name']); ?>
                                                    </div>
                                                    <div class="text-sm text-gray-500">
                                                        <?php echo ucfirst($user['role']); ?>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap">
                                            <div class="text-sm text-gray-900"><?php echo htmlspecialchars($user['email']); ?></div>
                                            <?php if (!empty($user['phone'])): ?>
                                                <div class="text-sm text-gray-500"><?php echo htmlspecialchars($user['phone']); ?></div>
                                            <?php endif; ?>
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap">
                                            <?php if (!empty($user['city']) || !empty($user['state'])): ?>
                                                <div class="text-sm text-gray-900">
                                                    <?php echo htmlspecialchars($user['city']); ?>
                                                    <?php if (!empty($user['state'])): ?>
                                                        - <?php echo htmlspecialchars($user['state']); ?>
                                                    <?php endif; ?>
                                                </div>
                                            <?php else: ?>
                                                <span class="text-gray-400">-</span>
                                            <?php endif; ?>
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap">
                                            <?php echo getStatusBadge($user['status']); ?>
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            <?php echo formatDate($user['created_at']); ?>
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div class="flex space-x-2">
                                                <a href="?edit=<?php echo $user['id']; ?>" 
                                                   class="text-primary hover:text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-lg transition-colors">
                                                    <i class="fas fa-edit mr-1"></i>
                                                    Editar
                                                </a>
                                                <button onclick="confirmDelete(<?php echo $user['id']; ?>, '<?php echo htmlspecialchars($user['name']); ?>')"
                                                        class="text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-lg transition-colors">
                                                    <i class="fas fa-trash mr-1"></i>
                                                    Excluir
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </main>

    <!-- User Modal -->
    <div id="userModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 hidden z-50">
        <div class="flex items-center justify-center min-h-screen p-4">
            <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-screen overflow-y-auto">
                <div class="px-6 py-4 border-b border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-900">
                        <?php echo $editUser ? 'Editar Usuário' : 'Novo Usuário'; ?>
                    </h3>
                </div>
                
                <form method="POST" class="p-6">
                    <input type="hidden" name="action" value="<?php echo $editUser ? 'update' : 'create'; ?>">
                    <?php if ($editUser): ?>
                        <input type="hidden" name="id" value="<?php echo $editUser['id']; ?>">
                    <?php endif; ?>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Nome *</label>
                            <input type="text" name="name" required
                                   value="<?php echo $editUser ? htmlspecialchars($editUser['name']) : ''; ?>"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                            <input type="email" name="email" required
                                   value="<?php echo $editUser ? htmlspecialchars($editUser['email']) : ''; ?>"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Senha <?php echo $editUser ? '(deixe em branco para manter)' : '*'; ?>
                            </label>
                            <input type="password" name="password" <?php echo $editUser ? '' : 'required'; ?>
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                            <input type="tel" name="phone"
                                   value="<?php echo $editUser ? htmlspecialchars($editUser['phone']) : ''; ?>"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Data de Nascimento</label>
                            <input type="date" name="birth_date"
                                   value="<?php echo $editUser ? $editUser['birth_date'] : ''; ?>"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Gênero</label>
                            <select name="gender" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                                <option value="">Selecione</option>
                                <option value="M" <?php echo ($editUser && $editUser['gender'] === 'M') ? 'selected' : ''; ?>>Masculino</option>
                                <option value="F" <?php echo ($editUser && $editUser['gender'] === 'F') ? 'selected' : ''; ?>>Feminino</option>
                                <option value="Other" <?php echo ($editUser && $editUser['gender'] === 'Other') ? 'selected' : ''; ?>>Outro</option>
                            </select>
                        </div>
                        
                        <div class="md:col-span-2">
                            <label class="block text-sm font-medium text-gray-700 mb-2">Endereço</label>
                            <textarea name="address" rows="2"
                                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"><?php echo $editUser ? htmlspecialchars($editUser['address']) : ''; ?></textarea>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Cidade</label>
                            <input type="text" name="city"
                                   value="<?php echo $editUser ? htmlspecialchars($editUser['city']) : ''; ?>"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Estado</label>
                            <input type="text" name="state"
                                   value="<?php echo $editUser ? htmlspecialchars($editUser['state']) : ''; ?>"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">CEP</label>
                            <input type="text" name="zip_code"
                                   value="<?php echo $editUser ? htmlspecialchars($editUser['zip_code']) : ''; ?>"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary">
                        </div>
                    </div>
                    
                    <div class="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-200">
                        <button type="button" onclick="closeModal('userModal')"
                                class="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                            Cancelar
                        </button>
                        <button type="submit"
                                class="px-6 py-2 bg-primary text-white hover:bg-blue-600 rounded-lg transition-colors">
                            <i class="fas fa-save mr-2"></i>
                            <?php echo $editUser ? 'Atualizar' : 'Criar'; ?>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div id="deleteModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 hidden z-50">
        <div class="flex items-center justify-center min-h-screen p-4">
            <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
                <div class="p-6">
                    <div class="flex items-center mb-4">
                        <div class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                            <i class="fas fa-exclamation-triangle text-red-600 text-xl"></i>
                        </div>
                        <h3 class="text-lg font-semibold text-gray-900">Confirmar Exclusão</h3>
                    </div>
                    <p class="text-gray-600 mb-6">
                        Tem certeza que deseja excluir o usuário <strong id="deleteUserName"></strong>? 
                        Esta ação não pode ser desfeita.
                    </p>
                    <div class="flex justify-end space-x-4">
                        <button type="button" onclick="closeModal('deleteModal')"
                                class="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                            Cancelar
                        </button>
                        <form method="POST" style="display: inline;">
                            <input type="hidden" name="action" value="delete">
                            <input type="hidden" name="id" id="deleteUserId">
                            <button type="submit"
                                    class="px-6 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors">
                                <i class="fas fa-trash mr-2"></i>
                                Excluir
                            </button>
                        </form>
                    </div>
                </div>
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

        function confirmDelete(userId, userName) {
            document.getElementById('deleteUserId').value = userId;
            document.getElementById('deleteUserName').textContent = userName;
            openModal('deleteModal');
        }

        // Auto-open edit modal if edit parameter is present
        <?php if ($editUser): ?>
            openModal('userModal');
        <?php endif; ?>

        // Close modal when clicking outside
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('bg-gray-600')) {
                closeModal('userModal');
                closeModal('deleteModal');
            }
        });

        // Escape key to close modals
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal('userModal');
                closeModal('deleteModal');
            }
        });
    </script>
</body>
</html>
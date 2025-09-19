<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/database.php';
require_once '../includes/functions.php';

class API {
    private $db;
    private $database;
    
    public function __construct() {
        $this->database = new Database();
        $this->db = $this->database->getConnection();
    }
    
    public function handleRequest() {
        $method = $_SERVER['REQUEST_METHOD'];
        $path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
        $pathParts = explode('/', trim($path, '/'));
        
        // Remove 'api' and 'api.php' from path
        $pathParts = array_filter($pathParts, function($part) {
            return $part !== 'api' && $part !== 'api.php';
        });
        $pathParts = array_values($pathParts);
        
        $resource = $pathParts[0] ?? '';
        $id = $pathParts[1] ?? null;
        
        try {
            switch ($resource) {
                case 'users':
                    $this->handleUsers($method, $id);
                    break;
                case 'products':
                    $this->handleProducts($method, $id);
                    break;
                case 'categories':
                    $this->handleCategories($method, $id);
                    break;
                case 'orders':
                    $this->handleOrders($method, $id);
                    break;
                case 'stats':
                    $this->handleStats($method);
                    break;
                default:
                    $this->sendResponse(['error' => 'Endpoint não encontrado'], 404);
            }
        } catch (Exception $e) {
            $this->sendResponse(['error' => $e->getMessage()], 500);
        }
    }
    
    private function handleUsers($method, $id) {
        switch ($method) {
            case 'GET':
                if ($id) {
                    $user = getUserById($this->db, $id);
                    if ($user) {
                        unset($user['password']); // Remove password from response
                        $this->sendResponse($user);
                    } else {
                        $this->sendResponse(['error' => 'Usuário não encontrado'], 404);
                    }
                } else {
                    $users = getAllUsers($this->db);
                    // Remove passwords from all users
                    foreach ($users as &$user) {
                        unset($user['password']);
                    }
                    $this->sendResponse($users);
                }
                break;
                
            case 'POST':
                $data = json_decode(file_get_contents('php://input'), true);
                $requiredFields = ['name', 'email', 'password'];
                
                if ($this->validateRequired($requiredFields, $data)) {
                    $userData = [
                        'name' => sanitizeInput($data['name']),
                        'email' => sanitizeInput($data['email']),
                        'password' => password_hash($data['password'], PASSWORD_DEFAULT),
                        'phone' => sanitizeInput($data['phone'] ?? ''),
                        'role' => $data['role'] ?? 'user',
                        'status' => $data['status'] ?? 'active'
                    ];
                    
                    $userId = createUser($this->db, $userData);
                    if ($userId) {
                        $this->sendResponse(['id' => $userId, 'message' => 'Usuário criado com sucesso'], 201);
                    } else {
                        $this->sendResponse(['error' => 'Erro ao criar usuário'], 400);
                    }
                } else {
                    $this->sendResponse(['error' => 'Campos obrigatórios não preenchidos'], 400);
                }
                break;
                
            case 'PUT':
                if (!$id) {
                    $this->sendResponse(['error' => 'ID do usuário é obrigatório'], 400);
                    return;
                }
                
                $data = json_decode(file_get_contents('php://input'), true);
                $userData = [
                    'name' => sanitizeInput($data['name'] ?? ''),
                    'email' => sanitizeInput($data['email'] ?? ''),
                    'phone' => sanitizeInput($data['phone'] ?? ''),
                    'role' => $data['role'] ?? 'user',
                    'status' => $data['status'] ?? 'active'
                ];
                
                if (!empty($data['password'])) {
                    $userData['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
                }
                
                if (updateUser($this->db, $id, $userData)) {
                    $this->sendResponse(['message' => 'Usuário atualizado com sucesso']);
                } else {
                    $this->sendResponse(['error' => 'Erro ao atualizar usuário'], 400);
                }
                break;
                
            case 'DELETE':
                if (!$id) {
                    $this->sendResponse(['error' => 'ID do usuário é obrigatório'], 400);
                    return;
                }
                
                if (deleteUser($this->db, $id)) {
                    $this->sendResponse(['message' => 'Usuário excluído com sucesso']);
                } else {
                    $this->sendResponse(['error' => 'Erro ao excluir usuário'], 400);
                }
                break;
                
            default:
                $this->sendResponse(['error' => 'Método não permitido'], 405);
        }
    }
    
    private function handleProducts($method, $id) {
        switch ($method) {
            case 'GET':
                if ($id) {
                    $product = getProductById($this->db, $id);
                    if ($product) {
                        $this->sendResponse($product);
                    } else {
                        $this->sendResponse(['error' => 'Produto não encontrado'], 404);
                    }
                } else {
                    $products = getAllProducts($this->db);
                    $this->sendResponse($products);
                }
                break;
                
            case 'POST':
                $data = json_decode(file_get_contents('php://input'), true);
                $requiredFields = ['name', 'sku', 'price'];
                
                if ($this->validateRequired($requiredFields, $data)) {
                    $productData = [
                        'name' => sanitizeInput($data['name']),
                        'slug' => generateSlug($data['name']),
                        'description' => sanitizeInput($data['description'] ?? ''),
                        'short_description' => sanitizeInput($data['short_description'] ?? ''),
                        'sku' => sanitizeInput($data['sku']),
                        'price' => floatval($data['price']),
                        'sale_price' => !empty($data['sale_price']) ? floatval($data['sale_price']) : null,
                        'stock_quantity' => intval($data['stock_quantity'] ?? 0),
                        'category_id' => !empty($data['category_id']) ? intval($data['category_id']) : null,
                        'brand' => sanitizeInput($data['brand'] ?? ''),
                        'status' => $data['status'] ?? 'active'
                    ];
                    
                    $productId = createProduct($this->db, $productData);
                    if ($productId) {
                        $this->sendResponse(['id' => $productId, 'message' => 'Produto criado com sucesso'], 201);
                    } else {
                        $this->sendResponse(['error' => 'Erro ao criar produto'], 400);
                    }
                } else {
                    $this->sendResponse(['error' => 'Campos obrigatórios não preenchidos'], 400);
                }
                break;
                
            case 'PUT':
                if (!$id) {
                    $this->sendResponse(['error' => 'ID do produto é obrigatório'], 400);
                    return;
                }
                
                $data = json_decode(file_get_contents('php://input'), true);
                $productData = [
                    'name' => sanitizeInput($data['name'] ?? ''),
                    'description' => sanitizeInput($data['description'] ?? ''),
                    'short_description' => sanitizeInput($data['short_description'] ?? ''),
                    'sku' => sanitizeInput($data['sku'] ?? ''),
                    'price' => floatval($data['price'] ?? 0),
                    'sale_price' => !empty($data['sale_price']) ? floatval($data['sale_price']) : null,
                    'stock_quantity' => intval($data['stock_quantity'] ?? 0),
                    'category_id' => !empty($data['category_id']) ? intval($data['category_id']) : null,
                    'brand' => sanitizeInput($data['brand'] ?? ''),
                    'status' => $data['status'] ?? 'active'
                ];
                
                if (updateProduct($this->db, $id, $productData)) {
                    $this->sendResponse(['message' => 'Produto atualizado com sucesso']);
                } else {
                    $this->sendResponse(['error' => 'Erro ao atualizar produto'], 400);
                }
                break;
                
            case 'DELETE':
                if (!$id) {
                    $this->sendResponse(['error' => 'ID do produto é obrigatório'], 400);
                    return;
                }
                
                if (deleteProduct($this->db, $id)) {
                    $this->sendResponse(['message' => 'Produto excluído com sucesso']);
                } else {
                    $this->sendResponse(['error' => 'Erro ao excluir produto'], 400);
                }
                break;
                
            default:
                $this->sendResponse(['error' => 'Método não permitido'], 405);
        }
    }
    
    private function handleCategories($method, $id) {
        switch ($method) {
            case 'GET':
                if ($id) {
                    $category = getCategoryById($this->db, $id);
                    if ($category) {
                        $this->sendResponse($category);
                    } else {
                        $this->sendResponse(['error' => 'Categoria não encontrada'], 404);
                    }
                } else {
                    $categories = getAllCategories($this->db);
                    $this->sendResponse($categories);
                }
                break;
                
            case 'POST':
                $data = json_decode(file_get_contents('php://input'), true);
                if (!empty($data['name'])) {
                    $categoryData = [
                        'name' => sanitizeInput($data['name']),
                        'slug' => generateSlug($data['name']),
                        'description' => sanitizeInput($data['description'] ?? ''),
                        'parent_id' => !empty($data['parent_id']) ? intval($data['parent_id']) : null,
                        'status' => $data['status'] ?? 'active'
                    ];
                    
                    $categoryId = createCategory($this->db, $categoryData);
                    if ($categoryId) {
                        $this->sendResponse(['id' => $categoryId, 'message' => 'Categoria criada com sucesso'], 201);
                    } else {
                        $this->sendResponse(['error' => 'Erro ao criar categoria'], 400);
                    }
                } else {
                    $this->sendResponse(['error' => 'Nome da categoria é obrigatório'], 400);
                }
                break;
                
            default:
                $this->sendResponse(['error' => 'Método não permitido'], 405);
        }
    }
    
    private function handleOrders($method, $id) {
        switch ($method) {
            case 'GET':
                if ($id) {
                    $order = getOrderById($this->db, $id);
                    if ($order) {
                        $this->sendResponse($order);
                    } else {
                        $this->sendResponse(['error' => 'Pedido não encontrado'], 404);
                    }
                } else {
                    $orders = getAllOrders($this->db);
                    $this->sendResponse($orders);
                }
                break;
                
            default:
                $this->sendResponse(['error' => 'Método não permitido'], 405);
        }
    }
    
    private function handleStats($method) {
        if ($method === 'GET') {
            $stats = [
                'users' => $this->getCount('users'),
                'products' => $this->getCount('products'),
                'categories' => $this->getCount('categories'),
                'orders' => $this->getCount('orders'),
                'revenue' => $this->getTotalRevenue()
            ];
            $this->sendResponse($stats);
        } else {
            $this->sendResponse(['error' => 'Método não permitido'], 405);
        }
    }
    
    private function getCount($table) {
        try {
            $stmt = $this->db->prepare("SELECT COUNT(*) as count FROM {$table}");
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            return intval($result['count']);
        } catch (Exception $e) {
            return 0;
        }
    }
    
    private function getTotalRevenue() {
        try {
            $stmt = $this->db->prepare("SELECT SUM(total_amount) as revenue FROM orders WHERE status = 'completed'");
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            return floatval($result['revenue'] ?? 0);
        } catch (Exception $e) {
            return 0;
        }
    }
    
    private function validateRequired($requiredFields, $data) {
        foreach ($requiredFields as $field) {
            if (empty($data[$field])) {
                return false;
            }
        }
        return true;
    }
    
    private function sendResponse($data, $statusCode = 200) {
        http_response_code($statusCode);
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        exit();
    }
}

// Initialize and handle the API request
$api = new API();
$api->handleRequest();
?>
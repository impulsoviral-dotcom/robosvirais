<?php
// Funções auxiliares para o sistema

// ============================================
// FUNÇÕES DE USUÁRIOS
// ============================================

function getAllUsers($db) {
    try {
        $query = "SELECT * FROM users ORDER BY created_at DESC";
        $stmt = $db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    } catch(PDOException $e) {
        error_log("Erro ao buscar usuários: " . $e->getMessage());
        return [];
    }
}

function getUserById($db, $id) {
    try {
        $query = "SELECT * FROM users WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    } catch(PDOException $e) {
        error_log("Erro ao buscar usuário: " . $e->getMessage());
        return false;
    }
}

function createUser($db, $data) {
    try {
        // Hash da senha
        $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
        
        $query = "INSERT INTO users (name, email, password, phone, address, city, state, zip_code, birth_date, gender) 
                  VALUES (:name, :email, :password, :phone, :address, :city, :state, :zip_code, :birth_date, :gender)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':name', $data['name']);
        $stmt->bindParam(':email', $data['email']);
        $stmt->bindParam(':password', $data['password']);
        $stmt->bindParam(':phone', $data['phone']);
        $stmt->bindParam(':address', $data['address']);
        $stmt->bindParam(':city', $data['city']);
        $stmt->bindParam(':state', $data['state']);
        $stmt->bindParam(':zip_code', $data['zip_code']);
        $stmt->bindParam(':birth_date', $data['birth_date']);
        $stmt->bindParam(':gender', $data['gender']);
        
        return $stmt->execute();
    } catch(PDOException $e) {
        error_log("Erro ao criar usuário: " . $e->getMessage());
        return false;
    }
}

function updateUser($db, $id, $data) {
    try {
        // Se a senha foi fornecida, fazer hash
        if (!empty($data['password'])) {
            $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
            $query = "UPDATE users SET name = :name, email = :email, password = :password, phone = :phone, 
                      address = :address, city = :city, state = :state, zip_code = :zip_code, 
                      birth_date = :birth_date, gender = :gender WHERE id = :id";
        } else {
            unset($data['password']);
            $query = "UPDATE users SET name = :name, email = :email, phone = :phone, 
                      address = :address, city = :city, state = :state, zip_code = :zip_code, 
                      birth_date = :birth_date, gender = :gender WHERE id = :id";
        }
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);
        $stmt->bindParam(':name', $data['name']);
        $stmt->bindParam(':email', $data['email']);
        if (!empty($data['password'])) {
            $stmt->bindParam(':password', $data['password']);
        }
        $stmt->bindParam(':phone', $data['phone']);
        $stmt->bindParam(':address', $data['address']);
        $stmt->bindParam(':city', $data['city']);
        $stmt->bindParam(':state', $data['state']);
        $stmt->bindParam(':zip_code', $data['zip_code']);
        $stmt->bindParam(':birth_date', $data['birth_date']);
        $stmt->bindParam(':gender', $data['gender']);
        
        return $stmt->execute();
    } catch(PDOException $e) {
        error_log("Erro ao atualizar usuário: " . $e->getMessage());
        return false;
    }
}

function deleteUser($db, $id) {
    try {
        $query = "DELETE FROM users WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);
        return $stmt->execute();
    } catch(PDOException $e) {
        error_log("Erro ao deletar usuário: " . $e->getMessage());
        return false;
    }
}

// ============================================
// FUNÇÕES DE PRODUTOS
// ============================================

function getAllProducts($db, $limit = null) {
    try {
        $query = "SELECT p.*, c.name as category_name FROM products p 
                  LEFT JOIN categories c ON p.category_id = c.id 
                  ORDER BY p.created_at DESC";
        
        if ($limit) {
            $query .= " LIMIT " . intval($limit);
        }
        
        $stmt = $db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    } catch(PDOException $e) {
        error_log("Erro ao buscar produtos: " . $e->getMessage());
        return [];
    }
}

function getProductById($db, $id) {
    try {
        $query = "SELECT p.*, c.name as category_name FROM products p 
                  LEFT JOIN categories c ON p.category_id = c.id 
                  WHERE p.id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    } catch(PDOException $e) {
        error_log("Erro ao buscar produto: " . $e->getMessage());
        return false;
    }
}

function createProduct($db, $data) {
    try {
        $query = "INSERT INTO products (name, slug, description, short_description, sku, price, 
                  sale_price, stock_quantity, category_id, brand, status) 
                  VALUES (:name, :slug, :description, :short_description, :sku, :price, 
                  :sale_price, :stock_quantity, :category_id, :brand, :status)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':name', $data['name']);
        $stmt->bindParam(':slug', $data['slug']);
        $stmt->bindParam(':description', $data['description']);
        $stmt->bindParam(':short_description', $data['short_description']);
        $stmt->bindParam(':sku', $data['sku']);
        $stmt->bindParam(':price', $data['price']);
        $stmt->bindParam(':sale_price', $data['sale_price']);
        $stmt->bindParam(':stock_quantity', $data['stock_quantity']);
        $stmt->bindParam(':category_id', $data['category_id']);
        $stmt->bindParam(':brand', $data['brand']);
        $stmt->bindParam(':status', $data['status']);
        
        return $stmt->execute();
    } catch(PDOException $e) {
        error_log("Erro ao criar produto: " . $e->getMessage());
        return false;
    }
}

// ============================================
// FUNÇÕES DE CATEGORIAS
// ============================================

function getAllCategories($db) {
    try {
        $query = "SELECT * FROM categories ORDER BY sort_order ASC, name ASC";
        $stmt = $db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    } catch(PDOException $e) {
        error_log("Erro ao buscar categorias: " . $e->getMessage());
        return [];
    }
}

// ============================================
// FUNÇÕES DE PEDIDOS
// ============================================

function getAllOrders($db, $limit = null) {
    try {
        $query = "SELECT o.*, u.name as user_name FROM orders o 
                  LEFT JOIN users u ON o.user_id = u.id 
                  ORDER BY o.created_at DESC";
        
        if ($limit) {
            $query .= " LIMIT " . intval($limit);
        }
        
        $stmt = $db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    } catch(PDOException $e) {
        error_log("Erro ao buscar pedidos: " . $e->getMessage());
        return [];
    }
}

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

function generateSlug($string) {
    // Converter para minúsculas
    $string = strtolower($string);
    
    // Remover acentos
    $string = iconv('UTF-8', 'ASCII//TRANSLIT', $string);
    
    // Remover caracteres especiais
    $string = preg_replace('/[^a-z0-9\s-]/', '', $string);
    
    // Substituir espaços e múltiplos hífens por um hífen
    $string = preg_replace('/[\s-]+/', '-', $string);
    
    // Remover hífens do início e fim
    return trim($string, '-');
}

function formatCurrency($value, $currency = 'BRL') {
    if ($currency === 'BRL') {
        return 'R$ ' . number_format($value, 2, ',', '.');
    }
    return number_format($value, 2, '.', ',');
}

function formatDate($date, $format = 'd/m/Y H:i') {
    return date($format, strtotime($date));
}

function sanitizeInput($data) {
    if (is_array($data)) {
        return array_map('sanitizeInput', $data);
    }
    return htmlspecialchars(strip_tags(trim($data)), ENT_QUOTES, 'UTF-8');
}

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

function validateRequired($fields, $data) {
    $errors = [];
    foreach ($fields as $field) {
        if (empty($data[$field])) {
            $errors[] = "O campo {$field} é obrigatório.";
        }
    }
    return $errors;
}

function generateRandomString($length = 10) {
    return substr(str_shuffle(str_repeat($x='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', ceil($length/strlen($x)) )),1,$length);
}

function isValidCPF($cpf) {
    // Remove caracteres não numéricos
    $cpf = preg_replace('/[^0-9]/', '', $cpf);
    
    // Verifica se tem 11 dígitos
    if (strlen($cpf) != 11) {
        return false;
    }
    
    // Verifica se todos os dígitos são iguais
    if (preg_match('/(\d)\1{10}/', $cpf)) {
        return false;
    }
    
    // Calcula os dígitos verificadores
    for ($t = 9; $t < 11; $t++) {
        for ($d = 0, $c = 0; $c < $t; $c++) {
            $d += $cpf[$c] * (($t + 1) - $c);
        }
        $d = ((10 * $d) % 11) % 10;
        if ($cpf[$c] != $d) {
            return false;
        }
    }
    
    return true;
}

function getStatusBadge($status) {
    $badges = [
        'active' => '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Ativo</span>',
        'inactive' => '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Inativo</span>',
        'pending' => '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">Pendente</span>',
        'processing' => '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">Processando</span>',
        'shipped' => '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">Enviado</span>',
        'delivered' => '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Entregue</span>',
        'cancelled' => '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Cancelado</span>'
    ];
    
    return $badges[$status] ?? '<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">' . ucfirst($status) . '</span>';
}

function logActivity($db, $user_id, $action, $description) {
    try {
        $query = "INSERT INTO activity_log (user_id, action, description, ip_address, user_agent) 
                  VALUES (:user_id, :action, :description, :ip_address, :user_agent)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':user_id', $user_id);
        $stmt->bindParam(':action', $action);
        $stmt->bindParam(':description', $description);
        $stmt->bindParam(':ip_address', $_SERVER['REMOTE_ADDR']);
        $stmt->bindParam(':user_agent', $_SERVER['HTTP_USER_AGENT']);
        
        return $stmt->execute();
    } catch(PDOException $e) {
        error_log("Erro ao registrar atividade: " . $e->getMessage());
        return false;
    }
}

// ============================================
// FUNÇÕES DE PAGINAÇÃO
// ============================================

function paginate($db, $table, $page = 1, $perPage = 20, $where = '', $params = []) {
    try {
        $offset = ($page - 1) * $perPage;
        
        // Contar total de registros
        $countQuery = "SELECT COUNT(*) as total FROM {$table}";
        if (!empty($where)) {
            $countQuery .= " WHERE {$where}";
        }
        
        $countStmt = $db->prepare($countQuery);
        $countStmt->execute($params);
        $total = $countStmt->fetch(PDO::FETCH_ASSOC)['total'];
        
        // Buscar registros da página atual
        $dataQuery = "SELECT * FROM {$table}";
        if (!empty($where)) {
            $dataQuery .= " WHERE {$where}";
        }
        $dataQuery .= " LIMIT {$perPage} OFFSET {$offset}";
        
        $dataStmt = $db->prepare($dataQuery);
        $dataStmt->execute($params);
        $data = $dataStmt->fetchAll(PDO::FETCH_ASSOC);
        
        return [
            'data' => $data,
            'total' => $total,
            'page' => $page,
            'perPage' => $perPage,
            'totalPages' => ceil($total / $perPage),
            'hasNext' => $page < ceil($total / $perPage),
            'hasPrev' => $page > 1
        ];
    } catch(PDOException $e) {
        error_log("Erro na paginação: " . $e->getMessage());
        return [
            'data' => [],
            'total' => 0,
            'page' => 1,
            'perPage' => $perPage,
            'totalPages' => 0,
            'hasNext' => false,
            'hasPrev' => false
        ];
    }
}

// ============================================
// FUNÇÕES DE UPLOAD
// ============================================

function uploadFile($file, $uploadDir = 'uploads/', $allowedTypes = ['jpg', 'jpeg', 'png', 'gif']) {
    try {
        // Verificar se o arquivo foi enviado
        if (!isset($file['tmp_name']) || empty($file['tmp_name'])) {
            return ['success' => false, 'message' => 'Nenhum arquivo foi enviado.'];
        }
        
        // Verificar erros de upload
        if ($file['error'] !== UPLOAD_ERR_OK) {
            return ['success' => false, 'message' => 'Erro no upload do arquivo.'];
        }
        
        // Verificar tipo do arquivo
        $fileExtension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($fileExtension, $allowedTypes)) {
            return ['success' => false, 'message' => 'Tipo de arquivo não permitido.'];
        }
        
        // Gerar nome único para o arquivo
        $fileName = uniqid() . '.' . $fileExtension;
        $filePath = $uploadDir . $fileName;
        
        // Criar diretório se não existir
        if (!file_exists($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }
        
        // Mover arquivo para o destino
        if (move_uploaded_file($file['tmp_name'], $filePath)) {
            return [
                'success' => true,
                'message' => 'Arquivo enviado com sucesso.',
                'fileName' => $fileName,
                'filePath' => $filePath
            ];
        } else {
            return ['success' => false, 'message' => 'Erro ao salvar o arquivo.'];
        }
    } catch (Exception $e) {
        error_log("Erro no upload: " . $e->getMessage());
        return ['success' => false, 'message' => 'Erro interno no upload.'];
    }
}
?>
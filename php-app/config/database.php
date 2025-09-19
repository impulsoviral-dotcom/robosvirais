<?php
class Database {
    // Configurações do banco de dados remoto
    private $host = "sql10.freemysqlhosting.net"; // Exemplo de host gratuito
    private $db_name = "sql10740234"; // Nome do banco
    private $username = "sql10740234"; // Usuário
    private $password = "password123"; // Senha
    private $port = 3306;
    private $conn;

    // Método para obter conexão
    public function getConnection() {
        $this->conn = null;

        try {
            // Configurar opções PDO
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
            ];

            // Criar conexão PDO
            $dsn = "mysql:host=" . $this->host . ";port=" . $this->port . ";dbname=" . $this->db_name . ";charset=utf8mb4";
            $this->conn = new PDO($dsn, $this->username, $this->password, $options);
            
            // Log de sucesso (opcional)
            error_log("Conexão com banco de dados estabelecida com sucesso");
            
        } catch(PDOException $exception) {
            // Log do erro
            error_log("Erro de conexão: " . $exception->getMessage());
            
            // Em produção, não mostrar detalhes do erro
            if (getenv('APP_ENV') === 'development') {
                echo "Erro de conexão: " . $exception->getMessage();
            } else {
                echo "Erro interno do servidor. Tente novamente mais tarde.";
            }
        }

        return $this->conn;
    }

    // Método para testar conexão
    public function testConnection() {
        $connection = $this->getConnection();
        
        if ($connection) {
            try {
                $stmt = $connection->query("SELECT 1");
                return [
                    'status' => 'success',
                    'message' => 'Conexão estabelecida com sucesso',
                    'server_info' => $connection->getAttribute(PDO::ATTR_SERVER_INFO)
                ];
            } catch(PDOException $e) {
                return [
                    'status' => 'error',
                    'message' => 'Erro ao testar conexão: ' . $e->getMessage()
                ];
            }
        } else {
            return [
                'status' => 'error',
                'message' => 'Não foi possível estabelecer conexão'
            ];
        }
    }

    // Método para fechar conexão
    public function closeConnection() {
        $this->conn = null;
    }

    // Método para executar queries preparadas
    public function executeQuery($query, $params = []) {
        try {
            $connection = $this->getConnection();
            $stmt = $connection->prepare($query);
            $stmt->execute($params);
            return $stmt;
        } catch(PDOException $e) {
            error_log("Erro na query: " . $e->getMessage());
            throw new Exception("Erro ao executar query: " . $e->getMessage());
        }
    }

    // Método para inserir dados
    public function insert($table, $data) {
        $columns = implode(',', array_keys($data));
        $placeholders = ':' . implode(', :', array_keys($data));
        
        $query = "INSERT INTO {$table} ({$columns}) VALUES ({$placeholders})";
        
        try {
            $stmt = $this->executeQuery($query, $data);
            return $this->conn->lastInsertId();
        } catch(Exception $e) {
            throw new Exception("Erro ao inserir dados: " . $e->getMessage());
        }
    }

    // Método para atualizar dados
    public function update($table, $data, $where, $whereParams = []) {
        $setClause = [];
        foreach (array_keys($data) as $key) {
            $setClause[] = "{$key} = :{$key}";
        }
        $setClause = implode(', ', $setClause);
        
        $query = "UPDATE {$table} SET {$setClause} WHERE {$where}";
        $params = array_merge($data, $whereParams);
        
        try {
            $stmt = $this->executeQuery($query, $params);
            return $stmt->rowCount();
        } catch(Exception $e) {
            throw new Exception("Erro ao atualizar dados: " . $e->getMessage());
        }
    }

    // Método para deletar dados
    public function delete($table, $where, $whereParams = []) {
        $query = "DELETE FROM {$table} WHERE {$where}";
        
        try {
            $stmt = $this->executeQuery($query, $whereParams);
            return $stmt->rowCount();
        } catch(Exception $e) {
            throw new Exception("Erro ao deletar dados: " . $e->getMessage());
        }
    }

    // Método para buscar dados
    public function select($table, $columns = '*', $where = '', $whereParams = [], $orderBy = '', $limit = '') {
        $query = "SELECT {$columns} FROM {$table}";
        
        if (!empty($where)) {
            $query .= " WHERE {$where}";
        }
        
        if (!empty($orderBy)) {
            $query .= " ORDER BY {$orderBy}";
        }
        
        if (!empty($limit)) {
            $query .= " LIMIT {$limit}";
        }
        
        try {
            $stmt = $this->executeQuery($query, $whereParams);
            return $stmt->fetchAll();
        } catch(Exception $e) {
            throw new Exception("Erro ao buscar dados: " . $e->getMessage());
        }
    }
}

// Configurações adicionais
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/../logs/error.log');

// Criar diretório de logs se não existir
if (!file_exists(__DIR__ . '/../logs')) {
    mkdir(__DIR__ . '/../logs', 0755, true);
}
?>
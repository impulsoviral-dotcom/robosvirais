# 🚀 Configuração VS Code - Projeto Método Igoriano

## 📋 Guia Completo de Setup

### **1. Abrir o Projeto no VS Code**

#### **Opção 1: Via Workspace (Recomendado)**
1. Abra o VS Code
2. Vá em **File > Open Workspace from File...**
3. Navegue até: `C:\Users\ze\Pictures\TRAE\Igoriano\Igoriano.code-workspace`
4. Clique em **Open**

#### **Opção 2: Via Pasta**
1. Abra o VS Code
2. Vá em **File > Open Folder...**
3. Selecione a pasta: `C:\Users\ze\Pictures\TRAE\Igoriano`

### **2. Instalar Extensões Recomendadas**

O VS Code irá sugerir automaticamente as extensões. Clique em **Install All** quando aparecer a notificação.

#### **Extensões Essenciais:**
- ✅ **Live Server** - Servidor local com reload automático
- ✅ **Auto Rename Tag** - Renomeia tags HTML automaticamente
- ✅ **Path Intellisense** - Autocomplete para caminhos de arquivos
- ✅ **HTML CSS Class Completion** - Autocomplete para classes CSS
- ✅ **Prettier** - Formatação automática de código
- ✅ **CSS Peek** - Visualização rápida de CSS

### **3. Funcionalidades Configuradas**

#### **🔧 Configurações Automáticas:**
- ✅ Formatação automática ao salvar
- ✅ Auto-save a cada 1 segundo
- ✅ Remoção de espaços em branco
- ✅ Indentação de 2 espaços
- ✅ Word wrap ativado
- ✅ Bracket pair colorization

#### **🚀 Tarefas Disponíveis (Ctrl+Shift+P > Tasks):**
- **Start Live Server** - Inicia servidor na porta 8002
- **Open in Browser** - Abre o site no navegador
- **Git Add All** - Adiciona arquivos ao Git
- **Git Commit** - Faz commit com mensagem
- **Deploy to GitHub** - Faz push para GitHub

#### **🐛 Debug Configurado:**
- **Launch Chrome** - Abre no Chrome com debug
- **Launch Edge** - Abre no Edge com debug
- **Attach to Chrome** - Conecta ao Chrome em execução

### **4. Atalhos Úteis**

| Atalho | Função |
|--------|--------|
| `Ctrl+Shift+P` | Command Palette |
| `Ctrl+`` | Abrir Terminal |
| `Ctrl+Shift+E` | Explorer |
| `Ctrl+Shift+G` | Git |
| `Ctrl+Shift+X` | Extensions |
| `F5` | Start Debugging |
| `Ctrl+F5` | Run Without Debugging |
| `Ctrl+Shift+F5` | Restart Debugging |

### **5. Fluxo de Trabalho Otimizado**

#### **Para Desenvolvimento:**
1. **Abra o workspace**: `Igoriano.code-workspace`
2. **Inicie o Live Server**: `Ctrl+Shift+P` > "Tasks: Run Task" > "Start Live Server"
3. **Abra no navegador**: `Ctrl+Shift+P` > "Tasks: Run Task" > "Open in Browser"
4. **Edite os arquivos**: Mudanças aparecem automaticamente no navegador

#### **Para Deploy:**
1. **Adicione arquivos**: `Ctrl+Shift+P` > "Tasks: Run Task" > "Git Add All"
2. **Faça commit**: `Ctrl+Shift+P` > "Tasks: Run Task" > "Git Commit"
3. **Faça push**: `Ctrl+Shift+P` > "Tasks: Run Task" > "Deploy to GitHub"

### **6. Estrutura do Projeto**

```
Igoriano/
├── .vscode/                    # Configurações do VS Code
│   ├── settings.json          # Configurações do editor
│   ├── extensions.json        # Extensões recomendadas
│   ├── launch.json           # Configurações de debug
│   └── tasks.json            # Tarefas automatizadas
├── metodo-igoriano.html      # Site principal
├── metodo-igoriano-styles.css # Estilos
├── metodo-igoriano-script.js  # JavaScript
├── README.md                 # Documentação
├── Igoriano.code-workspace   # Arquivo de workspace
└── VSCODE_SETUP.md          # Este guia
```

### **7. Dicas Avançadas**

#### **Snippets Personalizados:**
- Digite `html5` + Tab para template HTML
- Digite `!` + Tab para estrutura HTML básica
- Use Emmet para HTML/CSS rápido

#### **Git Integration:**
- Use a aba **Source Control** (Ctrl+Shift+G)
- Veja mudanças em tempo real
- Faça commits diretamente no VS Code

#### **Live Server:**
- Servidor automático na porta 8002
- Reload automático ao salvar arquivos
- Sincronização entre dispositivos

### **8. Troubleshooting**

#### **Live Server não funciona:**
1. Instale a extensão "Live Server"
2. Clique com botão direito no HTML > "Open with Live Server"

#### **Extensões não aparecem:**
1. Vá em Extensions (Ctrl+Shift+X)
2. Procure por "@recommended"
3. Instale manualmente

#### **Debug não funciona:**
1. Verifique se o Chrome está instalado
2. Inicie o Live Server primeiro
3. Use F5 para iniciar debug

---

## 🎯 **Próximos Passos**

1. **Abra o workspace**: `Igoriano.code-workspace`
2. **Instale as extensões** recomendadas
3. **Inicie o Live Server** via Tasks
4. **Comece a desenvolver** com produtividade máxima!

**🚀 Agora você tem um ambiente de desenvolvimento profissional para o Método Igoriano!**
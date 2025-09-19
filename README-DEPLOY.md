# Deploy do Método 50K na Netlify

## 📁 Arquivos do Projeto
- `metodo-50k.html` - Página principal
- `metodo-50k-styles.css` - Estilos CSS
- `metodo-50k-script.js` - JavaScript
- `netlify.toml` - Configurações do Netlify
- `_redirects` - Redirecionamentos

## 🚀 Como Fazer o Deploy

### Opção 1: Deploy via Drag & Drop
1. Acesse [netlify.com](https://www.netlify.com/)
2. Faça login ou crie uma conta gratuita
3. Na dashboard, clique em "Add new site" > "Deploy manually"
4. Arraste os arquivos do projeto para a área de upload
5. Aguarde o deploy ser concluído

### Opção 2: Deploy via Git (Recomendado)
1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. No Netlify, conecte com o GitHub
4. Selecione o repositório
5. Configure:
   - Build command: (deixe vazio)
   - Publish directory: (deixe vazio ou ".")
6. Clique em "Deploy site"

## ⚙️ Configurações Incluídas
- **Headers de Segurança**: Proteção XSS, CSRF, etc.
- **Cache Otimizado**: CSS/JS com cache longo, HTML sem cache
- **Redirecionamentos**: Página principal como metodo-50k.html
- **SPA Support**: Fallback para página principal

## 🔗 Links Importantes
- [Documentação Netlify](https://docs.netlify.com/)
- [Configurações netlify.toml](https://docs.netlify.com/configure-builds/file-based-configuration/)
- [Redirecionamentos](https://docs.netlify.com/routing/redirects/)

## 📱 Funcionalidades Testadas
✅ Design responsivo
✅ Links externos funcionais
✅ Animações JavaScript
✅ Navegação suave
✅ Performance otimizada
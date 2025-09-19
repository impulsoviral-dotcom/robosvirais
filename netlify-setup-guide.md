# 🚀 Guia de Conexão GitHub + Netlify

## Passo a Passo para Deploy Automático

### 1. 📱 Na Página da Netlify (já aberta)
- Clique em **"Import from Git"** ou **"New site from Git"**
- Escolha **GitHub** como provedor

### 2. 🔐 Autorização GitHub
- Faça login no GitHub se necessário
- Autorize a Netlify a acessar seus repositórios
- Escolha **"All repositories"** ou selecione apenas o `mentoria50k`

### 3. 🎯 Seleção do Repositório
- Procure por **"mentoria50k"** na lista
- Clique no repositório para selecioná-lo

### 4. ⚙️ Configurações de Deploy
**Branch to deploy:** `main`
**Build command:** (deixe vazio)
**Publish directory:** (deixe vazio ou coloque `/`)

### 5. 🔧 Configurações Avançadas (Opcional)
- **Environment variables:** Nenhuma necessária
- **Build settings:** Já configuradas no `netlify.toml`

### 6. 🚀 Deploy
- Clique em **"Deploy site"**
- Aguarde o build (1-2 minutos)

## ✅ Configurações Já Incluídas

### 📁 Arquivos de Configuração
- `netlify.toml` - Configurações de build e headers
- `_redirects` - Redirecionamentos para SPA
- `.gitignore` - Arquivos excluídos do deploy

### 🛡️ Headers de Segurança
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin

### ⚡ Performance
- Cache otimizado para CSS/JS (1 ano)
- Compressão gzip habilitada
- Headers de cache para imagens

### 🔄 Redirecionamentos
- `/` → `/metodo-50k.html`
- `/index.html` → `/metodo-50k.html`
- Fallback para SPA

## 🎯 Após o Deploy

1. **URL gerada:** `https://RANDOM-NAME.netlify.app`
2. **Domínio personalizado:** Configurável nas settings
3. **Deploy automático:** Qualquer push na branch `main`
4. **SSL:** Habilitado automaticamente

## 🔗 Links Importantes
- Dashboard: https://app.netlify.com/
- Documentação: https://docs.netlify.com/
- Status: https://www.netlifystatus.com/

---
**Próximo:** Após o deploy, teste todas as funcionalidades!
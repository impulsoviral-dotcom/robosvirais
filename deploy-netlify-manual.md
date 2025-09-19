# 🚀 Deploy Manual na Netlify - Método 50K

## 📁 Opção 1: Deploy por Drag & Drop (Mais Rápido)

### 1. **Preparar Arquivos**
Selecione APENAS estes arquivos para upload:
- ✅ `metodo-50k.html`
- ✅ `metodo-50k-styles.css`
- ✅ `metodo-50k-script.js`
- ✅ `netlify.toml`
- ✅ `_redirects`

### 2. **Na Netlify (já aberta)**
1. Role até **"Deploy manually"**
2. Arraste os 5 arquivos acima para a área de drop
3. Aguarde o upload e deploy (1-2 minutos)

### 3. **Configuração Automática**
O `netlify.toml` configurará automaticamente:
- 🛡️ Headers de segurança
- ⚡ Cache otimizado
- 🔄 Redirecionamentos

---

## 🔗 Opção 2: Deploy via GitHub (Recomendado)

### 1. **Primeiro, resolver o GitHub**
Execute estes comandos com a URL correta:
```bash
git remote remove origin
git remote add origin https://github.com/SEU_USUARIO/mentoria50k.git
git push -u origin main
```

### 2. **Na Netlify**
1. Clique **"Import from Git"**
2. Escolha **GitHub**
3. Autorize a conexão
4. Selecione **"mentoria50k"**
5. Configurações:
   - **Branch:** `main`
   - **Build command:** (vazio)
   - **Publish directory:** (vazio)
6. Clique **"Deploy site"**

---

## ⚙️ Configurações Incluídas

### 🛡️ Segurança
```toml
X-Frame-Options = "DENY"
X-Content-Type-Options = "nosniff"
X-XSS-Protection = "1; mode=block"
```

### ⚡ Performance
```toml
Cache-Control = "public, max-age=31536000"
```

### 🔄 Redirecionamentos
```
/index.html /metodo-50k.html 301
/* /metodo-50k.html 200
```

---

## 🎯 Após o Deploy

### ✅ Você receberá:
- 🌐 **URL pública:** `https://RANDOM-NAME.netlify.app`
- 🔒 **HTTPS automático**
- 📱 **Site responsivo**
- ⚡ **Performance otimizada**

### 🔧 Configurações Opcionais:
- **Domínio personalizado:** Site settings > Domain management
- **Nome do site:** Site settings > Site details

---

## 🚨 Importante

### ✅ Arquivos NECESSÁRIOS para deploy:
- `metodo-50k.html` (página principal)
- `metodo-50k-styles.css` (estilos)
- `metodo-50k-script.js` (interatividade)
- `netlify.toml` (configurações)
- `_redirects` (redirecionamentos)

### ❌ Arquivos NÃO necessários:
- `README.md`
- `README-DEPLOY.md`
- `netlify-setup-guide.md`
- `push-to-github.md`
- `.gitignore`

---

**🎉 Escolha a Opção 1 para deploy imediato ou Opção 2 para deploy automático!**
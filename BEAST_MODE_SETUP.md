# 🚀 Beast Mode v3.1 - Guia de Configuração

## 📋 O que é o Beast Mode?

O Beast Mode v3.1 é um modo de chat personalizado para VS Code que transforma o GitHub Copilot em um agente autônomo mais poderoso <mcreference link="https://gist.github.com/burkeholland/88af0249c4b6aff3820bf37898c8bacf" index="2">2</mcreference>. Ele adiciona:

- ✅ Workflow estruturado com todo lists
- 🔍 Capacidades extensivas de pesquisa na internet
- 🛠️ Uso inteligente de ferramentas
- 🎯 Foco em resolver problemas completamente
- 📊 Planejamento e execução autônoma

## 🔧 Configuração no VS Code Insiders

### Passo 1: Ativar o Beast Mode

1. **Abra o VS Code Insiders**
2. **Acesse o Chat do Copilot** (Ctrl + Shift + I)
3. **Configure o Modo:**
   - Clique no dropdown "Agent" no chat
   - Selecione "Configure Modes"
   - Escolha "Create new custom chat mode file"
   - Selecione "User Data Folder" (para usar globalmente) ou "Workspace" (só neste projeto)
   - Nome: "Beast Mode"
   - O arquivo `.github/chatmodes/BeastMode.chatmode.md` já foi criado!

### Passo 2: Configurações Recomendadas

As seguintes configurações foram aplicadas automaticamente em `.vscode/settings.json`:

```json
{
  "chat.tools.autoApprove": true,        // Aprova ferramentas automaticamente
  "chat.agent.maxRequests": 100,         // Permite mais requisições
  "editor.formatOnSave": true,           // Formata código ao salvar
  "files.autoSave": "afterDelay"         // Salva automaticamente
}
```

### Passo 3: Usando o Beast Mode

1. **Selecione o Modelo:**
   - No chat, escolha "GPT-4.1" como modelo
   - Selecione "Beast Mode" como modo

2. **Comandos Úteis:**
   - `"resume"` ou `"continue"` - Continua tarefa anterior
   - `"try again"` - Tenta novamente se algo falhou

## 🎯 Como Usar Efetivamente

### ✅ Boas Práticas

- **Seja específico:** Descreva claramente o que você quer
- **Forneça contexto:** Inclua informações relevantes sobre o projeto
- **Use URLs:** O Beast Mode pesquisa automaticamente links fornecidos
- **Deixe trabalhar:** O modo é autônomo, deixe ele completar as tarefas

### ❌ Evite

- Interromper no meio de tarefas complexas
- Fazer perguntas muito vagas
- Esperar que pare para pedir permissão (ele é autônomo!)

## 🔍 Ferramentas Disponíveis

O Beast Mode tem acesso a todas essas ferramentas:

- `extensions` - Gerenciar extensões
- `codebase` - Explorar código
- `editFiles` - Editar arquivos
- `runCommands` - Executar comandos
- `fetch` - Buscar conteúdo web
- `search` - Pesquisar no projeto
- `githubRepo` - Integração GitHub
- E muitas outras...

## 🧪 Teste Rápido

Experimente este comando para testar:

```
"Crie um arquivo README.md para o projeto Igoriano explicando o que ele faz e como usar"
```

O Beast Mode deve:
1. Investigar o projeto
2. Criar um plano
3. Implementar o README
4. Testar se está funcionando

## 🚨 Solução de Problemas

### Problema: Beast Mode não aparece
- **Solução:** Certifique-se de estar usando VS Code Insiders
- Verifique se o arquivo `.chatmode.md` está no local correto

### Problema: Ferramentas não funcionam
- **Solução:** Remova a seção `tools: {}` do arquivo se estiver vazia
- Reinicie o VS Code Insiders

### Problema: Muito lento
- **Solução:** Use `chat.agent.maxRequests: 50` em vez de 100
- Seja mais específico nas solicitações

## 📚 Recursos Adicionais

- [Documentação Oficial](https://code.visualstudio.com/docs/copilot/chat/chat-modes) <mcreference link="https://www.reddit.com/r/GithubCopilot/comments/1lp7nnz/github_copilot_gpt_41_beast_mode/" index="4">4</mcreference>
- [Beast Mode v3 GitHub Gist](https://gist.github.com/burkeholland/88af0249c4b6aff3820bf37898c8bacf) <mcreference link="https://gist.github.com/burkeholland/88af0249c4b6aff3820bf37898c8bacf" index="2">2</mcreference>
- [Guia de Workflow](https://medium.com/@santosjohncasper/copilot-beastmode-how-to-use-gpt-4-1-in-vs-code-like-claude-sonnet-4-dffd0f097eb5) <mcreference link="https://medium.com/@santosjohncasper/copilot-beastmode-how-to-use-gpt-4-1-in-vs-code-like-claude-sonnet-4-dffd0f097eb5" index="1">1</mcreference>

---

**🎉 Pronto! Agora você tem o Beast Mode v3.1 configurado e pronto para usar!**

*Criado automaticamente pelo Beast Mode v3.1 🤖*
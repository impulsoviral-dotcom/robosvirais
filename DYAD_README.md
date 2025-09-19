# Dyad - Instalação e Uso

## O que é o Dyad?

O Dyad é um editor de texto moderno e minimalista, focado em produtividade e simplicidade. É uma alternativa leve e rápida para editores mais pesados.

## Instalação

✅ **O Dyad foi instalado com sucesso!**

- **Localização**: `C:\Users\ze\AppData\Local\dyad\dyad.exe`
- **Versão**: 0.21.0
- **Status**: Funcionando corretamente

## Como usar

### Método 1: Script PowerShell (Recomendado)
```powershell
# Executar o Dyad
.\dyad.ps1

# Executar com argumentos específicos
.\dyad.ps1 --help
```

### Método 2: Caminho completo
```powershell
& "C:\Users\ze\AppData\Local\dyad\dyad.exe"
```

### Método 3: Adicionar ao PATH (Opcional)
Para usar `dyad` diretamente de qualquer lugar, adicione o diretório ao PATH do sistema:
1. Abra as Configurações do Sistema
2. Vá para Variáveis de Ambiente
3. Adicione `C:\Users\ze\AppData\Local\dyad` ao PATH

## Recursos do Dyad

- Editor de texto leve e rápido
- Interface minimalista
- Suporte a múltiplas linguagens de programação
- Syntax highlighting
- Busca e substituição avançada
- Suporte a plugins

## Integração com o Projeto

O Dyad pode ser usado para:
- Editar arquivos HTML, CSS, JavaScript
- Trabalhar com arquivos PHP
- Editar configurações JSON
- Documentação em Markdown
- Scripts PowerShell

## Comandos Úteis

```powershell
# Abrir um arquivo específico
.\dyad.ps1 "caminho/para/arquivo.txt"

# Abrir o diretório atual
.\dyad.ps1 .

# Ver ajuda
.\dyad.ps1 --help
```

## Troubleshooting

Se encontrar problemas:
1. Verifique se o arquivo existe em `C:\Users\ze\AppData\Local\dyad\dyad.exe`
2. Execute o PowerShell como administrador se necessário
3. Verifique as políticas de execução do PowerShell

## Links Úteis

- [Site oficial do Dyad](https://dyad.io)
- [Documentação](https://docs.dyad.io)
- [GitHub](https://github.com/dyad-editor/dyad)
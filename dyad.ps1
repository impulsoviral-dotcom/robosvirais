# Script para executar o Dyad
# Uso: .\dyad.ps1 [argumentos]

$dyadPath = "C:\Users\ze\AppData\Local\dyad\dyad.exe"

if (Test-Path $dyadPath) {
    if ($args.Count -eq 0) {
        # Executa o Dyad sem argumentos (abre a interface)
        & $dyadPath
    } else {
        # Executa o Dyad com os argumentos fornecidos
        & $dyadPath @args
    }
} else {
    Write-Error "Dyad não encontrado em: $dyadPath"
    Write-Host "Verifique se o Dyad está instalado corretamente."
}
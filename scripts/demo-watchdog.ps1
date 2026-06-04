param(
  [int]$Port = 3001,
  [int]$ProbeSeconds = 5,
  [int]$FailureLimit = 3
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$npm = (Get-Command npm.cmd).Source
$child = $null
$failures = 0

function Start-ProofPathDev {
  Write-Host "[ProofPath Demo Watchdog] Starting Next.js demo server on http://127.0.0.1:$Port"
  return Start-Process -FilePath $npm `
    -ArgumentList "run", "dev", "--", "--hostname", "127.0.0.1", "--port", "$Port" `
    -WorkingDirectory $root `
    -PassThru
}

function Stop-ProofPathDev {
  param($Process)
  if ($null -ne $Process -and -not $Process.HasExited) {
    Write-Host "[ProofPath Demo Watchdog] Restarting unresponsive demo server..."
    Stop-Process -Id $Process.Id -Force
    Start-Sleep -Seconds 2
  }
}

try {
  $child = Start-ProofPathDev
  Start-Sleep -Seconds 12

  while ($true) {
    if ($child.HasExited) {
      Write-Host "[ProofPath Demo Watchdog] Server exited. Relaunching..."
      $child = Start-ProofPathDev
      $failures = 0
      Start-Sleep -Seconds 12
      continue
    }

    try {
      $response = Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:$Port/api/health" -TimeoutSec 4
      if ($response.StatusCode -eq 200) {
        $failures = 0
      } else {
        $failures += 1
      }
    } catch {
      $failures += 1
    }

    if ($failures -ge $FailureLimit) {
      Stop-ProofPathDev -Process $child
      $child = Start-ProofPathDev
      $failures = 0
      Start-Sleep -Seconds 12
    }

    Start-Sleep -Seconds $ProbeSeconds
  }
} finally {
  Stop-ProofPathDev -Process $child
}

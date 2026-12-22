#requires -Version 5.1
<#
.SYNOPSIS
    Uninstalls Tempus from this Windows computer.

.DESCRIPTION
    Stops any running Tempus processes and removes:
      - the installed app (via the MSI uninstaller if present, plus leftover folders)
      - user data in %APPDATA%\Tempus and %LOCALAPPDATA%\Tempus
      - Start Menu and Desktop shortcuts

    The source repository is never touched.

.PARAMETER KeepUserData
    Keep %APPDATA%\Tempus (your tempus.db database, caches, etc.).

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\scripts\uninstall-tempus.ps1

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\scripts\uninstall-tempus.ps1 -KeepUserData
#>
[CmdletBinding()]
param(
    [switch]$KeepUserData
)

$ErrorActionPreference = 'Continue'

function Remove-Target {
    param(
        [Parameter(Mandatory)][string]$Path,
        [switch]$Recurse
    )
    if (Test-Path -LiteralPath $Path) {
        Remove-Item -LiteralPath $Path -Recurse:$Recurse -Force -ErrorAction Continue
        $gone = -not (Test-Path -LiteralPath $Path)
        Write-Host ("{0} {1}" -f ($(if ($gone) { 'Removed:' } else { 'FAILED to remove:' })), $Path)
    }
}

Write-Host 'Stopping Tempus processes...'
Get-Process -Name 'tempus' -ErrorAction SilentlyContinue |
    Stop-Process -Force -ErrorAction SilentlyContinue
for ($i = 0; $i -lt 10; $i++) {
    if (-not (Get-Process -Name 'tempus' -ErrorAction SilentlyContinue)) { break }
    Start-Sleep -Milliseconds 500
}

# If Tempus was installed from the MSI, let Windows uninstall it properly first.
$uninstallKeys = @(
    'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*',
    'HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*',
    'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*'
)
$entry = Get-ItemProperty $uninstallKeys -ErrorAction SilentlyContinue |
    Where-Object { $_.DisplayName -match '^Tempus$' } |
    Select-Object -First 1

if ($entry) {
    Write-Host "Found installed product: $($entry.DisplayName). Uninstalling..."
    if ($entry.PSChildName -match '^\{[0-9A-Fa-f-]{36}\}$') {
        # MSI product: /x = uninstall, /qn = silent, /norestart = don't reboot.
        Start-Process msiexec.exe -ArgumentList "/x `"$($entry.PSChildName)`" /qn /norestart" -Wait -NoNewWindow
    } elseif ($entry.QuietUninstallString) {
        Start-Process cmd.exe -ArgumentList "/c $($entry.QuietUninstallString)" -Wait -NoNewWindow
    } elseif ($entry.UninstallString) {
        Start-Process cmd.exe -ArgumentList "/c $($entry.UninstallString)" -Wait -NoNewWindow
    }
    # Give msiexec a moment to finish removing files.
    Start-Sleep -Seconds 2
}

# Leftover app folders (portable builds have no uninstaller entry).
$appDirs = @(
    (Join-Path $env:LOCALAPPDATA 'Programs\Tempus')
)
if ($env:ProgramFiles) { $appDirs += (Join-Path $env:ProgramFiles 'Tempus') }
if (${env:ProgramFiles(x86)}) { $appDirs += (Join-Path ${env:ProgramFiles(x86)} 'Tempus') }
foreach ($dir in $appDirs) { Remove-Target -Path $dir -Recurse }

# User data.
if (-not $KeepUserData) {
    Remove-Target -Path (Join-Path $env:APPDATA 'Tempus') -Recurse
    Remove-Target -Path (Join-Path $env:LOCALAPPDATA 'Tempus') -Recurse
}

# Shortcuts (user and all-users Start Menu, user and public Desktop).
$shortcutDirs = @(
    (Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs'),
    (Join-Path $env:ProgramData 'Microsoft\Windows\Start Menu\Programs'),
    ([Environment]::GetFolderPath('Desktop')),
    (Join-Path $env:PUBLIC 'Desktop')
)
foreach ($dir in $shortcutDirs) {
    if (-not (Test-Path -LiteralPath $dir)) { continue }
    Get-ChildItem -LiteralPath $dir -Filter '*tempus*.lnk' -Recurse -ErrorAction SilentlyContinue |
        ForEach-Object { Remove-Target -Path $_.FullName }
}

Write-Host 'Done.'

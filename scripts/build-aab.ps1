<#
  Build the signed Google Play bundle (.aab) for Henna Trace. Run it yourself in PowerShell (a normal PowerShell
  window, keyboard layout EN, not a terminal embedded in an editor):

      cd "D:\Mobile App\apps\A002-henna"
      powershell -ExecutionPolicy Bypass -File .\scripts\build-aab.ps1

  It asks for the upload-key password (hidden), checks the key opens, builds all four CPU types, checks the bundle
  really is signed with YOUR key (not the debug key) and copies it to .\dist\. The password is only held in this
  process's memory and environment; it is never written to a file or to the repo.

  Typing tips: the two prompts are "Keystore password" and "Key password". If you gave keytool ONE password when you
  created the key, type the SAME password at both prompts (or just press Enter at the second one). Two different
  passwords make the build fail after ~9 minutes at :app:signReleaseBundle ("final block not properly padded").
#>
param(
  [string]$Keystore = 'D:\Keys\hennatrace-upload.jks',
  [string]$Alias = 'hennatrace-upload'
)
$ErrorActionPreference = 'Stop'
$app = Split-Path -Parent $PSScriptRoot

function Read-Secret([string]$Prompt) {
  $s = Read-Host $Prompt -AsSecureString
  $b = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
  try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($b) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($b) }
}

if (-not (Test-Path $Keystore)) { throw "Keystore not found: $Keystore" }
$candidates = @('C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe')
if ($env:JAVA_HOME) { $candidates += (Join-Path $env:JAVA_HOME 'bin\keytool.exe') }
$keytool = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $keytool) { throw 'keytool.exe not found (install Android Studio or set JAVA_HOME).' }

# expo prebuild --clean deletes android\local.properties: point Gradle at the Android SDK when nothing else does.
if (-not $env:ANDROID_HOME -and -not (Test-Path (Join-Path $app 'android\local.properties'))) {
  $sdk = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
  if (Test-Path $sdk) { $env:ANDROID_HOME = $sdk } else { throw 'Android SDK not found: set ANDROID_HOME.' }
}

# A store bundle must never carry the QA / benchmark switches (they are inlined into the JS bundle at build time).
foreach ($n in 'EXPO_PUBLIC_DEV_BENCH', 'EXPO_PUBLIC_PERF_MARKS', 'EXPO_PUBLIC_PERF_PROFILE') {
  Remove-Item "Env:\$n" -ErrorAction SilentlyContinue
}
# Gradle does not see environment changes: a JS bundle left by an earlier bench / QA build would be reused. Drop it, and
# drop the previous .aab so a failed build can never be mistaken for a fresh one.
$staleJs = Join-Path $app 'android\app\build\generated\assets'
if (Test-Path $staleJs) { Remove-Item $staleJs -Recurse -Force }
$aab = Join-Path $app 'android\app\build\outputs\bundle\release\app-release.aab'
if (Test-Path $aab) { Remove-Item $aab -Force }

$store = Read-Secret 'Keystore password'
$key = Read-Secret 'Key password (just press Enter if it is the same)'
if (-not $key) { $key = $store }

try {
  # 1) the password must open the keystore and the alias must exist
  $env:HENNA_CHECK = $store
  & $keytool -list -keystore $Keystore -alias $Alias -storepass:env HENNA_CHECK | Out-Null
  if ($LASTEXITCODE -ne 0) { throw 'Wrong keystore password, or the alias does not exist.' }
  Remove-Item Env:\HENNA_CHECK -ErrorAction SilentlyContinue

  # 2) build (the init script reads these variables; they live only in this process)
  $env:HENNA_KEYSTORE = $Keystore
  $env:HENNA_KEY_ALIAS = $Alias
  $env:HENNA_STORE_PASS = $store
  $env:HENNA_KEY_PASS = $key
  Push-Location (Join-Path $app 'android')
  try {
    & .\gradlew.bat bundleRelease --no-daemon --max-workers=2 "-Pkotlin.incremental=false" -I (Join-Path $PSScriptRoot 'signing.init.gradle')
  } finally { Pop-Location }
  if ($LASTEXITCODE -ne 0) { throw 'Gradle build failed (see the messages above).' }
} finally {
  foreach ($n in 'HENNA_KEYSTORE', 'HENNA_KEY_ALIAS', 'HENNA_STORE_PASS', 'HENNA_KEY_PASS', 'HENNA_CHECK') {
    Remove-Item "Env:\$n" -ErrorAction SilentlyContinue
  }
}

# 3) the bundle must carry your certificate, not the debug one
if (-not (Test-Path $aab)) { throw "Bundle not found: $aab" }
$cert = & $keytool -printcert -jarfile $aab
if (($cert -join "`n") -match 'Android Debug') { throw 'The bundle is signed with the DEBUG key. Do not upload it.' }

# 4) copy to dist\ with the version in the name
$gradle = Get-Content (Join-Path $app 'android\app\build.gradle') -Raw
$code = [regex]::Match($gradle, 'versionCode\s+(\d+)').Groups[1].Value
$name = [regex]::Match($gradle, 'versionName\s+"([^"]+)"').Groups[1].Value
$dist = Join-Path $app 'dist'
New-Item -ItemType Directory -Force $dist | Out-Null
$out = Join-Path $dist "hennatrace-$name-$code.aab"
Copy-Item $aab $out -Force
Write-Host ''
Write-Host "OK: $out" -ForegroundColor Green
Write-Host ('Size: {0:N1} MB' -f ((Get-Item $out).Length / 1MB))
$cert | Select-String 'Owner:|SHA1:|SHA256:|Valid from:'
Write-Host 'The signed .aab is ready.'

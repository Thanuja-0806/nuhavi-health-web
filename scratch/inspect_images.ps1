Add-Type -AssemblyName System.Drawing

$files = @(
    'public\images\brand\nuhavi-health-logo.png',
    'public\images\brand\nuhavi-health-logo.jpg',
    'public\images\brand\nuhavi-icon.png'
)

foreach ($f in $files) {
    if (Test-Path $f) {
        $fullPath = (Resolve-Path $f).Path
        $img = [System.Drawing.Image]::FromFile($fullPath)
        $fi = Get-Item $f
        Write-Host "$f : Width=$($img.Width), Height=$($img.Height), PixelFormat=$($img.PixelFormat), FileSize=$($fi.Length) bytes"
        $img.Dispose()
    } else {
        Write-Host "$f : DOES NOT EXIST"
    }
}

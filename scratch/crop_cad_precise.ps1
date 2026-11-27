Add-Type -AssemblyName System.Drawing

$srcPath = "C:/Users/91818/.gemini/antigravity/brain/dac84c9a-66f7-4501-a1dc-e2aec6cc5d96/.user_uploaded/media_1795088105913_3d2b5eb1.jpg"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

$destDir = "c:/Users/91818/OneDrive/Desktop/nuhavi-health-web/public/images/flowcharts/cardiology"
if (!(Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
}

$crops = @(
    @{ name = "cad-step-1.jpg"; x = 50;  y = 195; w = 202; h = 290 },
    @{ name = "cad-step-2.jpg"; x = 286; y = 195; w = 200; h = 290 },
    @{ name = "cad-step-3.jpg"; x = 522; y = 195; w = 198; h = 290 },
    @{ name = "cad-step-4.jpg"; x = 754; y = 195; w = 198; h = 290 }
)

foreach ($c in $crops) {
    $rect = New-Object System.Drawing.Rectangle($c.x, $c.y, $c.w, $c.h)
    $cropped = $img.Clone($rect, $img.PixelFormat)
    $outPath = Join-Path $destDir $c.name
    $cropped.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $cropped.Dispose()
    Write-Host "Saved $($c.name) to $outPath"
}

$img.Dispose()

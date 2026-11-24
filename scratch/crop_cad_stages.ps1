Add-Type -AssemblyName System.Drawing

$srcPath = "C:/Users/91818/.gemini/antigravity/brain/dac84c9a-66f7-4501-a1dc-e2aec6cc5d96/.user_uploaded/media_1795088105913_3d2b5eb1.jpg"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

$destDir = "c:/Users/91818/OneDrive/Desktop/nuhavi-health-web/public/images/flowcharts/cardiology"
if (!(Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
}

# The 4 illustration bounding boxes in 1024 x 642 image:
# Col 1: X ≈ 12 to 230, Y ≈ 200 to 475
# Col 2: X ≈ 270 to 488, Y ≈ 200 to 475
# Col 3: X ≈ 528 to 746, Y ≈ 200 to 475
# Col 4: X ≈ 786 to 1004, Y ≈ 200 to 475

$crops = @(
    @{ name = "cad-step-1.jpg"; x = 12;  y = 200; w = 220; h = 275 },
    @{ name = "cad-step-2.jpg"; x = 270; y = 200; w = 220; h = 275 },
    @{ name = "cad-step-3.jpg"; x = 528; y = 200; w = 220; h = 275 },
    @{ name = "cad-step-4.jpg"; x = 786; y = 200; w = 220; h = 275 }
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

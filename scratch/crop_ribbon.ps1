Add-Type -AssemblyName System.Drawing
$img1 = [System.Drawing.Image]::FromFile('C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded\media_1795591478829_325e4235.jpg')

function CropImage($src, $x, $y, $w, $h, $dest) {
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $w, $h)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

# The very top ribbon across the browser view: y = 80 to 110, x = 100 to 900
CropImage $img1 100 80 824 35 'scratch/crop_inspect/top_ribbon.png'
CropImage $img1 100 110 824 45 'scratch/crop_inspect/main_nav_bar.png'

Write-Host "Ribbon cropped"

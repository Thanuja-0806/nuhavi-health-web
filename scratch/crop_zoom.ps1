Add-Type -AssemblyName System.Drawing
$img2 = [System.Drawing.Image]::FromFile('C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded\media_1795591484501_7fd32262.jpg')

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

# Zoom right side of dark banner
CropImage $img2 510 430 140 100 'scratch/crop_inspect/banner_right_zoom.png'

# Zoom left side of dark banner
CropImage $img2 360 430 150 100 'scratch/crop_inspect/banner_left_zoom.png'

# Also let's check hero breadcrumbs and eyebrows from img1
$img1 = [System.Drawing.Image]::FromFile('C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded\media_1795591478829_325e4235.jpg')
CropImage $img1 360 170 300 100 'scratch/crop_inspect/hero_title_zoom.png'
CropImage $img1 360 140 200 40 'scratch/crop_inspect/hero_breadcrumb_zoom.png'

Write-Host "Done zoom crops"

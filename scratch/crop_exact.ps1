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

# Image 2 size: 1024 x 576
# Full width of the content container is roughly x = 360 to x = 650 (it's centered on a 1920x1080 scaled down or 1024x576)
CropImage $img2 350 200 150 150 'scratch/crop_inspect/city_heading_left.png'
CropImage $img2 490 200 150 220 'scratch/crop_inspect/city_list_right_1.png'
CropImage $img2 490 320 150 220 'scratch/crop_inspect/city_list_right_2.png'
CropImage $img2 350 420 300 150 'scratch/crop_inspect/dark_banner_full.png'

Write-Host "Done"

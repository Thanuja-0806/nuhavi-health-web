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

# Left block of 'When the right specialist is in another city.'
CropImage $img2 370 380 130 100 'scratch/crop_inspect/city_left_text.png'
# Right list items
CropImage $img2 500 375 140 300 'scratch/crop_inspect/city_right_text.png'

# Dark bottom banner
CropImage $img2 360 760 280 180 'scratch/crop_inspect/banner_left.png'
CropImage $img2 630 760 300 180 'scratch/crop_inspect/banner_right.png'

Write-Host "Detailed crops done"

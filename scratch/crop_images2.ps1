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

CropImage $img2 350 80 550 150 'scratch/crop_inspect/img2_top.png'
CropImage $img2 350 200 550 200 'scratch/crop_inspect/another_city_heading.png'
CropImage $img2 480 350 450 300 'scratch/crop_inspect/another_city_list.png'
CropImage $img2 350 720 550 200 'scratch/crop_inspect/dark_banner_zoomed.png'
Write-Host "Done crops 2"

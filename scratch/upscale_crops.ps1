Add-Type -AssemblyName System.Drawing
$img1 = [System.Drawing.Image]::FromFile('C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded\media_1795591478829_325e4235.jpg')

function ScaleCrop([System.Drawing.Image]$src, [int]$x, [int]$y, [int]$w, [int]$h, [int]$scale, [string]$dest) {
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $bmp = New-Object System.Drawing.Bitmap(($w * $scale), ($h * $scale))
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, ($w * $scale), ($h * $scale))), $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

ScaleCrop $img1 350 360 160 140 3 'scratch/crop_inspect/nri_left_scaled.png'
ScaleCrop $img1 480 360 180 200 3 'scratch/crop_inspect/nri_right_scaled.png'

$img2 = [System.Drawing.Image]::FromFile('C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded\media_1795591484501_7fd32262.jpg')
ScaleCrop $img2 360 210 140 100 3 'scratch/crop_inspect/city_left_scaled.png'
ScaleCrop $img2 490 210 160 180 3 'scratch/crop_inspect/city_right_scaled.png'
ScaleCrop $img2 360 420 160 100 3 'scratch/crop_inspect/banner_left_scaled.png'
ScaleCrop $img2 510 420 180 100 3 'scratch/crop_inspect/banner_right_scaled.png'

Write-Host "Upscaled crops saved successfully"

Add-Type -AssemblyName System.Drawing

$img1Path = "C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded\media_1795591478829_325e4235.jpg"
$img2Path = "C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded\media_1795591484501_7fd32262.jpg"

$img1 = [System.Drawing.Image]::FromFile($img1Path)
Write-Host "Image 1 Size: $($img1.Width) x $($img1.Height)"

$img2 = [System.Drawing.Image]::FromFile($img2Path)
Write-Host "Image 2 Size: $($img2.Width) x $($img2.Height)"

if (!(Test-Path "scratch/crop_inspect")) {
    New-Item -ItemType Directory -Force -Path "scratch/crop_inspect" | Out-Null
}

function CropImage($src, $x, $y, $w, $h, $dest) {
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $w, $h)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "Saved $dest"
}

# Image 1 crops (width is usually 1920 or similar, let's calculate based on actual width)
$W1 = $img1.Width
$H1 = $img1.Height

# Top nav & breadcrumb & Hero
CropImage $img1 0 0 $W1 ([int]($H1 * 0.45)) "scratch/crop_inspect/hero_full.png"
CropImage $img1 ([int]($W1 * 0.35)) ([int]($H1 * 0.15)) ([int]($W1 * 0.35)) ([int]($H1 * 0.30)) "scratch/crop_inspect/hero_text.png"

# Two cards
CropImage $img1 ([int]($W1 * 0.35)) ([int]($H1 * 0.45)) ([int]($W1 * 0.35)) ([int]($H1 * 0.15)) "scratch/crop_inspect/two_cards.png"

# NRI Families section
CropImage $img1 ([int]($W1 * 0.30)) ([int]($H1 * 0.60)) ([int]($W1 * 0.40)) ([int]($H1 * 0.40)) "scratch/crop_inspect/nri_families.png"

# Image 2 crops
$W2 = $img2.Width
$H2 = $img2.Height

# Section 2: When the right specialist is in another city
CropImage $img2 ([int]($W2 * 0.30)) ([int]($H2 * 0.30)) ([int]($W2 * 0.40)) ([int]($H2 * 0.42)) "scratch/crop_inspect/another_city.png"

# Dark bottom banner: Health insurance, CGHS, ECHS or Ayushman Bharat?
CropImage $img2 ([int]($W2 * 0.25)) ([int]($H2 * 0.70)) ([int]($W2 * 0.50)) ([int]($H2 * 0.25)) "scratch/crop_inspect/dark_banner.png"

$img1.Dispose()
$img2.Dispose()

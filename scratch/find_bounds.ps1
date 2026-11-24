Add-Type -AssemblyName System.Drawing

$srcPath = "C:/Users/91818/.gemini/antigravity/brain/dac84c9a-66f7-4501-a1dc-e2aec6cc5d96/.user_uploaded/media_1795088105913_3d2b5eb1.jpg"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

# Sample horizontal line at Y = 150 (header box) to find card edges
# Blue background is #EDF5FD (~ (237, 245, 253))
Write-Host "Scanning X at Y = 150:"
$prevIsBlue = $false
for ($x = 0; $x -lt $img.Width; $x += 2) {
    $p = $img.GetPixel($x, 150)
    $isBlue = ($p.R -lt 245 -and $p.B -gt 245)
    if ($isBlue -ne $prevIsBlue) {
        Write-Host "X = $x : R=$($p.R), G=$($p.G), B=$($p.B) (IsBlue=$isBlue)"
        $prevIsBlue = $isBlue
    }
}

# Sample vertical line at X = 120 (middle of col 1) to find Y bounds of the illustration
Write-Host "`nScanning Y at X = 120:"
for ($y = 150; $y -lt 550; $y += 5) {
    $p = $img.GetPixel(120, $y)
    # Check if red artery (high R, low G and B)
    if ($p.R -gt 150 -and $p.G -lt 100 -and $p.B -lt 100) {
        Write-Host "Artery detected at Y = $y (R=$($p.R), G=$($p.G), B=$($p.B))"
    }
}

$img.Dispose()

Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Await($op, $type) {
    try {
        $m = $asTaskGeneric.MakeGenericMethod($type)
        $t = $m.Invoke($null, @($op))
        $t.Wait()
        return $t.Result
    } catch {
        Write-Host "Error in Await: $_"
        if ($_.Exception.InnerException) {
            Write-Host "Inner: $($_.Exception.InnerException.Message)"
        }
        return $null
    }
}

[Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime] | Out-Null
[Windows.Media.Ocr.OcrEngine, Windows.Foundation.UniversalApiContract, ContentType = WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.BitmapDecoder, Windows.Foundation.UniversalApiContract, ContentType = WindowsRuntime] | Out-Null

function Do-Ocr([string]$relPath) {
    $fullPath = (Get-Item $relPath).FullName
    $file = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($fullPath)) ([Windows.Storage.StorageFile])
    if (!$file) { return "File load failed" }
    $stream = Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
    $decoder = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $bitmap = Await ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    $engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
    $res = Await ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
    if ($res) { return $res.Text }
    return "OCR failed"
}

$files = @(
    'scratch/crop_inspect/hero_title_zoom.png',
    'scratch/crop_inspect/two_cards.png',
    'scratch/crop_inspect/nri_left_scaled.png',
    'scratch/crop_inspect/nri_right_scaled.png',
    'scratch/crop_inspect/city_left_scaled.png',
    'scratch/crop_inspect/city_right_scaled.png',
    'scratch/crop_inspect/banner_left_scaled.png',
    'scratch/crop_inspect/banner_right_scaled.png'
)

foreach ($f in $files) {
    if (Test-Path $f) {
        Write-Host "===================="
        Write-Host $f
        Write-Host "--------------------"
        Write-Host (Do-Ocr $f)
    }
}

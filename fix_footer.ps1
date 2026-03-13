$files = @('about.html', 'courses.html', 'why-us.html', 'pricing.html', 'enroll.html')
$pwdPath = (Get-Location).Path

# Get the footer from index.html
$indexContent = [System.IO.File]::ReadAllText((Join-Path -Path $pwdPath -ChildPath 'index.html'), [System.Text.Encoding]::UTF8)
$idxFooter = $indexContent.IndexOf("<!-- Footer -->")
$footer = $indexContent.Substring($idxFooter)

foreach ($f in $files) {
    $fPath = Join-Path -Path $pwdPath -ChildPath $f
    $content = [System.IO.File]::ReadAllText($fPath, [System.Text.Encoding]::UTF8)
    
    # Check if footer already exists just in case
    if ($content.IndexOf("<!-- Footer -->") -eq -1) {
        $newContent = $content + $footer
        [System.IO.File]::WriteAllText($fPath, $newContent, [System.Text.Encoding]::UTF8)
        Write-Host "Fixed and appended footer to $f"
    } else {
        Write-Host "Footer already present in $f"
    }
}

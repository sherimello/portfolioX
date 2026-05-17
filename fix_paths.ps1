$files = Get-ChildItem -Path 'c:\dev\crazy\portfolioX\public' -Recurse -Filter 'index.html'
foreach ($file in $files) {
    $content = Get-Content -Raw $file.FullName
    $content = $content -replace '\.\./assets/', '/assets/'
    $content = $content -replace '\./assets/', '/assets/'
    $content = $content -replace 'href="css/', 'href="/assets/css/'
    $content = $content -replace 'src="js/', 'src="/assets/js/'
    Set-Content -Path $file.FullName -Value $content -NoNewline
}

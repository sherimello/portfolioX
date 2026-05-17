$baseDir = 'c:\dev\crazy\portfolioX\public'
$files = Get-ChildItem -Path $baseDir -Recurse -Filter 'index.html'

foreach ($file in $files) {
    # Get the relative path of the directory containing the index.html from public/
    $relDir = $file.DirectoryName.Substring($baseDir.Length).Trim('\', '/')
    $relDir = $relDir -replace '\\', '/'
    
    if (-not $relDir) {
        continue # Skip root index.html because its /assets/css is correct
    }
    
    $content = Get-Content -Raw $file.FullName
    
    # Replace the incorrect /assets/css/ and /assets/js/ with /$relDir/css/ and /$relDir/js/
    # Note: Only replace if it matches the inline styles/scripts that were mistakenly changed
    $content = $content -replace 'href="/assets/css/inline_styles\.css"', "href=`"/$relDir/css/inline_styles.css`""
    $content = $content -replace 'src="/assets/js/inline_scripts\.js"', "src=`"/$relDir/js/inline_scripts.js`""
    
    Set-Content -Path $file.FullName -Value $content -NoNewline
}

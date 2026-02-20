param(
    [string]$Name = "pixelbytes",
    [string]$Tag = "latest",
    [string]$OutDir = ".\\docker-artifacts"
)

$image = "${Name}:${Tag}"
$fileTar = Join-Path $OutDir "${Name}-${Tag}.tar"
$fileZip = Join-Path $OutDir "${Name}-${Tag}.zip"

if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir | Out-Null }

Write-Host "Building Docker image: $image"
docker build -t $image .

Write-Host "Saving image to: $fileTar"
docker save $image -o $fileTar

Write-Host "Compressing to: $fileZip"
if (Test-Path $fileZip) { Remove-Item $fileZip -Force }
Compress-Archive -Path $fileTar -DestinationPath $fileZip -Force

Write-Host "Export complete. Artifacts in: $OutDir"
Get-ChildItem $OutDir | Format-Table Name,Length

Write-Host "To transfer and load on the destination server:"
Write-Host "  1) Copy the .zip or .tar to the server (scp, rsync, etc.)"
Write-Host "  2) On the server: if zipped, unzip to obtain the .tar"
Write-Host "     unzip /path/to/${Name}-${Tag}.zip   # or use PowerShell Expand-Archive"
Write-Host "  3) Load into Docker: docker load -i /path/to/${Name}-${Tag}.tar"

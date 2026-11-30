$ErrorActionPreference = 'Stop'
$installer = Join-Path $PSScriptRoot 'scripts/install.py'
if (Get-Command py -ErrorAction SilentlyContinue) {
    & py -3 $installer @args
    exit $LASTEXITCODE
}
if (Get-Command python3 -ErrorAction SilentlyContinue) {
    & python3 $installer @args
    exit $LASTEXITCODE
}
if (Get-Command python -ErrorAction SilentlyContinue) {
    & python $installer @args
    exit $LASTEXITCODE
}
Write-Error 'Rubric Studio setup requires Python 3.10+. Install Python, then rerun .\setup.ps1.'
exit 1

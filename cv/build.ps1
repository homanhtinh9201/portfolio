# Xuat CV ra PDF: chay trong thu muc v2/cv  ->  ../TinhHoResume.pdf
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$src  = (Resolve-Path .\index.html).Path
$out  = Join-Path (Resolve-Path ..).Path "TinhHoResume.pdf"
$url  = "file:///" + $src.Replace([char]92, [char]47)
& $edge --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf="$out" $url

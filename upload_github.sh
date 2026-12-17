#!/bin/bash
# ============================================================
#  UPLOAD TRANSIT MAP JAKARTA KE GITHUB (Git Bash / MSYS2)
#  Struktur akhir di GitHub:
#    index.html          -> dashboard baru (halaman utama)
#    peta/               -> hasil qgis2web (index.html, layers, resources, dst)
# ============================================================
set -e

# 1) Masuk ke folder qgis2web
cd "$(cygpath -u 'C:\Karisna Candra Kirana\Semester 5\KIVD\Tugas_Akhir\qgis2web_2026_12_17-19_56_18_386420')"

# 2) Pastikan file dashboard ada di folder ini
if [ ! -f index_dashboard.html ] && [ ! -f index.html.new ]; then
  echo "File index_dashboard.html belum ada di folder ini. Letakkan dulu, lalu jalankan ulang."
  exit 1
fi

# 3) Pindahkan peta qgis2web ke folder peta/ (hanya sekali)
if [ ! -d peta ]; then
  mkdir peta
  git mv index.html peta/index.html
  for item in layers resources styles webfonts images README.txt; do
    [ -e "$item" ] && git mv "$item" "peta/$item"
  done
  echo "Peta qgis2web dipindah ke folder peta/"
fi

# 4) Pasang dashboard sebagai halaman utama
mv -f index_dashboard.html index.html

# 5) Agar GitHub Pages tidak memproses dengan Jekyll
touch .nojekyll

# 6) Pastikan remote benar & branch main
git remote get-url origin >/dev/null 2>&1 || git remote add origin https://github.com/CandraKirana07/TransitMap_DKIJakarta.io.git
git branch -M main

# 7) Commit & push
git add -A
git commit -m "Dashboard Transit Map Jakarta: halaman utama, statistik, tabel, perbandingan" || echo "Tidak ada perubahan baru."
git push -u origin main

echo ""
echo "SELESAI. Aktifkan GitHub Pages: Settings > Pages > Branch: main / (root) > Save"
echo "Website: https://candrakirana07.github.io/TransitMap_DKIJakarta.io/"

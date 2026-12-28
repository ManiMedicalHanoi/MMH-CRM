#!/bin/bash
# Dựng hom/scene.min.js (cảnh bản đồ 3D của giao diện Sales) từ tools/hom/scene.js + streets.js. Cần mạng để cài three, pbf, vector-tile, esbuild.
# Chạy: bash tools/hom/build.sh   (sửa xong nhớ tăng HV trong hom/hom.js)
set -e; cd "$(dirname "$0")"; W=${HOM_BUILD:-/tmp/hom-build}; mkdir -p "$W"; cp scene.js streets.js "$W/"; cd "$W"
[ -d node_modules/three ] && [ -d node_modules/pbf ] || { [ -f package.json ] || echo '{"type":"module","private":true}' > package.json; npm i --silent three@0.170.0 pbf@5.2.1 @mapbox/vector-tile@3.0.0 esbuild@0.28.2; }
npx esbuild scene.js --bundle --minify --format=iife --outfile="$OLDPWD/../../hom/scene.min.js" --log-level=error; ls -la "$OLDPWD/../../hom/scene.min.js"

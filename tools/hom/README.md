# Trang Sales (`hom/`): cảnh bản đồ 3D

- `hom/scene.min.js` được dựng từ `tools/hom/scene.js` + `tools/hom/streets.js` bằng `bash tools/hom/build.sh` (three, pbf, vector-tile, esbuild). Không sửa tay file đã dựng.
- Đường phố, sông, công viên lấy lúc chạy từ OpenFreeMap (dữ liệu OpenStreetMap, giữ dòng ghi nguồn trên màn hình). Không lấy được thì hiện hình khu vực trong `hom/vn-region.json`.
- Máy không chạy được 3D, hoặc người dùng tắt 3D (`localStorage.mmh_hx_3d = "0"`) thì trang Hôm nay hiện dạng danh sách, đủ mọi chức năng.
- Sửa cảnh xong: chạy `build.sh`, tăng `HV` trong `hom/hom.js` và `?v=` của `hom/hom.js` trong `index.html`.
- Không đưa tên khách, vị trí khách hay dữ liệu đường phố quanh khách vào kho này (kho công khai).

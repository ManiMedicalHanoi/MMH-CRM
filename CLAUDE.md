# MMH CRM — quy tắc làm việc cho Claude

Ứng dụng một file `index.html` (GitHub Pages từ `main`). Người dùng là nhân sự MANI Medical Hanoi — **trả lời bằng tiếng Việt**.
Kiến trúc & quy ước giống MMH Report Hub (repo `ManiMedicalHanoi/MMH-Report`, xem CLAUDE.md ở đó).

- Khi người dùng bảo sửa / gộp: commit → PR → squash merge `main`. Tăng số phiên bản ở thanh bên (`MMH CRM vXX.Y`).
- **BẮT BUỘC — bài hướng dẫn (tour)**: chức năng mới / đổi giao diện ⇒ sửa hoặc thêm bài trong `tour/tours.js` (chữ `{vi,en}`, tăng `v`, `d` = ngày sửa) trong CÙNG PR, rồi chạy
  `NODE_PATH=$(npm root -g) node tools/tour_check.js` và `… --thai` — phải ra "Tất cả bài hướng dẫn đều khớp".
- Vá lớp bằng khối `<script>` / `<style>` mới trước `</body>` (`window.fn = …`), giữ nguyên code cũ.
- **Backend**: code `.gs` ở kho riêng tư `ManiMedicalHanoi/mmh-backend` — `crm-dental`, `crm-surgical`, `crm-eyeless`, `crm-thai`,
  `cust-data` (Data khách hàng / Event), `turnover`, `thai-mkt`, cùng `marketing` (Report Hub: Công việc khác, Công tác) và `kpi`.
  Sửa backend qua PR ở kho đó (tự deploy, URL không đổi). Gộp backend trước, rồi mới gộp app. `turnover` đang có bản sửa dở trên trình soạn.
- **Đăng nhập (v29)**: email công ty + mã 6 số qua Training Hub (`rhAuth*`, sheet `RH_Users`) — dùng chung với Report Hub, module `AUTH`.
  Có phiên ⇒ `grant(pic)` ghi `mmh_dental_pic`/cờ quyền/nhóm trước khi boot. Mật khẩu cũ chỉ còn qua link "Dùng mật khẩu như trước" đến `AUTH.GRACE`.
  Không đưa thêm email nhân sự vào repo công khai này.
- **KPI (v29)**: khối `#tab-kpi` trong trang KPI = module KPI của Report Hub (backend `kpi` ▸ `rhKpi`, cần phiên email), có
  Báo cáo KPI tháng (`KR`) và Setting Expectation (`SE`, mẫu `templates/setting_expectation.docx`). Bảng KPI tính từ CRM bên dưới giữ nguyên.
- `busy()` (v29) chỉ hiện thẻ nhỏ, không chặn màn hình; thao tác mới nên cập nhật giao diện trước rồi ghi ngầm.
- `script.google.com` bị chặn trong môi trường Claude: test bằng Playwright + `page.route(/script\.google\.com/)`.
- **Giao diện gọn (v30.0, khối `v30-css` + script cuối file)**: biểu tượng SVG nét mảnh `V30_ICON(k)` (bảng `P`) thay emoji ở thanh trên,
  menu bên, thanh dưới; bộ quét `MutationObserver` tự bỏ emoji màu trong chữ của nút / nhãn / tiêu đề (danh sách `SEL`, ô chỉ 1 emoji quen ⇒
  đổi sang biểu tượng `EMI`). Nội dung người dùng gõ (textarea, input) không bị đụng. Giao diện mới: không thêm emoji, dùng `V30_ICON`.
  Nhóm Thái (tiếng Anh): `trEN` tra thêm từ điển theo khoá đã bỏ emoji — chữ mới cần dịch thêm vào `ADD` trong khối v30.
- **Điện thoại (v30.0)**: thanh trên chỉ còn logo · Lịch · Tìm · tên; thanh dưới 5 nút cố định (Lịch · Khách hàng · ＋ Ghi nhanh · Mở mới/Đơn hàng
  · Thêm = bảng mọi chức năng + Bảng tin, Tải lại, Màu, Hướng dẫn, FY, link app khác). Thẻ đi địa bàn hôm nay có nút **Chụp ảnh** (`V30.photo`)
  và **Báo kết quả** (`V30.done`, chọn sẵn Completed); thẻ công tác có **Báo cáo công tác**. Lịch tuần tự cuộn tới hôm nay. Chuyến công tác trùng được gộp.
- **Đọc Apps Script không kèm cookie (v30.0, cũng ở Report Hub v16.7)**: bọc `<script>.src` trong module `AUTH` ⇒ URL `script.google.com/macros/s/…`
  có `callback=` được đọc bằng `fetch(credentials:"omit")` rồi chạy đúng callback; hỏng (web app chỉ cho domain, link `/a/macros/`) ⇒ quay về thẻ
  `<script>`. Lý do: Chrome đăng nhập Gmail khác / nhiều tài khoản làm thẻ `<script>` bị chuyển sang trang chọn tài khoản ⇒ không đăng nhập được.
  Mock test: `resourceType()==='script'` trả 404 để giả lập lỗi này.
- Khang = `mmh.saigon1@manimedicalhanoi.com` (không phải saigon2).
- **v30.1 — một kiểu giao diện mọi tab** (`<style id="v301-css">`): bề mặt trắng, viền `#E6EAEF`, bo 12px, `#main *` không đổ bóng, tab con
  (`.shtabs`, `.dashg`) = gạch chân, chip / nút nhóm đang chọn = nền nhạt + viền màu chính (không tô đặc), `avColor` bảng màu trầm.
  Điện thoại: thanh dưới Lịch · Khách hàng · **Hôm nay** (`V31.today()`: việc hôm nay, quá hạn, sắp đến hạn, dùng `calCard`) · Mở mới · Thêm;
  nút ＋ Ghi nhanh nổi góc phải dưới; danh sách Khách hàng dạng thẻ (CSS `tr[onclick^="openCust"]`). Quản lý đổi nhóm ở menu bên hoặc Thêm ▸ Nhóm đang xem.
- **Quyền xem**: Management đổi nhóm (Dental / Surgical / Eyeless / Thái); Team Leader (`title` có "Leader") xem cả nhóm mình (`S.user.lead`);
  PIC chỉ thấy việc của mình. XEM được không có nghĩa là SỬA được: từ v42.8 việc của ai người đó sửa (`ownCan`).
- **Đề xuất công tác (v30.1)**: form mở ngay — danh mục `tripMaster` lưu `localStorage.mmh_tripm_<nhóm>_<pic>`, tải trước sau đăng nhập, làm mới nền
  (>15 phút); chưa có bản lưu ⇒ danh sách tỉnh dự phòng `TP_FB_DEST`.
- **Popup nhắc hạn** (giống Report Hub): hạn chứng từ kế toán `DL` (ngày 14, 15, 28, 29 + đúng ngày hạn), KPI tháng ngày 02, tự đánh giá quý ngày 09
  tháng đầu quý trước 17:00. Thứ tự: `DL` → `#kpn`.
- **v30.2 — KPI, Total KPI, quyền xem lịch**: cùng code với Report Hub v16.9 (xem CLAUDE.md của MMH-Report: `tone`, `.kp-who`, `pendTag`, `KT`, `VIS`).
  CRM: chuyến công tác người khác lọc trong `calItems` (kind `t`), nút `VIS.chip()` trên `.cal-bar`; quản lý = `isMgrView()` hoặc Admin / Director / HOD.
- **Thông báo cập nhật (v30.3)**: `updates/notes.js` (`window.MMH_UPDATES`, như Report Hub, mỗi mục có `en` cùng số mục với `items`),
  nút **Có gì mới** `#updBtn` trên thanh trên cùng (điện thoại: Thêm ▸ Có gì mới), số phiên bản ở thanh bên mở lại lịch sử.
  Mỗi bản phát hành: thêm mục lên đầu + ảnh `updates/vXX.Y/` (dữ liệu giả) + tăng `notes.js?v=`.
- **Email cập nhật `UPM` (v30.3)**: giống Report Hub (xem CLAUDE.md ở đó); `UPM_CFG.recipients` = email trong `ROLES`;
  PDF = `docs/HDSD_MMH_CRM_vXX.Y.pdf`, dựng bằng `MMH-Report/tools/guide/buildcrm.js` (ảnh `shots/crm_*`).
- **Nhóm Thái = TOÀN BỘ tiếng Anh (v30.4)**: bộ dịch DOM (`DICT_EN` / `RULES_EN`, bật khi `I18N.on`) + khối `v304-css` / script v30.4 cuối file
  (từ điển `A`, luật `R` chạy trước luật cũ). Chữ không nằm trên giao diện thì sửa trong code theo `I18N.on`: tên KPI `kpiShortEN` / `grpName`,
  Total KPI `KEN()` (tên gốc file KPI, Rule tiếng Anh `r.en`), file Word `templates/setting_expectation_en.docx`, email KPI tháng `lang:"en"`
  (backend kpi), gợi ý chi phí công tác `TPC_SUGGEST_EN`. Máy mới + trình duyệt không phải tiếng Việt ⇒ màn đăng nhập tiếng Anh.
  **Tính năng mới phải chạy được tiếng Anh cho nhóm Thái** — kiểm bằng bộ quét chữ Việt (Playwright, đăng nhập Dao / team `thai`, liệt kê text node có dấu).
- **Thông báo cập nhật CRM viết hoàn toàn bằng tiếng Anh** (người dùng yêu cầu 08/10/2026), ảnh chụp giao diện tiếng Anh (chế độ nhóm Thái, dữ liệu giả
  Thái Lan). HDSD toàn hệ thống bản tiếng Anh: `MMH-Report/tools/guide/buildcrm_en.js` (ảnh `shots/en_*`) → `docs/HDSD_MMH_CRM_vXX.Y.pdf`.
- **Mở mới địa bàn & SKU mới (v30.5, khối `v305-css` + script cuối file, ghi đè `naHead` / `naPaint` / `naCardHtml` / `naView` / `naDecide` / `naRulesHtml`)**:
  KPI theo file MMH KPI FY68 (4. Rule, 5. Member KPI Monthly): C1-01 Viet · C1-02 Vinh · C1-03 Phuong (Dental VN), C1-04 Viet Ha · C1-05 Khang (Surgical VN),
  C2-03 Miew (Surgical Thái, Manipler) — bảng `NA_KPI_MAP`. 4 điều kiện (báo cáo tuần · xác nhận NPP · thông tin đúng format · đơn đầu tiên) tự đối chiếu ở `naChecks`;
  chỉ tính tháng phát sinh đầu tiên, tối đa 130%. Trang: thẻ KPI nhỏ + 1 dòng lọc (tab trạng thái + chọn PIC / tháng) + danh sách gọn.
  Duyệt: bằng chứng cỡ lớn trong khung, 3 nút ở chân hộp: Xác nhận · **Trả lại bổ sung** (backend `naDecide decision=return`: về Draft, giữ chứng từ,
  `decBy/comment` ⇒ hiện "Cần bổ sung", `naIsRet`) · Từ chối. HD riêng: `docs/HD_Mo_moi_SKU_moi_v30.5_VN.pdf` + `docs/Guide_New_accounts_v30.5_EN.pdf`
  (`MMH-Report/tools/guide/na_slides.js` + `build_na.js`, LANG=vi|en; ảnh `shots/na_<vi|en>_*`).
- **Email cập nhật v2 (`UPM`, dùng chung Report Hub)**: mỗi email = **1 bản cập nhật** (chọn radio). CRM `UPM_CFG.lang:"en"`; đính kèm (theo thứ tự) `guide` (HD bản cập nhật,
  tiếng Anh) + `guideVi` (tiếng Việt) của mục trong notes.js + HDSD toàn hệ thống tiếng Anh `UPM_CFG.pdf` (Training Hub `rhUpdMail` v3.16 `pdfs[]`, ≤ 22 MB, thừa thì chỉ link).
  Mục cập nhật lớn nên có `guide` / `guideVi` (+ `guideName` / `guideViName`).
- **Lưu task & ảnh (v30.6, khối `v306-css` + script)**: thay hàng đợi v29.2. `saveTask` / `submitNewTask` / `uploadPending` bọc `queued()` ⇒ `apiPost`
  saveWeekly / uploadPhoto trong lúc đó vào hàng đợi `WQ` và trả kết quả giả ngay (khung đóng tức thì). Chữ đi trước (JSONP, gói nhỏ), ảnh tách thành
  mục `uploadPhoto` riêng (fetch POST, hết giờ 120 s), ảnh lưu IndexedDB `mmh_crm_wq`, danh sách `localStorage.mmh_crm_wq`. Task mới mang số dòng tạm âm,
  `TMP` (`mmh_crm_tmp`) ánh xạ sang số thật khi Sheet trả `row`; lệnh nào có số âm tự đổi / tự xếp hàng. Lỗi mạng / bận ⇒ thử lại mãi (≤ 60 s), lỗi thật 3 lần ⇒ chip đỏ.
- **Chế độ thử của Admin (v30.6, `CRMTEST`)**: Admin (phiên email `admin`) ▸ nút "Chế độ thử" / Thêm ▸ Tiện ích ▸ chọn sales ⇒ `localStorage.mmh_crm_test`,
  `window.__CRM_TEST`; mọi lệnh ghi tới `script.google.com` (JSONP lẫn fetch) bị chặn trên máy theo danh sách đọc `READ` (lệnh đọc mới ⇒ thêm vào `READ`),
  trả kết quả giả; ảnh tải thật lên Training Hub `ping` để đo tốc độ; `weeklyReport` / `monthlyReport` gửi thật với `testTo` = email Admin (backend CRM chỉ gửi Admin,
  không CC, không ghi nhật ký); `rhKpiMailSend` đổi người nhận = Admin. Hàng đợi chế độ thử tách riêng (`mmh_crm_wq_test`).
- **Ô nhập luôn có viền rõ (v30.7, `<style id="v307-fld">`)**: lỗi cũ — biến `--c-line` chỉ khai báo trong `#app` nên hộp thoại `#ov` / `#ov2` / ngăn kéo `#drw`
  (nằm ngoài `#app`) mất viền. Nay khai báo ở `:root` + `--fld-line` (#C3CDD8) cho mọi ô, select có mũi tên ▾. Biến CSS mới phải khai báo ở `:root`.
- **Ảnh đi địa bàn**: chỉ Surgical Thailand không chụp ảnh (`noPhoto`). **Eyeless VẪN chụp ảnh** như Dental / Surgical VN; Eyeless chỉ khác ở chỗ không bắt buộc
  kế hoạch / TBD tuần sau khi gửi báo cáo tuần (`curTeamKey()!=="eyeless"`, v25) — người dùng xác nhận 08/10/2026.
- **Duyệt công tác `TFA` (v30.8, cùng module Report Hub v17.4)**: khối `tfa-css` + script cuối file, `window.TFA_CFG` (`url` = backend CRM Dental, `lang` theo `I18N.on`,
  `busy` = `#ov` / `#ov2` / `#upd` / `#dl` / `#kpn` đang mở). Backend `MMH_TripFlow.gs` (mmh-backend) ở crm-dental / surgical / eyeless: `tripPropose2` gửi email đúng mẫu
  "Business Trip Approval Request" To Giám đốc + ghi tab "Business Trip Log" của file CRM nhóm; `tfPending` / `tfDecide` chỉ phiên email Director. `tfPending` / `tfLog` nằm trong `READ`.
- **Lịch công tác Sales (10/10/2026, khối `TFT` trước khối TFA)**: file MKT không còn lưu chuyến công tác của Sales Team (người dùng yêu cầu). `loadOther` được bọc ⇒
  gọi `tfTrips` (backend CRM nhóm đang xem, đọc file Business Trip) cho PIC Dental / Surgical / Eyeless, ghép vào `S.other.keys` thành key `_tf` "Lịch công tác MMYYYY"
  (sub `vSrc:"trip"`, `vMeta {id,r,m}` như Report Hub) ⇒ lịch, Họp tuần, tripInfo / tripReport chạy như cũ. Bộ nhớ `localStorage.mmh_crm_tft`.
- **"Ai về nhà đấy" (v30.9, khối `ATS` trước khối TFT)**: Dental / Surgical / Eyeless — Công việc khác đọc / ghi sheet **ALL TASK** của file CRM nhóm (backend
  `MMH_SalesTasks.gs`, `at=1`): bọc `hubJsonp` (action task, trừ khi gọi `hubJsonpAt`) + `hubUrl`; `OTHER_KEY` = `k:<nhóm>:alltask`; `otherTypeOk` luôn đúng.
  Việc cũ trong file MKT: `ATS.migrate` (≤ 10 phút/lần/máy, cần phiên email, bỏ qua chế độ thử) ⇒ `atImport` rồi Marketing `salesTasksDrop`.
  File MKT không còn nhận lịch đi địa bàn của Sales (`VS_MOVED`). Lệnh công tác vẫn qua Report Hub (`tripHub`). Thái giữ nguyên (`ownTasks`).
- **Hướng dẫn từng bước `TOUR` (v31.0, cùng bộ máy Report Hub v17.5)**: `tour/tour.js` GIỐNG HỆT MMH-Report (sửa 1 nơi chép sang nơi kia) + bài `tour/tours.js`.
  Nút ❓ `#btnHelp` (điện thoại: Thêm ▸ Hướng dẫn) mở danh mục; sổ tay cũ `openHelp()` ở chân danh mục (`TOUR_CFG.extra`). `TOUR_CFG.lang` theo `I18N.on`.
  Đang chạy tour ⇒ popup `UPD` / `DL` xếp hàng. Bước chỉ đúng với một số nhóm ⇒ `when` (vd. ảnh: `!noPhoto()`).
- **Tour v1.1 (v31.1 / Report Hub v17.6)**: KHÔNG biến đổi `<body>` (giật, điện thoại co trang) — cuộn mượt + vùng sáng + phóng to riêng phần tử (≤ 1,3).
  Điện thoại: nút Hướng dẫn `#tourMob` (biểu tượng) trên thanh trên cùng thay chỗ Chế độ thử (`#tmBtn` ẩn ≤ 720px, vẫn ở Thêm ▸ Tiện ích).
  Kiểm tra thêm khung điện thoại: `tools/tour_check.js --mobile` (kèm `--thai`).
- **Báo cáo tháng (v31.4, khối `v314-js`)**: khung sửa hạng mục tháng (`openMonthly`) lưu bằng `mnDomDiff()` — so từng ô trên màn hình với bản đang có
  (không chỉ dựa `S.dirty`, vì 🎤 Nói trước đây không gọi `markDirtyM` ⇒ nội dung nói không được gửi). `toggleVoice` phát sự kiện `input`.
  Đóng khung khi còn nội dung chưa lưu ⇒ hỏi Lưu / Bỏ (`closeDrw(true)` = đóng không hỏi). Chặn bấm Lưu 2 lần (`S._mnSaving`).
- **Chế độ TEST của Admin (v31.5, `testflow/testflow.js` GIỐNG HỆT MMH-Report, backend `MMH_TestMode.gs` ở mmh-backend)**: Admin ▸ `#tmBtn` / Thêm ▸ Tiện ích ⇒
  chọn nhóm + vai (Sales TEST · Quản lý · Giám đốc) ⇒ `localStorage.mmh_test_crm`, khối đăng nhập tạo `ROLES.TEST` + `window.__CRM_TF` (hàng đợi `_tf` riêng).
  Mọi lệnh tới Apps Script gắn `tm=1&tmAs=<vai>` + `tk` ⇒ GHI THẬT dưới tên TEST, email chỉ về Admin `[TEST]`, người khác không thấy, không tính KPI.
  Bảng **Luồng dữ liệu** (nút vàng `#tf-fab`, `TESTFLOW.open()`): mỗi lệnh ghi = thao tác → backend → file ▸ tab ▸ dòng → email lẽ ra gửi; nhật ký `mmh_testflow_log` dùng chung 2 app.
  Vai Giám đốc: `window.__TF_TESTDIR` ⇒ TFA chỉ chọn được đề xuất TEST. "Xoá dữ liệu test" = `tmClean` ở 4 backend CRM. Lệnh ghi mới ⇒ thêm nhãn `[vi,en]` vào
  `TESTFLOW_CFG.labels` (+ `steps`). Chế độ thử cũ (CRMTEST, không lưu) = lựa chọn phụ "Xem như một bạn sales" trong hộp chọn. Mock: trả `_tm:{mails:[…]}`.
- **v31.6 (13/10/2026, khối `v316-js` + `v316b-js`, backend CRM v10.12)**: tỷ giá cố định 26.700 (bỏ nút Tỷ giá); visit chỉ tính KPI khi có ảnh; Thuyết trình bắt buộc Actual > 0 + mẫu Event review 5 dòng
  (`tplMissing` = `presTplMissing_` backend); Đơn hàng: Order Type 1/2/3 + chứng từ (`orderDoc`), duyệt `oaOpen` (`orderPending` / `orderDecide`, người duyệt Tuyen · Director · Admin), C5 chỉ đơn đã duyệt;
  Dental: tab **Đào tạo khách hàng (T&E)** (`teView` / `teForm`, Training Hub `rhCustTrain`). `v316b-js`: (1) `apiPost` tự gắn `_no` / `_acc` / `_pic` / `_start` cho saveWeekly (sửa) /
  deleteRow weekly / deletePhoto / uploadPhoto ⇒ backend `wkResolve_` tìm đúng dòng, `stale` ⇒ báo tải lại; (2) **Công việc khác ghi tức thì** (`ATS_ON()`): bọc `hubPost` ⇒ hàng đợi `OQ`
  (`localStorage.mmh_crm_oq_<nhóm>`), cập nhật màn hình trước, gửi tuần tự cùng `rid`, kèm `expect` / `parentName` (tên việc gốc `_sn`) vì số No của ALL TASK đánh lại; việc chưa ghi có No tạm `t…`
  (`_oq`); `loadOther` phủ lại lệnh chưa ghi; chip `#oqc`. Nhóm Thái giữ cách cũ. Ảnh phát hành chức năng chỉ của nhóm VN: giao diện tiếng Việt, dữ liệu giả.
- **v31.7 — Chế độ TEST = hộp cát (khối `sbx-early` đầu `<head>` + `sbx-js`, backend `MMH_CrmSandbox.gs` + `MMH_TestMode.gs` v2.0)**: Admin ▸ nút **TEST** (`#tmBtn` / Thêm ▸ Tiện ích) ▸ chọn nhóm
  (Dental · Surgical · Eyeless) + người (sales, trưởng nhóm, Tuyen, Nguyen Ha, Giang) ⇒ `localStorage.mmh_sbx_crm={team,as}`, tải lại: `grant(as)`, `AUTH.user()` trả người đóng vai,
  chip `#sbx-chip` (đổi vai · Làm mới dữ liệu TEST · Mở file TEST · Thoát). Bộ nhớ máy tách riêng: localStorage `sbx_…`, IndexedDB `…_sbx` (dữ liệu thật không lẫn).
  Lệnh tới backend CRM Dental / Surgical / Eyeless gắn `tm=1&tmSb=1&tmAs=<người>` ⇒ backend dùng FILE SHEET TEST + THƯ MỤC TEST riêng có dữ liệu ảo (tự dựng lần đầu:
  `tmSetup` → màn chờ hỏi `tmInfo`); Training Hub `rhCustTrain` + KPI gắn `tm=1` (bản TEST cũ); lệnh GHI tới hệ thống khác (Report Hub…) giả lập trên máy (danh sách đọc `READ`).
  Không giải thích chế độ TEST trên app (người dùng yêu cầu). Nhóm Thái chưa có hộp cát. Chế độ TEST cũ (`testflow.js`, tên TEST) không còn lối vào trong CRM.
  **NPP theo PIC (khối `v317-npp`)**: đơn hàng Dental — ô Partner tự điền theo PIC từ `bundle.nppByPic` (backend `nppByPic_` = K68_NPP): Viet → Nam Dũng, Vinh → S.P.I (khoá),
  Phuong → chọn Meci / Việt Thái; Partner type = Distributor.
- **v31.8 (13/10/2026)**: bỏ Duyệt công tác trên app (`TFA_CFG={off:true}`, cùng Report Hub v17.9) — chỉ còn Đề xuất công tác. Hộp cát TEST: dựng lỗi ⇒ màn chờ hiện
  lý do + **Dựng lại** (`tmReset`) / **Thoát TEST** (`failed()` trong `sbx-js`), quá 16 phút cũng báo; backend `MMH_CrmSandbox.gs` v1.1 chuyển quy tắc xác thực của file TEST
  sang "cảnh báo" (lỗi cũ: ô D5 = PIC của tab MMH Travel report từ chối tên sales ⇒ cả lượt dựng hỏng).
- **Màn chờ hộp cát TEST (15/10/2026, backend `MMH_CrmSandbox.gs` v1.2)**: `#sbx-wait` nền trắng đặc (không lộ màn lỗi phía sau), hiện "Bước x/12 · tên bước" từ `tmInfo`,
  nút "Thoát TEST" ngay khi chờ; chỉ báo lỗi khi backend báo `state:error` hoặc quá 45 phút (backend tự chạy tiếp khi 1 lượt bị Google dừng).
- **v32.0 (15/10/2026, khối `v320-ord-css` + `v320-ord`, backend `orderRequest`)**: thẻ đơn Chờ duyệt có hàng `.v320-acts` — sales (chủ đơn / Admin) ▸ **Gửi xác nhận** (email thư thường tới Tuyen, ảnh chứng từ nhúng;
  đã gửi ⇒ hiện dấu thời gian + Gửi lại), người duyệt (`canDecide` từ `orderPending`) ▸ **Xác nhận / Không xác nhận** ngay trên thẻ. Người duyệt không phải sales (`v320ApOnly`: Tuyen, Nguyen Ha — không có `team`, không Admin)
  ⇒ ẩn "Đơn hàng mới", `formOrder(null)` bị chặn. Link email `#oa` ⇒ trang Đơn hàng + `oaOpen()`.
- **v32.1 (15/10/2026, cùng khối `v320-ord`)**: người duyệt thấy đơn thiếu chứng từ / chưa chọn loại ⇒ KHÔNG hiện nút Xác nhận mờ, chỉ **Trả lại bổ sung** (backend `orderDecide decision=return`: vẫn Chờ duyệt,
  Ghi chú duyệt "Cần bổ sung: …", email sales) + Không xác nhận. Thông báo: chấm số đỏ `.v321-nb` ở menu Đơn hàng (`cnt()`: chờ mình duyệt · bị trả lại · thiếu chứng từ · chưa gửi),
  dải `.v321-ban` đầu trang Đơn hàng, nhắc 1 lần / phiên (`sessionStorage`) sau đăng nhập; làm mới 10 phút / lần.

- **v32.2 (16/10/2026, khối `v322-css` + `v322-js` đặt NGAY TRƯỚC `v320-ord-css` để v32.0 bọc tiếp; backend CRM v10.14)**: ① trang Đơn hàng viết lại (`renderOrder` = `v322RenderOrder`):
  bỏ khối KPI đơn hàng; thẻ Số đơn · Số khách (không trùng) · Số tiền tháng · Lũy kế FY (bỏ đơn Từ chối) + Nhóm sản phẩm; danh sách cây tháng ▸ đơn ▸ dòng sản phẩm như "Tiến độ công việc"
  của Report Hub (dải ngày đánh dấu ngày đặt). Mỗi đơn vẫn là `.od-card` có `.od-line[onclick=rOrder]` + `.od-tags` ⇒ nhãn duyệt / nút v32.0 gắn được. ② Đơn MỚI cần **lịch sử chăm sóc**:
  hoạt động Completed (Visiting / Telephone / Message…) cùng account trên Báo cáo tuần trong 30 ngày trước ngày đặt (`v322CareOf`, khung `#v322-care` trong form; backend `ordCareCheck_`
  code NOCARE). Đơn mới ⇒ backend email Giám đốc (`ordNewMail_`). ③ Visiting Completed cần Task Result + Customer feedback + Next action (`v322VisitMiss`, backend `wkApplyRule_`).
  ④ KPI viếng thăm = Visiting · **Completed** · có ảnh · ngày ≤ hôm nay · không TBD (`kpiVisitOk`, Dashboard `dashBuild` bọc lại; tab 9 công thức thêm `"Complete*"`, vá 1 lần `k68VisitPatch_`).
  ⑤ Thuyết trình: thẻ gọn + dải nhắc buổi chưa đủ báo cáo (chưa tính KPI); form Event review = 5 khung riêng (`#v322-ps`) + đồng hồ độ chi tiết, ghép lại đúng mẫu `-Nhãn: nội dung`.
- **v32.3 (16/10/2026, khối `v323-css` + `v323-js` + `v323b-js` cuối file)**: ① menu 5 nhóm (`TABS` sắp lại, nhãn VN/EN qua getter): Tổng quan · Khách hàng (`cust` = **Địa bàn**,
  `stake` = **Khách hàng**) · Cập nhật công việc (mục ảo `visit` / `other` = weekly + `S.wkTab`, `order` = **Cập nhật đơn hàng**, present, monthly, adp) · Kết quả bán hàng (newacc, mục ảo
  `orderres` = order + `S.ordMode="res"` chỉ thống kê) · Công cụ & Báo cáo. `weekly` vẫn có (thanh dưới điện thoại, `go("weekly")`) nhưng ẩn ở menu bên; `v323Mark()` tô mục đang mở.
  ② `renderDash` viết lại: Tổng (khách hàng · CBC · lượt viếng thăm · đơn · giá trị) + Doanh số 2 khung Tháng / Lũy kế (chọn tháng `#d3-mon`, PIC) + Khách hàng (4 số + 2 danh sách) — không biểu đồ,
  không "Cập nhật dữ liệu khách hàng". ③ `renderKPI` viết lại: mỗi PIC 1 bảng (Mã · KPI `k3Name` · Trọng số · Target · Actual · %, điểm), kỳ Tháng / Quý / Lũy kế; không còn khối KPI Report Hub (`kmMount`).
  Màu % theo file KPI (`tone`). ④ Đơn hàng: ghi chú duyệt ⇒ nhãn ngắn `.v323-st` (title = đầy đủ), ẩn chip loại đơn; "Trả lại bổ sung" ⇒ **"Yêu cầu chỉnh sửa"** (EN "Request changes") ở mọi nơi.
  ⑤ Chi tiết địa bàn (`renderAcc`): cột `#a3Side` chuyển sang PHẢI, đầu cột = khối **Mục tiêu & tình trạng ADP** (`v323AdpBlock`: nhóm A–D, target/actual %, Objective, Key action, review quý gần nhất);
  điện thoại hiện khối này đầu tab Dòng thời gian. Người dùng yêu cầu: tối giản, hạn chế biểu tượng, không diễn giải dài.
- **v32.4 (16/10/2026, khối `v324-css` + `v324-js`)**: Thêm địa bàn mới trùng TÊN địa bàn cũ không còn bị chặn / tự dùng lại (tên phòng khám trùng là bình thường, mã KH khác nhờ miền + tỉnh + loại):
  `saveNewAccount` bọc ⇒ khung `#v324-dup` liệt kê địa bàn cùng tên (ưu tiên cùng loại + tỉnh) ▸ **Dùng địa bàn này** (`v324Use`) hoặc **Tạo địa bàn mới** (`v324New`, gọi hàm gốc bỏ qua bước trùng tên).
- **v32.5 (16/10/2026, khối `v325-css` + `v325-js` + `v325m-css` + `v325m-js`, backend `MMH_SalesTasks.gs` v1.2)**: ① Công việc khác (VN, `ATS_ON()`, không phải Management / Admin / Director / HOD — `FXK.on()`):
  chỉ 3 Key task cố định / tháng "Báo cáo và kế hoạch · Trực fanpage và tư vấn · Tuyển sinh sự kiện Tmm.yyyy" (FY68 09/2026 → 08/2027). `formOtherKey("")` / `calAddOther` / `calNewKey` ⇒ `fxOpen(iso)` (chỉ 3 key của tháng đó;
  chưa có ⇒ `addKey` rồi mở form sub), sửa key ⇒ tên khoá, không thêm sub vào key khác. Nhóm Thái giữ nguyên. ② Họp tuần 4 mục (`MT_STEPS`): Tổng quan (#mtNpp + KPI tháng `#mt5Kpi`) · Khách hàng (`#mt2Body`,
  ghi chú `custNote`) · Hoạt động & Kế hoạch (`#mt3Tabs`: đi địa bàn · công việc khác · thuyết trình · công tác · ADP, `visitNote`) · Kết quả bán hàng (`#mt4Tabs`: SKU · đơn hàng, `salesNote` + `other`). Bỏ thầu
  (`mtTdLoad` / `mtPaintTd` rỗng). Snapshot `v:2` thêm `kpi` / `adp` / `other`; `mtRecHtml` (email / PDF / lịch sử) theo 4 mục, biên bản cũ (v1) giữ bố cục cũ; bảng tổng quan email bỏ cột thầu.
- **v32.6 (17/10/2026, sửa khối `v325-js` / `v325m-js`, backend `MMH_SalesTasks.gs` v1.3 + crm-thai)**: ① Key task cố định thứ 4 **Đào tạo và nghiên cứu**; nhóm Thái (`isTH() && ownTasks()`) dùng cùng bộ chọn,
  tên tiếng Anh `Reports & Plans · Fanpage & Consulting · Event Enrolment · Training & Research · Others MM/yyyy`. Mỗi key có mô tả ngắn (`BASE[i].d`) trong `fxOpen` + gợi ý đầu việc (`ex`, placeholder + `.fx-hint`
  ở form đầu việc). ② Họp tuần: ghi chú RIÊNG từng tab (`NOTE`: visitNote · otherNote · presNote · tripNote · adpNote · skuNote · ordNote; Thái không có tab đơn ⇒ salesNote), khung `#mt3Note` / `#mt4Note`
  đổi theo tab (`paintNote`, chỉ vẽ lại khi đổi tab — không vẽ lại lúc đang gõ), chấm `.mt5-nd` = tab đã ghi; email / PDF in ghi chú dưới từng phần.
- **v32.7 (17/10/2026, khối `v327-js`)**: web app Turnover chỉ cho người trong domain ⇒ máy đăng nhập Gmail khác / nhiều tài khoản / Safari báo "Không đọc được file Turnover". `turnoverJsonp` bọc:
  lỗi trực tiếp (trừ hết giờ) ⇒ đọc qua Training Hub `rhTurnover` (HUB v3.32, `RH_Turnover.gs`: rhKey + phiên `tk`, UrlFetch bằng quyền chủ Training Hub); thành công ⇒ nhớ 12 giờ (`localStorage.mmh_to_via`),
  lần sau đi thẳng đường vòng, lỗi thì thử lại trực tiếp. Mock: `open({toBlock:true})` (turnover 403) + action `rhTurnover`.
- **v32.8 (17/10/2026, khối `v328-css` + `v328-js`)**: chứng từ đơn hàng dán ẢNH CHỤP MÀN HÌNH — `formOrder` bọc ⇒ khung `#v328-drop` (kéo thả · **Dán ảnh** `v328Paste('ox')` = `navigator.clipboard.read` cho điện thoại ·
  Chọn file = input `#ox_file` cũ); Ctrl+V khi form đơn mở ⇒ `oxFiles` (đường tải `orderDoc` cũ), ảnh dán đặt tên `ChupManHinh_yyyyMMdd_HHmmss_<số thứ tự>.png` (dán nhiều tấm liên tiếp cho chứng từ dài, khung đếm "đã có n file"). Mở mới: nút "Dán ảnh chụp màn hình" `#v328-na` dưới `#naDrop` (`naWireDrop` bọc).
- **v32.9 (17/10/2026, sửa khối `v322-js` + khối mới `v329-css` / `v329-js`)**: ① Đơn hàng = 1 trang (bỏ chế độ `S.ordMode="res"`, mục ảo `orderres` gỡ khỏi `TABS`; `order` chuyển sang nhóm Kết quả bán hàng, nhãn "Đơn hàng";
  `go("orderres")` ⇒ `order`): số liệu + nhóm sản phẩm (`.v329-top`) trên, danh sách dưới; cột Ngày đặt thay dải chấm ngày; "x sản phẩm" thay "x dòng"; bấm 1 đơn ⇒ `v329Open(k)` màn hình Chi tiết đơn hàng
  (`window.__ordG` = nhóm dòng theo đơn, nút Sửa đơn = `rOrder`). Dòng sản phẩm `.v322-lines` vẫn có trong DOM (ẩn) để v32.0 tìm đơn. ② `renderDash` 2 tab (`S.d3.tab`, `localStorage.mmh_d4_tab`, `#d4-tabs`):
  Doanh số (cột theo tháng `vbars` thực tế + vạch mục tiêu, KPI doanh số mỗi dòng theo mục tiêu riêng `hbars(...,self)`, nhóm sản phẩm, khách giá trị cao) · Khách hàng (viếng thăm theo tháng, khách theo loại,
  độ phủ theo PIC, cần chăm sóc lại). SVG một màu `--t-pri` + vạch xám, `<title>` để rê chuột. ③ Backend: sửa #ERROR! KPI viếng thăm tab 9 (`k68VisFix_`, K68_VIS_VER 1017).
- **v33.0 (17/10/2026, khối `v330-css` + `v330-js`, review vai Quản lý / PIC)**: ① Đi địa bàn / Công việc khác: máy tính ẩn thanh 3 tab con (`.wk-tabs.v33-hide`), `wkTabBar` thêm tiêu đề + `#v33-wkseg`
  Danh sách · Lịch (`S._v33wk` = danh sách gần nhất); điện thoại giữ 3 tab, nhãn "Đi địa bàn". Chữ "Thông tin địa bàn" ⇒ "Đi địa bàn" mọi nơi. ② `formWeekly` / `ntTbdSync` bọc: chọn account ⇒ tự điền
  Type task / Sales Process / Product group theo lượt gần nhất của account (không có ⇒ lần nhập trước `localStorage.mmh_nt_last`). ③ Dashboard (`renderDash` bọc): khung **Cần xử lý** `#v33-todo`
  (đơn `v321Count`, Mở mới `canDecide` / `naIsRet`, thuyết trình chưa đủ báo cáo, lượt đi địa bàn quá ngày chưa xong ≤ 30 ngày), bảng **So sánh theo PIC** `#v33-pic` (quản lý, toàn nhóm), `#v33-omix` đơn theo
  trạng thái / loại, `#v33-act` hoạt động theo loại + phản hồi, `#v33-picc` độ phủ theo PIC. ④ Thanh dưới điện thoại: Lịch · Địa bàn · Hôm nay · **Đơn hàng** · Thêm (`fourth` ưu tiên order); Họp tuần ẩn `#fab`
  (`body.v33-meet`); `#btnTeam` ẩn (chọn nhóm chỉ ở menu bên / Thêm ▸ Nhóm đang xem); `#updBtn` ẩn trên điện thoại. ⑤ "Đơn hàng CRM" ⇒ "Đơn hàng"; "Công việc trong tháng" ⇒ **"Kế hoạch tháng"** (EN Monthly Plan).
  Gửi báo cáo gom 1 chỗ: nút KPI / Kế hoạch tháng / Ctrl+K ⇒ `S.rpKind=…; go("report")`. Nhắc đơn hàng / thuyết trình 1 lần / ngày (localStorage). Câu lỗi kỹ thuật (Code.gs, Deploy) ⇒ câu thường. `.empty>.e` ẩn (emoji màn trống), chip NPP Họp tuần bỏ emoji.
- **v33.1 (17/10/2026, sửa khối `v330-js`, backend CRM v10.15 `rpStatus`)**: khung Cần xử lý thêm "báo cáo tuần trước chưa gửi" (`rpMiss`: tuần thứ Hai trước; quản lý = `S.master.pic` chưa có `sent[pic].from ≥` tuần đó,
  PIC = của mình; bấm ⇒ Gửi báo cáo; chỉ xét tuần bắt đầu sau `since` của backend — tuần đầu tiên được xét là 19–25/10/2026). `rpStatus` đọc 10 phút / lần (`S._rpSt`), nhóm Thái bỏ qua; có trong `READ` (chế độ thử). Mock: action `rpStatus`.
- **v33.2 (22/10/2026)**: email thông báo đơn hàng mới gửi **HOD** (người duyệt đơn của nhóm, backend CRM v10.16 `ordNewMail_` ⇒ `ORDER_APPROVERS`), không còn gửi Giám đốc (người dùng yêu cầu). Dòng nhắc `#v322-mail` trong form đơn mới + tour `order` đã đổi chữ.
- **v33.3 (23/10/2026) — Thống kê gửi báo cáo + email tự đánh giá quý (`rpstat/rpstat.js` GIỐNG HỆT MMH-Report, khối `v333-js` = `RPSTAT_CFG`, nút `#rps-btn` trước `#btnHelp`)**: xem CLAUDE.md của MMH-Report (v18.6).
  Backend `MMH_ReportLog.gs` (mmh-backend) ghi báo cáo tuần thật của CRM Dental / Surgical / Eyeless (lịch VN) và Thái (lịch TH) vào sheet ẩn `_MMH_REPORT_LOG`; `rpLog` có trong `READ` (chế độ thử / hộp cát).
- **v33.4 (28/10/2026, khối `v334-js`, backend CRM v10.17)**: đơn nhiều sản phẩm — lỗi: `nextOrderNo()` trả "" khi trong máy chưa có đơn có số ⇒ máy chủ coi mỗi dòng là 1 đơn ⇒ Gửi xác nhận / duyệt / KPI C5 chỉ dòng đầu
  (máy chủ nay gom dòng không số theo account + ngày + PIC + tháng và tự cấp Order No.). **Sửa đơn = cả đơn**: `formOrder` bọc ⇒ `v334Lines(o)` (cùng Order No. + account + ngày như danh sách v32.2) ⇒ `S.ordProds` mọi dòng
  (mỗi dòng giữ `_row`), nút `#v334-add` Thêm sản phẩm; ✕ ⇒ `S.editing.del`. `obAddOrders` bọc gắn `_row` đúng từng dòng + dòng bỏ `{_row,_del,_no,_nm}` (`_ed` = mã lô); `afterWrite` bọc: lô có `_ed` ⇒ bỏ dòng cũ trên máy rồi
  thêm theo số dòng mới (xoá dòng làm số dòng dời) + tải lại tab; `patchLocal` bỏ qua dòng `_del`. Xoá đơn khi sửa cả đơn ⇒ `deleteRow` từng dòng từ dưới lên.
- **v33.5 (28/10/2026, khối `v335-css` + `v335-js`, backend CRM v10.18 + Training Hub v3.34)**: `oaOpen(key?)` = màn **Duyệt đơn hàng** `#oav` (thay bảng duyệt cũ `oa-body`): **Từng đơn** (lật ‹ ›, phím ← →, vuốt;
  thông tin + dòng sản phẩm + chứng từ xem ngay bằng ảnh thu nhỏ Drive / "Xem đủ trang" iframe preview; Xác nhận ⇒ tự sang đơn kế) và **Danh sách** (tick nhiều đơn đủ điều kiện ⇒ Xác nhận / Không xác nhận 1 lần), lọc PIC,
  trạng thái từng đơn trên máy (`V.st`). KHÔNG dùng `prompt` / `confirm` (trình duyệt trong app email điện thoại không hiện ⇒ lỗi "bấm không thấy gì"); `v320Dec` trên thẻ đơn cũng chuyển sang cách này.
  Link email `#oa=<key>&lk=<vé>`: chưa có phiên ⇒ Training Hub `rhAuthLink` đổi vé lấy phiên (`AUTH.grant` mở ra cho khối này) rồi tải lại; vé hỏng ⇒ màn đăng nhập, đăng nhập xong vẫn mở đúng đơn (chờ ≤ 10 phút).
  Handler `#oa` cũ trong `v320-ord` đã gỡ.
- **v33.6 (28/10/2026, khối `v336-js`, backend CRM v10.19)**: ① đơn bị tách sau khi cập nhật chứng từ (app cũ sửa 1 dòng ⇒ chỉ dòng đó có Order No.) — `v336OrdNo(o)`: dòng không số cùng account + ngày + PIC
  với dòng có số (chỉ 1 số) ⇒ dùng số đó trong MỌI khoá nhóm đơn (`ordKey` v32.3 / v32.9 / v33.0, danh sách v32.2 `render`, `okey` v33.4); backend `ordNoHeal_` điền số + loại đơn / chứng từ thật trên sheet.
  ② đổi ngày đi địa bàn bị quay lại: `loadTerritoryAll` bọc ⇒ phủ lại lệnh `WQ` chưa gửi (không phủ lệnh lỗi) + 4 giây / lần; backend `wkResolve_` nhận dòng theo account + PIC + ngày cũ khi số No lệch.
  ③ T&E (`teForm` bọc): Khách hàng tham dự chỉ chọn trong danh sách của PIC buổi (`S.cbcRows` người liên hệ + `S.custIndex` địa bàn, `v336TePool`), không còn gõ tên ngoài danh sách.
- **v33.7 (28/10/2026, sửa khối `v335-js` + khối mới `v337-css` / `v337-js`, backend CRM v10.20)**: Yêu cầu chỉnh sửa = **NHÁP trên máy** (`D`, `localStorage.mmh_oav_draft_<pic>`, nhận xét riêng từng đơn;
  danh sách tick nhiều đơn ⇒ 1 nhận xét chung, cho chọn cả đơn chưa đủ điều kiện) ⇒ dải vàng `#oav-dr` "n đơn có nhận xét chưa gửi" ▸ **Gửi yêu cầu chỉnh sửa** = 1 lệnh `orderDecide decision=return` + `notes {key:nhận xét}`
  (mỗi sales 1 email, link `#ox`). Nháp của đơn không còn chờ duyệt tự bỏ. Phía sales: `oxOpen()` = hộp `#oxv` "Đơn hàng cần chỉnh sửa" (đơn của mình có Ghi chú duyệt "Cần bổ sung: …", tách nhận xét / người / giờ) ▸ Sửa đơn (`formOrder`) · Gửi xác nhận lại (`v320Req`);
  tự mở 1 lần khi có yêu cầu mới (`mmh_ox_seen_<pic>` = chữ ký nhận xét, chờ `#upd` / `#dl` / `#kpn` / hộp thoại đóng 3 nhịp liền), nút "Xem nhận xét" `.v337-b` trên dải `.v321-ban`, link email `#ox`.
- **v33.8 (29/10/2026, khối `v338-css` + `v338-js`) — Báo cáo tháng Word (`MRW`, chỉ Dental / Surgical)**: theo mẫu "Báo cáo hoạt động Sale MMH" (thực hiện tháng + kế hoạch tháng sau) của chị Tuyên.
  Nút `#mrw-btn` ở Gửi báo cáo ▸ Báo cáo tháng (sau Tải PDF) và Kế hoạch tháng ⇒ `MRW.open()` (chọn tháng / PIC; quản lý chọn được toàn nhóm). Số liệu tự lấy trên máy (`loadAll`): Turnover
  (`turnoverByDistributor` / `productStat`: NPP tháng + lũy kế + Forecast tháng sau, Jizai SL / Composite / thẻ sản phẩm Surgical), đơn hàng (nhóm SP, loại 1/2/3, theo loại khách, bỏ đơn từ chối), `naList`
  (case Approved trong tháng, Draft / Pending = đang làm), `mtTenders` (gọi thẳng — `mtTdLoad` đã rỗng từ v32.5), đi địa bàn (`Customer feedback`, kết quả, lý do dừng, lượt đã lên lịch tháng sau theo kênh + tỉnh),
  thuyết trình (mục "Phản hồi khách hàng" của Event review, buổi tháng sau), PLAN / RESULT Kế hoạch tháng theo `mnTplFor`, Key task "Tuyển sinh sự kiện Tmm.yyyy" (Công việc khác).
  Mục CRM chưa có chỗ ghi (yếu tố thị trường, sản phẩm lỗi, số đại lý dự kiến mở, doanh số dự kiến, kế hoạch thầu, MKT) = ô nhập `MAN`, nháp `localStorage.mmh_mrw_<nhóm>_<PIC>_<tháng>`.
  File .docx dựng từ đầu bằng JSZip (A4, Aptos, tiêu đề navy) — không gửi backend. Test: Playwright + mock (`list` / `visitFeed` / `naList` / `mtTenders` / `weekly` / `getTurnoverData`).
- **v33.9 (29/10/2026, sửa khối `v338-css` / `v338-js`) — Báo cáo Word = BẢN NHÁP sửa được (mọi PIC Dental / Surgical)**: số liệu ⇒ `buildModel` (danh sách mục `{k:title|sub|h1|h2|h3|b|n|p|t}`,
  `b` = dòng gạch đầu `lb` đậm + `t`, `ph` = ô sales cần ghi; `t` = bảng `head/rows/w/num/total`) ⇒ trình soạn `#mrw-ed` trong hộp: sửa chữ / ô bảng (contenteditable), `+ Thêm` (dòng · đoạn · bảng · tiêu đề · mục),
  `×` (tiêu đề ⇒ xoá cả mục tới tiêu đề cùng cấp), ↑ ↓, Hoàn tác (`ST.undo`, 40 bước), **Lấy lại số liệu** (`build(true)`). Nháp `localStorage.mmh_mrw_doc_<nhóm>_<PIC>_<tháng>`; Tạo file Word = `xmlOf(items)`
  (dòng trống bỏ qua, tiêu đề nhỏ không còn nội dung ⇒ "(chưa cập nhật)", bảng chữ ký giữ cuối). API test: `MRW.items()` / `MRW.f` / `MRW.c` / `MRW.add` / `MRW.del` / `MRW.radd`.
- **v34.0 (29/10/2026, khối `v340-js`, backend CRM v10.21)**: số lượng Composite / JIZAI hỗ trợ (C6 / C7) chỉ cộng đơn **Đã duyệt**, giống C5 — `k8Live` bọc: supp_comp / supp_jizai lọc `k8OrderRows` theo
  `v316OrdNeed` + `v316OrdAppr` (đơn cũ không loại trước 10/2026 tính như cũ; tháng vẫn là tháng đặt). Ghi chú `.k8-note` đổi chữ theo đó.
- **v34.1 (30/10/2026) — nhóm Thailand Dental (`thaid`) + T&E cho 2 nhóm Thái**: `TEAMS.thaid` (backend `crm-thai-dental` ở mmh-backend, file "1. Thailand - Dental Action FY68" dựng lại theo bố cục
  Thailand Surgical; cờ như `thai`: tiếng Anh, không đơn hàng, không ảnh, Công việc khác ở ALL TASK). `isTHk(k)` = thai | thaid, `isTH()` đúng cho cả 2 nhóm ⇒ mọi giao diện / chữ tiếng Anh của nhóm Thái
  dùng chung. ROLES Yong · Man · Sui (`team:"thaid"`); Dao `teams:["thai","thaid"]` ⇒ `userTeams()` > 1 ⇒ mục "Nhóm đang xem" ở menu bên / Thêm, `grant()` + `teamOfPic()` giữ nhóm Thái đang chọn.
  Báo cáo nhóm thaid: To Shuhei · Cc Ha + Hoa (backend gửi; app chỉ hiện tên — không đưa email Shuhei / Yong / Man / Sui vào repo). Doanh số NPP thaid: segment Dental + MMG, NPP DDI / Promptdent / VRP (không gán PIC — F4-00 chung). NA: C2-01 Yong (key account).
  T&E (`teOn()`): Dental VN + thai + thaid (Training Hub `rhCustTrain` nhận team thaid, nhóm Thái ghi tiếng Anh; chỉ Dental VN tính C10). Kiểm tra tour thêm `tools/tour_check.js --thaid`.
  File Dental Thái KHÔNG đánh số tên sheet (người dùng yêu cầu): khối `v341-js` bỏ số trong chữ hiển thị tên sheet ("sheet 6. CUSTOMER VISITING" ⇒ "sheet CUSTOMER VISITING") khi nhóm thaid
  (bọc `i18nNode` + `trBlock`), thêm luật `RULES_EN` cho chữ còn sót (Họp tuần, Gửi báo cáo). Nhóm thaid PHẢI full tiếng Anh — kiểm bằng bộ quét chữ Việt (đăng nhập Yong, team thaid).
  Thống kê gửi báo cáo đọc backend crm-thai-dental từ v35.7 (`rpstat.js` v1.2).
- **v34.2 (31/10/2026, khối `v342-css` + `v342-js`)**: sales gửi xác nhận NHIỀU đơn 1 lần — nút "Gửi xác nhận nhiều đơn" (`.v342-b` trong dải `.v321-ban`, `#v342-h` đầu trang khi ≥ 2 đơn đủ điều kiện) ⇒ `v342Open()`
  bảng đơn Chờ duyệt của mình (Admin: mọi đơn) từ `S.ordAp`, chọn từng đơn / Chọn tất cả (chỉ đơn `ready`; mặc định chọn sẵn đơn chưa gửi / "Cần bổ sung") ⇒ `orderRequest keys=[…]` 1 lệnh mỗi PIC
  (backend vốn nhận nhiều đơn: 1 email liệt kê mọi đơn, link `#oa`). Đơn chưa đủ điều kiện hiện mờ + lý do.
- **v34.3 (31/10/2026, khối `v343-css` + `v343-js`, backend CRM v10.22)**: ① Task Result = **4 ô cố định** (Actions Taken · Current Situation · Customer Feedback · Opportunities / Next Steps, mỗi ô nút Nói) —
  bỏ nút "Chèn khung 4 mục" (người dùng yêu cầu). Ô gốc `#tk-result` / `#nt_result` ẩn, ô con `<id>-p0..3`, ghép lại đúng định dạng cũ `Người gặp: …\n1. Actions Taken: …` (backend / báo cáo không đổi);
  picker người gặp ghi thẳng ô gốc ⇒ dò 400 ms. Completed (không TBD) ⇒ bắt buộc đủ 4 ô (`saveTask` chỉ kiểm khi sửa kết quả hoặc mới chuyển Completed — việc cũ không bị chặn).
  ② Người liên lạc ⇒ **Key stakeholder** (tab 2. CBC): backend `cbcEnsure_` (tìm theo địa bàn + tên bỏ dấu / SĐT, chưa có thì thêm) dùng ở `saveCustomerCbc`, `saveOrders` (trả `cbc[]`) và action `cbcEnsure`.
  Form đơn hàng: `#o_contact` = ô gõ + datalist (người mới ⇒ mở khoá Chức danh / SĐT); địa bàn trùng tên ▸ `v324Use` vẫn lưu người liên lạc (`cbcEnsure`).
  ③ Đơn hàng: khách chưa có lịch sử chăm sóc ⇒ nút **Thêm lịch sử chăm sóc** (`v322CareAdd` ghi đè, khung `#v343-care`: ngày ≤ ngày đặt, loại, người gặp, nội dung; Visiting thêm feedback + next action) ⇒ `saveWeekly`
  1 dòng Completed vào tab 6 ngay (không mở form task, đơn giữ nguyên) + `cbcEnsure` người gặp. ④ Chuyển Completed: lớp v23 cũ đổi ô Ngày sang hôm nay — `v343b-js` bắt `change` ở `window` (chạy trước v23) nhớ ngày cũ,
  hàng `#v343-fin` "Task này kết thúc vào: Ngày đã chọn (mặc định) · Hôm nay · Ngày khác (≤ hôm nay)" đặt lại ô Ngày; lưu ⇒ `finish` = ngày đó + `finKeep:1` (backend `wkApplyRule_` v10.22 giữ, kẹp [start, hôm nay]). `dnNote` tắt.
  ⑤ Dòng sản phẩm đơn hàng (`v343c-js`, ghi đè `ordRowHtml` / `ordSync` / `ordNum` / `ordCalc`): thứ tự Product type · **SL** · **Unit price** · Amount; ô giá + Amount hiện dấu chấm nghìn (`v343Dot`),
  `ordSync` bỏ dấu chấm ⇒ `S.ordProds[i].price` luôn là số trơn (đừng đọc thẳng `#op_u…` mà không bỏ dấu).
- **v34.4 (02/11/2026, khối `v344-css` + `v344-js`) — cài được như ứng dụng (PWA, giống Training Hub v6.4)**: `manifest.webmanifest` + biểu tượng `media/app/` (logo MANI + chữ CRM) + `sw.js` ở gốc repo.
  Máy tính: nút **Cài app** `#pwaBtn` trên thanh trên cùng (ẩn ≤ 720px và khi đang mở bằng app đã cài, `html.v344-app`); điện thoại: Thêm ▸ Tiện ích ▸ Cài app. `window.MMHApp.install()`:
  Chrome / Edge / Android ⇒ hộp cài của trình duyệt (`beforeinstallprompt`), iPhone / iPad / Safari Mac ⇒ hướng dẫn từng bước (VN / EN theo `TX`).
  `sw.js` KHÔNG giữ dữ liệu cũ: mọi file cùng trang (trang, .js, .json) lấy mạng trước; chỉ ảnh / biểu tượng trả bản lưu rồi tải mới; Apps Script / Drive / CDN / PDF / Word không đụng tới.
  Đổi quy tắc lưu đệm ⇒ tăng hằng `V` trong `sw.js`. Gỡ khẩn cấp: thay `sw.js` bằng dòng ghi ở đầu file. iPhone: app đã cài có bộ nhớ riêng ⇒ đăng nhập lại 1 lần.
  HDSD CRM đầy đủ (VN + EN) dựng ở kho riêng tư mmh-backend `ifu/` (đích `crmvi` / `crmen`) — có link Sheet thật nên KHÔNG đưa PDF lên repo công khai này.
- **v34.5 (02/11/2026, khối `v345-js` + `v345-css` + `rhnotify/rhnotify.js` GIỐNG HỆT MMH-Report — sửa 1 nơi chép sang nơi kia) — nút "Nhắc tôi" / "Mentions" `#rhn-btn`** (thanh trên cùng, trước `#updBtn`;
  điện thoại chỉ biểu tượng @): hộp thông báo chung Training Hub v3.38 (`RH_Notify`, `rhNotifyList` / `rhNotifySeen`). App **Sự kiện MKT** ghi khi PIC được @nhắc tên (bình luận, biên bản họp), được giao việc,
  có việc chờ duyệt / bị trả lại ⇒ số đỏ + thẻ báo 1 lần / phiên (chờ `#upd` / `#dl` / `#kpn` / `#ov` đóng) ⇒ bấm mở đúng chỗ ở app Sự kiện. `TRN_KEY` nằm trong phạm vi riêng ⇒ `RHN_CFG.key` có giá trị dự phòng.
  Xem CLAUDE.md của MMH-Report (v19.0).
- **v34.6 (02/11/2026, sửa khối `v322-js` + `v343b-js`, khối mới `v346-css`; backend CRM v10.23)**: ① trang Đơn hàng thêm 2 thẻ **JIZAI · số vỉ** / **Composite · số tuýp** (tổng SL dòng có chữ jizai / composite trong
  Product type + Detail, cùng phạm vi Nhóm sản phẩm: tháng đang chọn / lũy kế đến tháng; bỏ đơn từ chối; "đã duyệt" = `apSt` ok | old), lưới thẻ 3 cột (`.v346-kp`).
  ② KHÔNG có khoá tháng khi thêm đơn; luật duy nhất = lịch sử chăm sóc. Đơn nhập bù (ngày đặt đã qua): lượt Completed từ ngày đặt − 30 **đến hôm nay** đều tính (`v322CareOf` + backend `ordCareOf_`);
  khung Thêm lịch sử chăm sóc cho chọn ngày tới hôm nay (mặc định = ngày đặt).
- **v34.7 (02/11/2026) — Báo cáo KPI tháng (FM01) / quý (FM02) theo quy trình MMHSOP_009 (`kpisop/kpisop.js` GIỐNG HỆT MMH-Report, khối `v347-js` = `KPISOP_CFG`)**: xem CLAUDE.md của MMH-Report (v19.1).
  Gửi báo cáo ▸ KPI / KPI & Mục tiêu ▸ Báo cáo KPI tháng · Báo cáo KPI quý. Nhóm Thái (`isTH()` hoặc team có "thai") ⇒ giao diện + mẫu Word + email tiếng Anh; nhóm VN ⇒ tiếng Việt. Hạn ngày 05, To Trưởng bộ phận + Tổng Giám đốc, CC Kế toán.
- **v34.8 (02/11/2026, khối `v348-js`)**: file CRM Thailand Dental đổi tên sheet **CUSTOMER VISITING → CUSTOMER TASK**, **ALL TASK → OTHERS TASK** (backend `crm-thai-dental/TH_DentalFix.gs`, xem CLAUDE.md mmh-backend) ⇒
  chữ trên app nhắc tên sheet đổi theo khi nhóm `thaid` (bọc `i18nNode` / `trBlock` / `thdSheetName`, `window.thdTaskName`). Nhóm Surgical Thái giữ tên cũ. Cùng đợt backend: mã khách "N??" (CODE MAP), dropdown Co-visiting,
  PRODUCT TEST cột Result link, ADP cột Key account + Profile completed ⇒ KPI C2-02 tự tính.
- **v34.9 (02/11/2026, `kpisop.js` v1.1)**: gửi chính thức báo cáo KPI = thanh xác nhận trên khung (không dùng `confirm()`), lời chào theo chức danh (nhóm Thái "Ha san") — xem CLAUDE.md MMH-Report v19.2.
- **v35.0 (02/11/2026, sửa khối `v335-js`)**: màn Duyệt đơn hàng — trạng thái "Đã yêu cầu chỉnh sửa" (`V.st` = `ret`) chỉ nhớ trên máy, trước đây coi là xong (`done`) ⇒ ẩn mọi nút và KHÔNG bao giờ xoá
  khi trang còn mở ⇒ sales sửa / gửi lại, HOD vẫn không thấy nút Xác nhận. Nay: `fin(o)` (chỉ `ok` / `no`) quyết định ẩn nút; `merge()` bỏ `ret` khi Ghi chú duyệt trên máy chủ không còn "Cần bổ sung"
  (sales đã Gửi xác nhận lại) hoặc đơn đổi (`sig`: số tiền, dòng, chứng từ, loại, thầu); `open()` luôn đọc lại `orderPending` rồi vẽ lại.
- **v35.1 (03/11/2026, khối `v351-js` + móc chế độ trong `v338-js`) — Báo cáo gửi NPP (Dental VN)**: nút **Báo cáo gửi NPP** `#mrw-npp` cạnh `#mrw-btn` (Gửi báo cáo ▸ Báo cáo tháng, Kế hoạch tháng) ⇒ `V351.open(mon)` =
  `MRW.open(mon,"npp")`. `MRW` nay có chế độ: `MRW.modes[tên] = {title, init, head, model(D,R,ST,H), file, name}`, `MRW.H` = hàm dựng mục, `MRW.st()`; khoá nháp thêm `_npp_<npp>`.
  **Mỗi file = 1 NPP** (Phuong: Meci + Việt Thái = 2 file; sales chỉ thấy NPP của mình theo `DISTRIBUTORS_BY_TEAM.dental`, quản lý / trưởng nhóm thấy cả 4). Số liệu: Turnover của đúng NPP
  (segment Dental / MMG, Jizai / Composite, tháng + lũy kế + Forecast tháng sau), đơn hàng hỗ trợ = Partner khớp NPP (`V351.isNpp`; Partner trống + PIC chỉ có 1 NPP cũng tính; bỏ đơn từ chối),
  tóm tắt Customer visiting tháng của PIC (Completed, bỏ TBD): số khách, nhóm khách, tỉnh, sản phẩm, phản hồi tích cực / tiêu cực (cột Customer feedback — xét tiêu cực trước, "Không quan tâm" = tiêu cực;
  trích mục "3. Customer Feedback" của Task Result). Ghi tay: yếu tố thị trường, số đại lý mở mới, doanh số kênh tư nhân, kênh thầu, MKT.
- **v35.2 (04/11/2026, khối `v352-css` + `v352-js`, backend CRM v10.24 `deleteOrder`)**: PIC xoá được đơn hàng của mình — lỗi cũ: backend `deleteRow` chặn tab order với sales, đơn nhiều dòng xoá từng dòng,
  `confirm()` bị chặn trong app đã cài. `delOrder` ghi đè: xác nhận ở chân hộp (`#v352-ask`) ⇒ 1 lệnh `deleteOrder rows=[{_row,_no,_nm}]` (mọi dòng `S.editing.lines`) ⇒ `patchLocal` từ dưới lên + `afterWrite`.
  Đơn đã duyệt + không phải quản lý / người duyệt / Admin ⇒ nút thay bằng ghi chú `#v352-note` (backend cũng chặn `APPROVED`). `W28.deleteOrder` (rid).
- **v35.3 (05/11/2026, sửa khối `v334-js` + `obSend`, backend CRM v10.25)**: sửa / bỏ dòng đơn hàng lưu đúng (sales báo 05/11/2026). ① `ordGK(o)` (cạnh `k8Ym`) = khoá 1 đơn GIỐNG máy chủ `ordKey_`:
  số + PIC + tháng + account + ngày đặt (không số: account + ngày + PIC + tháng) — mọi chỗ gom đơn (danh sách v32.2 / v32.9 / v33.0, Sửa cả đơn `okey`, `renderOrder`) dùng hàm này; gom đơn mới phải dùng `ordGK`.
  ② Sửa cả đơn chỉ lấy dòng từ bản tab Đơn hàng mới nhất (`pool`, không trộn `S.acc` / `S.detail` có số dòng cũ ⇒ dòng "ma"), đơn mở từ trang khác đổi sang đúng dòng (`fresh`, theo số + account + chữ ký).
  ③ Mỗi dòng sửa / bỏ gửi `_no` / `_nm` / `_sg` (`ordSigOf` = loại · SL · đơn giá lúc mở form) ⇒ máy chủ lệch thì trả `STALE`, không ghi gì; `obSend` bỏ lệnh + tải lại đơn (không gửi lại).
  ④ Đơn chưa có ngày đặt: không tự điền hôm nay (`#v353-day`). ⑤ Máy chủ cấp số mới khi số app tự đếm đã có (`renumbered`) ⇒ toast số thật. Test: `mmh-backend/ifu/capture` + kịch bản backend có trạng thái (dời số dòng).
- **v35.4 (05/11/2026, khối `v354-js`)**: chống lưu đơn trùng — `saveOrder` bỏ qua lần bấm trong 4 giây sau một lần gửi thật (`hold`, dùng `setTimeout`, không dùng `Date.now()` vì test cố định giờ);
  `obAddOrders` bỏ lô dòng giống hệt lô vừa gửi trong 2 phút (`sig`: dòng sửa / bỏ + account · ngày · số · loại · SL · giá · Detail). Dữ liệu cũ rà / sửa bằng backend `ordDiag op=audit` · `op=heal` · `op=renumber` · `op=dellines` (CLAUDE.md mmh-backend).
- **v35.5 (06/11/2026, khối `v355-css` + `v355-js`, backend CRM v10.26) — Cảnh báo ảnh đi địa bàn dày đặc (người dùng yêu cầu)**: chỉ **HOD + Giám đốc** (+ Admin) — Team Leader / PIC không thấy (`PHA.allowed`:
  phiên `level` hod | director, admin, hoặc `ROLES` title Director / Head of). Nhóm có chụp ảnh: Dental · Surgical · Eyeless (nhóm Thái bỏ). `visitFeed` 14 ngày của từng nhóm (JSONP riêng `__phaJp`, 15 phút / lần) ⇒
  `PHA.detect(rows, team)`: theo PIC + ngày, 2 ảnh LIÊN TIẾP ở 2 khách KHÁC nhau cách < 15 phút (`GAP`) ⇒ chuỗi; ≥ 3 ảnh = bất thường, ≥ 5 = rất bất thường, GPS không khớp thời gian di chuyển (> 60 km/h) ⇒ ít nhất bất thường.
  Giờ ảnh = `shotAt` (giờ chụp, dòng `📷` cột W — app gửi `shot` = `file.lastModified`: bọc `photoGate` + `apiPost`, hàng đợi WQ chuyển `shot`) hoặc `upAt` (giờ tải, ảnh cũ). Bảng `#pha-ov` (Chưa xem · Tất cả, Đã xem lưu `mmh_pha_seen_<pic>`),
  nút `#pha-chip` trên thanh trên cùng (chỉ khi còn chưa xem), Ctrl+K, tự mở 1 lần khi có cảnh báo mới (`mmh_pha_pop_<pic>`, chờ `#upd` / `#dl` / `#kpn` / `#ov` / `#oxv` / `#oav` đóng + tour). Tour `photoalert`. Test: `mmh-backend/ifu/capture` + `t355.cjs` (mock visitFeed theo `_tm`).
- **v35.6 (09/11/2026, sửa khối v21 Event) — tab Event cho Thailand Dental**: `TEAMS.thaid.evUrl` = web app `thai-dental-mkt` (mmh-backend, file "2. Thailand - Dental Event Report FY67", cùng API với `thai-mkt`),
  `evFile` / `evSheet` theo nhóm; `evFileLb()` (tên file trong chữ của trang Event) + `evSheetHref(k)` (nút Open sheet / CUSTOMER LIST: gid do backend trả trong `lists.sheet`, nhóm khác file không dùng gid Surgical `EV_GID`).
  Backend Dental: Type of Event / Plan / Action / tỉnh đọc Master name của file Dental, sản phẩm Jizai and handfile · Bur · Composite, cột A PIC-KPI tự điền khi Sui / Man / Yong tạo sự kiện.
  CRM Dental Thái (backend `crm-thai-dental` TH_DentalFix f2): Type action **Event** + **Co-visiting with distributor** luôn có trong danh sách. Tour `event` (when `hasEvents()`).
  Cùng bản: `TEAMS.thaid.url` = web app MỚI của file THẬT "1. Thailand - Dental Action" (`1ONYLqq…`, backend crm-thai-dental đã chuyển khỏi file draft 09/11/2026).
- **v35.6 (cùng bản) — công tác nhóm Thái (khối `v356-trip` cuối file)**: 2 nhóm Thái (`isTH()`) ⇒ `tripHub` tripMaster / tripPropose / tripInfo / tripUpdate / tripDelete / tripReport đi backend CRM của nhóm
  (mmh-backend `TH_Trip.gs`, file "Thailand Dental / Thailand Surgical - Business trip Approval and Report"), KHÔNG qua Report Hub / file Business Trip VN; `thTripLoad` đọc `tfTrips` của backend đó (key "Business trips MM/yyyy").
  Form: chữ tiếng Anh, chi phí chỉ THB (ô chọn đơn vị thay bằng chữ THB), ẩn Equipment (file Thái không có cột). Thẻ chuyến đi: bỏ ô Device, link "Open … Business Trip file" = file của nhóm. `TEAMS.thai.noTrip=false` (Surgical Thái có lại Công tác).
- **v35.7 (09/11/2026, `rpstat/rpstat.js` v1.2 GIỐNG HỆT MMH-Report v19.3)**: Thống kê gửi báo cáo đọc thêm `rpLog` của **CRM Thailand Dental** (web app file thật `AKfycbwEvi4Y…`), nhãn nguồn tách Thailand Surgical / Thailand Dental (9 nguồn).
- **v35.8 (09/11/2026, `kpisop/kpisop.js` v1.2 GIỐNG HỆT MMH-Report v19.4)**: báo cáo KPI tháng / quý hạn **ngày 05**; hệ thống không gửi cho ai — người dùng tự gửi email từ hộp thư của mình (Soạn email để gửi ⇒ Outlook / Gmail / mailto, bấm Đã gửi ⇒ `rhKpiSent`); nhắc ngày 01–05, quá hạn 06–10 — xem CLAUDE.md MMH-Report v19.4.
- **v35.9 (09/11/2026, khối `v359-css` + `v359-js`, backend crm-thai-dental `TH_AccountMap.gs` + thai-dental-mkt `EV_Roi.gs`) — Thailand Dental, theo khảo sát cải tiến (người dùng duyệt mục 1 · 2 · 3 · 6)**:
  ① tab **Account tracking** (`acct`, nhóm Customers, CHỈ `thaid`): sheet ACCOUNT TRACKING (`acctList` / `acctSave` / `acctGeo`) + chỉ số từ CUSTOMER TASK (`visitFeed` 400 ngày trước → 200 ngày sau): last visit (Visiting / Co-visiting Completed), next step, next visit, stage, 30 / 90 ngày, active (90 ngày);
  sửa District / Distributor / Distributor sales rep. ② **Bản đồ** (cùng tab, `ACM.view="map"`): Leaflet 1.9.4 + markercluster 1.5.3 (cdnjs, tải khi mở; KHÔNG `noConflict` — plugin cần `L` toàn cục), ranh giới tỉnh `geo/th-provinces.json`
  (OpenGISData-Thailand, CC BY 4.0, đã rút gọn; `r` = 6 vùng), nền CARTO light. Tỉnh của account ⇄ tỉnh trên bản đồ: `provName` (bí danh BKK / Korat…, Levenshtein ≤ 2). **Locate accounts** chạy trên trình duyệt: Overpass (bệnh viện / nha khoa OSM, khớp tên + tỉnh)
  ⇒ Nominatim (≤ 80 / lượt, 1,1 s / lần) ⇒ tâm tỉnh (`province`, gần đúng); account đã tìm trong 14 ngày bỏ qua (`mmh_acm_tried`). Ghim tay = `pin` (Move pin), backend không bao giờ ghi đè.
  ③ **Event ROI** (`thaid`, khi `list` trả `roi`): thẻ sự kiện + dải tổng chi phí / doanh thu / ROI, khung **Follow-ups due** (mốc 2 / 4 / 8 tuần sau ngày kết thúc), form sự kiện thêm Budget & ROI (ô công thức = chỉ đọc), Note (Z), Next follow up (AA),
  nhật ký theo dõi (`followup` ⇒ cột AB), **Create budget sheet** (`budgetSheet`). Tour `acct` + bước mới của `event` (`thd()` / `roi()` trong tours.js). Test: Playwright + `mmh-backend/ifu/capture` (app phục vụ qua http — `fetch` file JSON không chạy với `file://`).
- **v36.1 (11/11/2026, sửa khối `v359-js`, backend crm-thai-dental TH_AccountMap v1.3 + kpi KpiThdFix)**: KPI Dental Thailand theo file 04/11/2026 của Owen san — Account tracking có ô **Distributor key account**
  (cột M ACCOUNT TRACKING, `acctSave key=Yes|No`, chip "Key", lọc "Distributor key accounts") ⇒ KPI C2-02 = lượt thăm key account; Type action **Event/Co-visiting with distributor** (đến từ MASTER LIST qua `master_`);
  tên rút gọn KPI mới trong `RULES_ENK` ("Key account visits"). Tour `acct` v2.
- **v36.2 (11/11/2026, khối `v362-js`)**: nhóm `thaid` — lượt Type action "Co-visiting with distributor" / "Event/Co-visiting with distributor" (Completed) được đếm là lượt viếng thăm ở mọi bộ đếm của app
  (`kpiVisitOk` bọc: Dashboard, so sánh PIC, Họp tuần, thẻ KPI) — Yong báo co-visit không vào "visits". Nhóm khác giữ rule chỉ "Visiting". `window.thdIsCoVisit(w)`.
- **v36.3 (11/11/2026, khối `v363-css` + `v363-js`, đề xuất của nhóm Thái)**: nhóm `thai` / `thaid` (`V363.teams`) — Task Result = **1 ô** `#<id>-one` luôn có 4 tiêu đề RESULT_GUIDE, viết sau mỗi tiêu đề.
  `beforeinput` chặn xoá / gõ đè tiêu đề (cả dấu xuống dòng trước tiêu đề; chọn vùng có tiêu đề ⇒ chỉ xoá phần chữ), lưới an toàn `split` / `join` tự đặt lại tiêu đề.
  4 ô ẩn của v34.3 (`#<id>-p0..3`) vẫn là nơi ghép / kiểm đủ 4 mục khi Completed ⇒ backend, báo cáo không đổi; thiếu mục ⇒ ô chung đỏ + con trỏ tới tiêu đề trống. Nhóm VN giữ 4 ô.
- **v36.4 (11/11/2026) — Working Map (`wmap/wmap.js` + `wmap/wmap.css`, người dùng yêu cầu: "kết hợp Tender Map + CRM, gọi là Working Map")**: màn hình mở đầu sau khi đăng nhập
  (1 lần / lượt mở app, `sessionStorage.mmh_wm_seen`) = LỊCH làm việc (trên, Tuần / Tháng, biểu tượng người + loại việc: đi địa bàn · gọi · tin nhắn · thuyết trình / sự kiện · công tác) + BẢN ĐỒ (dưới, SVG tự vẽ
  như Tender Map — KHÔNG dùng Leaflet / thư viện ngoài, chạy cả file://) + bảng chi tiết (phải; điện thoại: trượt lên). Nút **CRM** (`#wm-back`) về giao diện cũ, nút `#wmBtn` trên thanh trên cùng / Thêm ▸ Working Map mở lại.
  Phạm vi xem `WM.cfg.SCOPE`: Nguyen Ha = Việt Nam (mặc định) | Thái Lan, mọi nhóm · Tuyen / Hoa = mọi nhóm VN · Giang = Surgical VN · Viet = Dental VN · Dao = Surgical Thái · người khác (kể cả Dental Thái) = chỉ việc của mình;
  quản lý mặc định xem cả phòng ban, chọn từng người (`#wm-flt`). Dữ liệu chỉ ĐỌC backend từng nhóm qua JSONP (`visitFeed` 5 tháng trước → tháng sau, `customerIndex`, `tfTrips`; surgical + `fuVisits` (vị trí ghim / GPS) + `fuList`;
  thaid + `acctList`; nhóm khác + `oppList`). Vị trí khách: ghim / GPS ảnh (trung vị) ⇒ khớp danh mục cơ sở y tế theo tên + tỉnh ⇒ tâm tỉnh (gần đúng, chấm mờ).
  Địa lý: `geo/wm-vn-geo.js` (34 tỉnh) + `geo/wm-vn-csyt.js` (1.269 cơ sở, từ Tender Map — dựng lại: `node tools/wmap/vn_geo.js ../Tender-Result/map`), `geo/wm-th-geo.js`, `geo/wm-th-csyt.js`
  (3.181 bệnh viện / trạm y tế / nha khoa OpenStreetMap — workflow **Working Map · danh mục cơ sở y tế Thái Lan** tự chạy khi đổi `tools/wmap/th_csyt.py`, máy Claude không tải được). Thao tác dùng form cũ:
  `formWeekly` (Thêm kế hoạch, điền account + ngày), `openNewAccount` (cơ sở chưa có trong CRM), `tripProposeOpen` + `MS.dest` (Đề xuất công tác tới tỉnh), `openAcc`. Khách nhóm khác ⇒ nút mở nhóm đó (`switchTeam`, mở lại bản đồ).
  Đang chạy tour khác ⇒ bản đồ tự đóng (`__wmTour` cho bài `wmap`). Kiểm thử: `NODE_PATH=$(npm root -g) node tools/wmap/wm_test.js --pic "Nguyen Ha"|Viet|Yong|Dao [--mobile] [--th] [--shots <thư mục>]`.
  **v2 (cùng bản)**: lịch = lưới lịch thật (ô ngày + thẻ việc, xanh lá = Done, rỗng = Planned). Bảng phải: **vòng KPI** (backend kpi `rhKpi`, `CFG.KPI_URL`, làm mới 60 giây; kỳ Tháng / Quý;
  sales = KPI của mình · Team leader = theo nhóm KPI, bấm vòng ⇒ từng người · HOD / Director / Admin = điểm theo nhóm; màu `tone` như file KPI) + **Doanh số ước tính** (cơ hội đang mở, USD ⇄ VND / THB,
  tỷ giá CỐ ĐỊNH `CFG.RATE` 26.700 VND · 33 THB). Cơ hội thầu / mua sắm theo khách: Surgical VN = Theo dõi thầu (`fuList` / `fuSave`, `fuFromTender`), nhóm khác = `oppList` / `oppSave`
  (backend `MMH_Opp.gs`); sản phẩm theo nhóm (`wmap/products.js` ▸ `WM_PROD`, Dental: DIA-BURS 444 mã từ mmh-library, trâm tay, JIZAI, composite, bond, tẩy trắng…) — nhập SL theo nhóm, mã chi tiết bắt buộc đơn giá.
  Bản đồ 4 lớp: Hoạt động · Độ phủ · Pipeline · Trúng thầu (Surgical VN: `winMap` Hùng Vĩ / iCare = MANI, `kqttMap` = hãng khác, 18 tháng). Hướng dẫn lần đầu 7 bước (`wm2_tut_<pic>`, chờ popup khác đóng, nút `?` mở lại).
- **v36.5 (11/11/2026) — đăng nhập email + MẬT KHẨU (người dùng yêu cầu: nhập mã xong tạo mật khẩu, app / trình duyệt nhớ; email mmh.product quá tải mã OTP)**: sửa thẳng `form()` trong khối AUTH (v29).
  Màn đầu = `<form>` email (`autocomplete=username`) + mật khẩu (`current-password`, nút con mắt) ⇒ Training Hub v3.43 `rhAuthPw` (POST form-urlencoded qua `hubPost`, KHÔNG đưa mật khẩu lên URL); `NOPW` ⇒ tự gửi mã.
  "Nhận mã qua email" ⇒ `rhAuthStart` / `rhAuthVerify` ⇒ chưa có mật khẩu (`hasPw:false`) ⇒ bước **Tạo mật khẩu** (`rhAuthPwSet`, ≥ 8 ký tự, ô ẩn username + 2 ô `new-password`; "Để sau" nhớ 7 ngày `tm_pw_later`).
  `credStore` (PasswordCredential, Chrome / Android) + tự đăng nhập im lặng ở màn đầu (`mediation:"silent"`); cờ `tm_haspw:<phần trước @>` dùng CHUNG Tender Map (cùng origin github.io, cùng phiên `mmh_tk`).
  Nút tên `#btnUser` ⇒ menu `#au-um` (tài khoản · Đặt / Đổi mật khẩu `AUTH.pwOpen` · Đăng xuất bấm 2 lần — không dùng `confirm`); đổi mật khẩu cần mật khẩu cũ trừ khi vừa đăng nhập bằng mã ≤ 25 phút (`tokAt` đọc trường `a` của phiên),
  quên ⇒ mã email (`form({forgot:true})`). Đã có phiên mà chưa có mật khẩu ⇒ dải `#au-pwn` mời tạo 1 lần (`rhAuthMe` trả `hasPw`). `AUTH.renew` (5 giây sau mở + 6 giờ / lần): phiên còn < 25 ngày ⇒ `rhAuthRenew`.
  Bỏ link "Dùng mật khẩu như trước" (hết hạn GRACE 31/10). Chữ tiếng Anh: `DICT_EN` (khối "đăng nhập email + mật khẩu"). Kiểm thử: `NODE_PATH=$(npm root -g) node tools/auth/pw_test.js [--en] [--mobile] [--shots <thư mục>]`.
- **v36.6 (12/11/2026, khối `v366-css` + `v366-js` trước Working Map)**: sự cố — sheet "Training Report FY67" của Training Master bị đổi tên ⇒ Training Hub báo "Không tìm thấy sheet", tab T&E trống (sales tưởng mất buổi đào tạo),
  backend đã sửa (Training Hub v3.45 tự nhận tên mới, mmh-backend). App: ① danh sách T&E đọc được lần cuối lưu `localStorage.mmh_te_cache_<nhóm>_<pic|all>` ⇒ lỗi thì hiện bản lưu + dải vàng `.v366-stale` (câu lỗi kỹ thuật ⇒ câu thường, `v366PlainErr`);
  lỗi ⇒ `TE.at` lùi để 30 giây sau mới tự đọc lại (trước: trang T&E gọi `teLoad()` mỗi lần vẽ lại ⇒ lỗi ⇒ vẽ lại… = hàng trăm lệnh / giây tới Training Hub). ② `teSave` bọc: nội dung form giữ ở `mmh_te_draft_<nhóm>_<pic>` tới khi lưu được
  (TE.at đổi), mở lại form cùng buổi (sid) ⇒ dải `#v366-draft` Khôi phục / Bỏ. ③ Dental VN: Thuyết trình sản phẩm KHÔNG tính KPI (C10-03/04/05 = buổi T&E ở Training Master) ⇒ nhãn "Tính KPI" ⇒ "Đủ báo cáo", dòng chỉ sang tab T&E
  (`dentalPres`, toast bỏ chữ "được tính KPI"). ④ `rhTurnover` (v32.7) gửi khoá rỗng vì `TRN_KEY` ở phạm vi riêng ⇒ thêm khoá dự phòng. Chẩn đoán dữ liệu T&E thật: mmh-backend `training?action=teDiag` (xem CLAUDE.md kho đó).
- **v36.8 (17/11/2026, khối `v368-css` + `v368-js` trước Working Map) — rà soát nhóm Thailand Dental theo phản hồi của Yong**: ① **Owen san** (`ROLES.Owen`, quản lý nhóm `thaid`: `lead:1` ⇒ `S.user.lead` / xem cả nhóm,
  `notPic:1` ⇒ không nằm trong `teamPicNames`; Working Map `SCOPE.Owen` = thaid; Training Hub RH_Users level lead). Báo cáo tuần / tháng thaid: backend To Owen + Shuhei · Cc Ha + Hoa + chính người gửi (`mailTargets` hiện theo).
  ② Nháp tự lưu form task (`tk-*` / `nt_*`: Plan, Task Result kể cả ô 1 ô / 4 ô, lý do dừng, account) ⇒ `localStorage mmh_crm_draft:<nhóm>:<PIC>:<tk:row:account|nt>`, mở lại ⇒ dải `#v368-dr` Khôi phục · Bỏ; lưu xong (form đóng) ⇒ xoá.
  ③ App TỰ chuyển Completed (`tkReqSync`: Person met + Next action, nhóm `noPhoto`) không qua ô chọn ⇒ lớp v23 đổi ngày sang hôm nay; nay `saveTask` (lớp ngoài cùng) giữ ngày đang có ⇒ v34.3 gửi finish + `finKeep` (backend Thái cũng nhận finKeep từ 17/11).
  ④ Nhóm Thái: lượt Visit / Co-visit / Event có kết quả mà chưa Completed ⇒ khi lưu hiện `#v368-cnt` "Đánh dấu Completed rồi lưu" / "Lưu như cũ" (luật KPI không đổi).
  ⑤ `probeCors` nhớ theo TỪNG URL backend (`localStorage mmh_cors2`), lần hỏng chỉ nhớ 10 phút; bỏ `mmh_cors_ok` cũ (nhớ vĩnh viễn, chung mọi nhóm ⇒ tải chứng từ Mở mới / SKU báo "No answer from the server").
  Kiểm thử: Playwright + `mmh-backend/ifu/capture` (lib.cjs `newPage({pic:'Yong'})`).
- **v36.9 (17/11/2026, sửa module WQ v30.6)**: iPhone — IndexedDB (ảnh chờ gửi) có lúc treo / bị iOS đóng ⇒ hàng chờ đứng "thử 0 lần", ảnh bị coi là "không còn trên máy" rồi bị XOÁ (Viet 17/11). Nay `idb` / `tx` có giờ chờ 6–8 giây, lỗi ⇒ mở lại kết nối
  (`idbReset`, cả khi app hiện lại); `bget2` phân biệt lỗi đọc (thử lại, 5 lần ⇒ báo đỏ) với ảnh không có (mới bỏ); `pump` chữ trước ảnh, mục chờ thử lại (`it.nx`) không chặn mục khác, lượt treo > 150 giây tự gỡ (`RUN={at,it}`), Thử lại ngay gỡ cả lượt treo.
- **v37.0 (17/11/2026, khối `v370-css` + `v370-js`, backend crm-thai-dental `TH_Orders.gs`) — Đơn hàng Dental Thái (Yong)**: khối **Order from this visit** (`#tho-box`) dưới Task Result của form task / task mới (chỉ `thaid`):
  NPP · Contact (tự lấy "Person met") · dòng Product group / Product / Qty / Unit price THB ⇒ **Save order**; lưu task khi khối còn mở có sản phẩm ⇒ tự lưu đơn (thiếu SL ⇒ chặn lưu task). Tab **Orders** (`thord`, nhóm Sales Result, chỉ thaid):
  tháng / PIC / tìm, tổng đơn · account · SL · tiền THB, theo NPP, sửa / xoá (hộp `#m2Body`, xoá bấm 2 lần) / **+ New order**. Hàng đợi trên máy `mmh_thord_q` (rid) ⇒ `ordSave` / `ordDelete`; dữ liệu `ordList` (đệm `k:thaid:orders`).
  Sales chỉ thấy đơn của mình, quản lý (`isMgrView`) cả nhóm. Ghi vào sheet CÓ SẴN SALE ORDERS (xem CLAUDE.md mmh-backend). Tour `thord` + bước `#tho-box` của `visit`.
- **v37.7 (18/11/2026, Working Map v2.2 — `wmap/wmap.js` khối `tnd*`) — Gói thầu muasamcong của khách (người dùng yêu cầu: chọn địa bàn lên kế hoạch thấy ngay gói thầu sơ bộ + vào Theo dõi thầu)**:
  tên khách trong CRM KHÔNG đổi — backend `tender-info` ▸ `MMH_WatchNames.gs` (bảng ẩn **TÊN CHUNG · ĐỐI CHIẾU**: khách CRM / cơ sở csyt ⇒ tên chủ đầu tư muasamcong, Tự khớp / Cần xác nhận / Đã xác nhận / Không khớp; workflow đối chiếu hằng đêm).
  Chi tiết khách VN (Dental · Surgical · Eyeless) + cơ sở danh mục ⇒ `wAcct {src: crm-<nhóm>|csyt, code, name, prov, alt}` (`CFG.TENDER_INFO`, JSONP, AUTH gắn `tk`) ⇒ khối `.wm-tnd`: 3 số (đang mời thầu · KQ · KH 12 tháng) + 5 gói mới nhất (link app Theo dõi gói thầu `#inv=`);
  `ask` ⇒ "Chọn đúng tên chủ đầu tư" ▸ Đúng / Không có trong danh sách (`wName op=set`, mọi người đăng nhập, ghi tên người bấm); `auto` có link "Không phải?"; `none` / `no` ⇒ không hiện gì.
  Surgical VN: nút **Theo dõi** ở gói TBMT / KH ⇒ `fu2Form(a, "", {pkg, tbmt, stage, due})` (fuSave gửi thêm `tbmt`). Link ngoài `#wm=<nhóm>:<mã KH>` mở Working Map đúng khách (`hashAcc`). Mock + kiểm thử: `tools/wmap/wm_test.js` (tender-info = `wv3R7E`).
- **v37.6 (17/11/2026) — Trợ lý quản lý (trang riêng `manager/`, người dùng yêu cầu: hỏi bằng giọng nói / gõ / bấm chọn, trả lời bằng chữ trên màn hình, MIỄN PHÍ không token)**:
  `manager/index.html` + `app.js` + `app.css` + `scope.js` + `manifest.webmanifest` (cài được như app "MMH Quản lý", dùng `sw.js` gốc). Giọng nói = Web Speech API của trình duyệt (vi-VN / en-US; iPhone không có ⇒ micro bàn phím);
  câu hỏi hiểu bằng từ khoá (`parse`: chủ đề · thời gian · nhóm · người) — 8 loại trả lời: Tổng hợp mọi nhóm · Đi địa bàn · Kế hoạch · Công tác · Đơn hàng · Mở mới · Báo cáo tuần · Ảnh < 15 phút.
  Dữ liệu chỉ ĐỌC backend CRM từng nhóm (`TEAMS` trong app.js GIỐNG `TEAMS` của index.html — đổi URL thì đổi cả 2): `visitFeed` (pic rỗng = cả nhóm) · `tfTrips` · `orderPending all=1` (VN) · `ordList` (Dental Thái) · `naList` · `rpStatus` (VN).
  Đăng nhập dùng chung phiên `mmh_tk` (chưa có ⇒ email + mật khẩu `rhAuthPw` / mã email). Phạm vi `MGR_SCOPE` (scope.js): Giám đốc · Admin = 5 nhóm; Tuyen / Hoa / HOD khác = 3 nhóm VN; Viet = Dental; Dao = Surgical Thái (chỉ quản lý Surgical, 18/11/2026); Owen = Dental Thái; người khác không vào được.
  Nhóm Thái ⇒ tiếng Anh mặc định (nút VI / EN, `mmh_mgr_lang`). CRM: khối `v376-js` = nút `#mgrBtn` (thanh trên cùng, chỉ người có phạm vi) + Thêm ▸ Trợ lý quản lý; tour `mgr`.
  Câu hỏi mới ⇒ thêm từ khoá vào `RX` / `period` + hàm trả lời trong `ANS` + nút trong `menu()`. Kiểm thử: `python3 -m http.server 8790` rồi `NODE_PATH=$(npm root -g) node tools/mgr/mgr_test.js [--en] [--shots <thư mục>]`.
- **v37.8 (19/11/2026, sửa khối `v323-js` / v32.9 Dashboard / Họp tuần `kpiData` / `wmap.js` `kAgg` / Total KPI `ta()` + `kpisop.js` v1.3 GIỐNG HỆT MMH-Report) — giới hạn 130% đúng Rule KPI**:
  nhóm **Kết quả** = mã F (doanh số NPP, sản phẩm mới) KHÔNG giới hạn; nhóm **Quá trình** = mọi mã khác, kể cả **hỗ trợ bán C5–C7**, tối đa 130% (tháng, quý, FY) — giống công thức file KPI (sheet 5, `kscZeroTargetFix_`) và tab TARGET & KPI (`capF`).
  Lỗi cũ: trang KPI & Mục tiêu / Dashboard / Họp tuần hiện % thô (vd. C6 175%) và điểm lại giới hạn cả mã F. Nay `window.kpiIsResult(code)` / `window.kpiCapP(p, code)` (v323-js); bảng KPI chia 2 phần Kết quả · Quá trình,
  ô bị giới hạn có dấu "tối đa" (rê chuột xem % thực tế). Kiểm số thật trong file KPI: mmh-backend ▸ ping `kpi?action=capDiag&key=<8 ký tự cuối ID file KPI>&full=1` (chỉ đọc).
- **v38.0 (19/11/2026, sửa module WQ v30.6 + `verPoll` toast; backend crm-thai-dental / crm-thai `fmlCopy_`)**: Yong (Dental Thái) thêm task đi địa bàn báo lỗi Google "dải ô có một hàng đã bị lọc bỏ" (sheet CUSTOMER TASK bật bộ lọc) —
  backend đã sửa; task lỗi trong hàng chờ bấm **Retry now** là lưu. Hộp "Đang chờ lưu lên Google Sheet", nút, nhãn task / ảnh, toast "Google Sheet vừa thay đổi…" ⇒ `TX(vi,en)`; nhãn / lỗi đã lưu sẵn trên máy bằng tiếng Việt
  ⇒ `wqLbl` / `wqErr` (bảng `WQ_ERR_EN`) dịch khi hiện cho nhóm Thái. Chữ mới trong hàng chờ / toast phải qua `TX`.
- **v38.1 (19/11/2026, sửa khối `v343b-js` ④, Yong + người dùng: "finish cũng đừng nhảy ngày")**: task NHIỀU NGÀY (Finish > Start của dòng gốc) chuyển Completed ⇒ ô Ngày (Start) không đổi, finish gửi đi = Finish đang có (kẹp [Start, hôm nay]);
  khung `#v343-fin` hiện "Ngày kết thúc dự kiến" (`multi()` / `keepFin()`), "Hôm nay" / "Ngày khác" chỉ đổi Finish. Task 1 ngày giữ cách cũ (Start = Finish = ngày chọn). Lịch đặt task theo Start (`calItems` d = start).
- **v38.3 (20/11/2026, khối `v383-css` + `v383-js` cuối file, Yong; backend crm-thai / crm-thai-dental 20/11) — Other tasks nhóm Thái (`isTH()`)**: ① lịch: việc Start < hạn / ngày xong hiện trên MỌI ngày trong khoảng
  (≤ 31 ngày; dài hơn ⇒ ngày Start + ngày hạn), thẻ có "dd/mm→dd/mm" (bọc `calByDay` / `calCard`), ô tổng đếm mỗi việc 1 lần nếu khoảng chạm kỳ (`calSummary`). ② bấm Xong: Cập nhật nhanh có hàng `#v383-fin`
  "Finished on" (Due date · Today · Other date; mặc định = hạn khi hạn ≤ hôm nay, không thì hôm nay) ⇒ `revised` = ngày chọn (`q16Save` riêng cho Thái); danh sách quá hạn ▸ Completed giữ ngày hạn (`calOdDone`).
  Backend: Completed mà không có `revised` ⇒ hạn đã qua thì giữ ngày; `updateStatus` / `updateProgress` nhận `revised`. ③ `hubPost` lệnh ghi Other tasks của nhóm `ownTasks()` chạy LẦN LƯỢT, máy chủ bận ⇒ tự thử lại cùng rid
  (3 / 6 / 10 / 15 / 20 giây). Nhóm VN không đổi. Ảnh + ý kiến gốc: mmh-backend `docs/feedback/2026-11-19-yong-crm-thaid/`.
- **v38.4 (20/11/2026, khối `v384-css` + `v384-js` cuối file, sửa khối `v368-js` + `kvWarm` / `boot` + `wmap.js` + `sw.js`) — phản hồi "CRM mở chậm, điện thoại rối"**:
  ① **Bỏ thông báo cập nhật tự hiện + nút "Có gì mới"** (người dùng: "rối") — `UPD.active` trả rỗng, `#updBtn` / Thêm ▸ Có gì mới ẩn; số phiên bản cuối menu bên vẫn mở lịch sử. `updates/notes.js` vẫn thêm mục (email `UPM`, lịch sử), không cần ảnh.
  ② Nháp v36.8: khung đóng chỉ bị ẨN (`#ov` / `#drw` bỏ lớp `on`, nội dung còn trong trang) ⇒ trước đây lưu task mới xong nháp KHÔNG bị xoá ⇒ lần sau "Thêm task" hiện dải vàng nội dung cũ (Viet báo).
     Nay `ctx()` chỉ nhận form đang HIỆN (`shown`), dải vàng chỉ khi nháp có chữ thật (Plan / Task Result / lý do dừng, không tính account) + hiện đoạn đầu nội dung; dọn 1 lần nháp `…:nt` cũ (`mmh_draft_fix384`).
  ③ Điện thoại (≤ 720px): thanh trên cùng chỉ còn logo · Tìm · Nhắc tôi · tên (`#wmBtn` `#mgrBtn` `#tourMob` `#rps-btn` `#mcBtn` ẩn — Thêm có Working Map, Trợ lý, Hướng dẫn, **Lịch chung**, **Thống kê**).
     Nút mới cho thanh trên cùng: trên điện thoại đưa vào Thêm, không thêm vào header. Working Map KHÔNG tự mở khi vào app trên điện thoại (trừ link `#wm=` / đổi nhóm).
     iPhone: ô ngày `-webkit-appearance:none` + căn trái (trước tràn viền phải), `text-size-adjust:100%`, chữ dài tự xuống dòng trong `#main` / hộp thoại.
  ④ Mở nhanh: `kvWarm` quá 1,8 giây (IndexedDB iPhone chậm) ⇒ `KV.late`; dữ liệu về muộn ⇒ `KV.onLate` mở app bằng bundle đã lưu, bản từ Sheet về sau cập nhật tại chỗ.
     `sw.js` (V `mmh-crm-38.4`): file có `?v=` lấy bản đã lưu (không hỏi mạng); mở trang mạng chậm > 4 giây ⇒ trang đã lưu, bản mới lưu cho lần sau.
  Đo thử (backend giả lập trễ 3–4 giây): mở lại app có dữ liệu ⇒ lịch hiện < 1 giây; chụp ảnh nén ~0,3 giây, bấm lưu khung đóng ngay, ảnh gửi ngầm — chậm còn lại là thời gian Google (Drive + Sheet) xử lý.
  ⚠️ Từ v38.4 `sw.js` trả bản ĐÃ LƯU cho mọi file có `?v=` ⇒ sửa file .js / .css riêng (tours.js, wmap.js, kpisop.js…) BẮT BUỘC tăng `?v=` trong index.html, không thì máy đã cài vẫn chạy bản cũ.
- **v38.5 (20/11/2026, viết lại khối `v382-js` + khối `v385-css`) — HỌP NHÓM Surgical VN + Dental VN (người dùng review buổi họp)**: cấu hình `CFGS` (surgical: Team Surgical, Theo dõi thầu `fu`;
  dental: Team Dental, cơ hội `oppList`, thêm phần Đơn hàng). Thanh **Xem theo** Cả nhóm / từng PIC (`MS.pic`, `localStorage.mmh_mts_pic_<nhóm>`, vai trò = title + `area` + NPP) lọc mọi phần — snapshot / email luôn cả nhóm.
  Phần: 1 Forecast (ô **Thực tế đến nay** = cột Actual tháng ≤ hiện tại của getNppDetail; mỗi NPP 1 thẻ `.v385-nc` + biểu đồ 12 tháng `spark`) · 2 **Cơ hội bán hàng** (ô: Doanh số ước tính = `fuFcList` valFy inFc theo kênh / nhóm ①②③ / loại SP —
  Dental = `oppList` usd × 26.700; Gói MANI trúng FY = `fuFcList` ① có tháng bắt đầu trong FY; Gói mới tuần họp = `fuNews` days từ đầu FY; Mở mới = `naList` Approved FY + đơn đã xác nhận sau `decAt`) + tab Kênh công lập / tư nhân
  (`#mts-td-w` rộng hết khung, PIC đầu, nhóm theo PIC, phễu `RANK`: trượt (đỏ) → trúng / dự thầu → báo giá → bước sớm → dừng), nhãn New account / New SKU (`naRows` khớp tên `sameH`; chưa có cơ hội ⇒ thêm dòng) + dòng "đã mua gì"
  + "SL dùng / tháng" (`fuFcList` Tư nhân qty ÷ dur) · 3 Đơn hàng hỗ trợ NPP (chỉ Dental, `list tab=order pic=""`) · Địa bàn · **Thuyết trình sản phẩm** (`list tab=present`, review tách "-Nhãn: nội dung") · Nội dung khác.
  Trường biên bản mới `odPrev/odNote/odPlan`, `prPrev/prNote/prPlan` (giữ `td*` cho Cơ hội bán hàng). Nháp ghi ngay khi rời ô / đổi phần / ẩn trang (`flush`). Meeting ID `MT-<thứ Hai>-TEAMSURGICAL | TEAMDENTAL` (backend mtSave sẵn, không cần sửa).
  Chưa làm: ô bắt buộc "SL dùng trung bình / tháng" khi mở mới trên Tender Map (hiện nhập qua Doanh số ước tính ▸ SL + thời gian dùng). Doanh số NPP bán ra bệnh viện (sell-out) không có trong file nào.
  Test: kịch bản Playwright với mock `onReq` (getNppDetail mảng, fuList / fuFcList / fuNews / oppList / naList / list order·present / visitFeed).
- **v38.6 (21/11/2026, sửa khối `v382-js` + khối mới `v386-css`) — HỌP NHÓM: họp chỉ ghi chú, kết quả + kế hoạch TỰ TỔNG HỢP (người dùng yêu cầu)**: mỗi phần (trừ Nội dung khác) bên trái = `#mts-sum-<k>`
  "Kết quả tuần này" · "Kế hoạch tuần tới" (`sumOf(k)`: `sumFc` / `sumTd` / `sumOd` / `sumVis` / `sumPr`, theo bộ lọc PIC) + "Kế hoạch tuần trước" (= `snap.sum[k].plan` của biên bản tuần trước); bảng chi tiết nằm trong `<details class="v386-det">`
  (nhớ `mmh_mts_det`, mặc định chỉ mở Forecast). Cơ hội bán hàng: thay đổi trong tuần = lịch sử `fuList` (`MS.fuH`, Surgical) hoặc so `snap.st` tuần trước (Dental `oppList` chỉ trả bản mới nhất) ⇒ "n bệnh viện chuyển giai đoạn …" /
  "Không có cập nhật mới trên Tender Map"; doanh số ước tính theo bước `estB()`; mở mới / đơn hàng trong tuần; mốc `due` tuần tới; cơ hội > 30 ngày chưa cập nhật. Địa bàn: lượt, khách, tỉnh, nhóm khách, sản phẩm + công tác (`TFT.state.trips`).
  Ghi chú: ô Chung `<k>Note` + từng PIC `<k>N_<pk(pic)>` (`FF()` = danh sách ô động); ô Prev / Plan cũ chỉ hiện khi có chữ. Tự lưu 4 giây sau lần gõ cuối (`autoSave` ⇒ `mtsSave(null,true)`, luôn đọc bản máy chủ rồi gộp theo ô),
  `pull()` 45 giây / lần đọc ghi chú người khác (không đè ô đang sửa). Snapshot thêm `sum` + `st`; email = Forecast (bảng) + tóm tắt + ghi chú từng phần. Nhắc chuẩn bị họp `#v386-rm`: thứ Năm từ 9h và thứ Sáu trước 13h, 1 lần / ngày
  (`mmh_mts_rm_<nhóm>_<ngày>`), PIC = việc của mình, quản lý = từng PIC; `mtsRemind(true)` để thử. Test: kịch bản Playwright mock `fuList` nhiều rev + `mtSave` / `mtGet` / `mtList` / `tfTrips`.
- **v38.7 (21/11/2026, sửa khối `v382-js`) — email biên bản họp nhóm = thư thường TIẾNG ANH, ngắn, không màu, không bảng (người dùng yêu cầu)**: "Dear Tuyen san, This is the summary of the <nhóm> team weekly meeting for the week of …"
  ⇒ mỗi phần: Results this week · Plan for next week (gạch đầu dòng) · Meeting notes ⇒ Best regards. Tóm tắt tiếng Anh dựng riêng: `FEN=true` khi chạy `sumOf` (L / `vnd` "bn / M" / `ymLb` "Nov 2026" / `stName` / `ms0` theo `enOn()`), lưu `snap.sumEn`,
  `enOne()` sửa số ít ("1 session"). Ghi chú người dùng gõ giữ nguyên ngôn ngữ. Tiêu đề `[MMH <nhóm>] Weekly team meeting minutes – 16 – 22 Nov 2026`. To Tuyen · CC Nguyen Ha như cũ.
- **v38.8 (21/11/2026, sửa khối `v382-js`)**: dòng tóm tắt Họp nhóm = `ln(head, subs, tail)` ⇒ chuỗi "**đậm**…\ný con\ný con" — `liH()` vẽ phần `**…**` in đậm + danh sách con, dùng cho màn hình (`sumHtml`) và email (`mUl`);
  `prevPlan` bỏ `**` trước khi lọc theo PIC. Bỏ dòng "Giải trình forecast mới nhất" (không đọc được); "đã có thực tế" ⇒ **Actual sales**. Email: Results this week / Plan for next week / Meeting notes in đậm, tên trong ghi chú in đậm.
- **v38.9 (21/11/2026, sửa khối `v382-js`; backend crm-dental / crm-surgical `MMH_MeetAuto.gs`) — email biên bản Họp nhóm TỰ GỬI 16:00 thứ Bảy (người dùng yêu cầu)**: máy chủ (trigger ở crm-dental, gửi cả Surgical)
  đọc biên bản tuần đã lưu ⇒ To Tuyen · CC Nguyen Ha. App: `snapSync()` (gọi ở `paintSum`, 6 giây sau lần vẽ cuối) — trang Họp nhóm TUẦN HIỆN TẠI đủ số liệu, người mở là PIC nhóm / quản lý, `snap().s.sumEn` khác bản đã lưu ⇒ `mtsSave(null,true)` im lặng
  (để email thứ Bảy có tóm tắt mới nhất). Đã bấm Gửi biên bản trong tuần ⇒ thứ Bảy bỏ qua. Chữ chân trang / thẻ nhắc / tour `meetsg` v4 nói rõ lịch gửi.
- **v39.0 (21/11/2026, sửa khối `v382-js` + khối mới `v387-css`; backend `MMH_MeetAuto.gs` v1.1) — Họp nhóm: KỲ HỌP Từ – Đến, phóng to, tỉ trọng hàng hóa, VND / USD (người dùng yêu cầu)**:
  kỳ = `MT.week` (Từ) – `MS.to` (Đến); `periods()` = biên bản nhóm đã lưu (Đến đọc từ cột Tuần "dd/MM/yyyy – dd/MM/yyyy" `pLbF`, biên bản cũ = thứ Hai + 6), `pBar()` (select kỳ đã lưu + "Kỳ mới" + 2 ô ngày):
  kỳ mới chỉ chọn Từ ≥ ngày sau kỳ đã lưu cuối (`minA`), kỳ đã lưu khoá Từ, chỉ kỳ cuối đổi Đến (`mtsPB` ⇒ lưu im lặng). Mặc định (`pDefault`): kỳ cuối nếu hôm nay ≤ Đến + 2, không thì kỳ mới. Kết quả theo kỳ (`wkR`, tdData / odData / visData / prData / kpiVisits),
  Kế hoạch = tuần tới `nxA()`–`nxB()` (thứ Hai sau tuần chứa Đến). Lưu thêm `data._from/_to`, snapshot `to`; `snapSync` chỉ kỳ hiện hành (`pCur`). Kỳ trước = `prvP()`. Phóng to `mtsZoom` (A− / A+, phím − / + toàn màn hình, `--mtsz` cho con của `#mtsRoot`, `mmh_mts_zoom`).
  Tiền `cur()` VND / USD (`mmh_mts_cur`, `RATE` 26.000; `mny` / `cnum` / `cunit`; Dental usd × 26.000) + `mixData()` / `mixHtml()` tỉ trọng theo loại SP + từng mã (SKU, SL) — dòng "Tỉ trọng hàng hóa" trong tóm tắt + khối `.v387-mix` ở Ô số liệu.
  Email: "covering <Từ – Đến>", Results (kỳ), Plan for next week (tuần). Backend `mtaPick_`: kỳ CHƯA gửi đã kết thúc (Đến ≤ hôm nay, ≤ 14 ngày) mới nhất; kỳ đang chạy / đã gửi ⇒ bỏ qua.
- **v39.1 (22/11/2026, `selfmail/selfmail.js` + khối `v391-js`; backend `MMH_MailDomain.gs` 22/11 ở MỌI backend) — báo cáo tuần / tháng gửi từ GMAIL CỦA CHÍNH NGƯỜI GỬI (người dùng: "ai tự gửi của người đó",
  hết lỗi hạn mức email của mmh.product)**: bấm Gửi (`sendReport` lớp ngoài cùng) ⇒ `SELFMAIL.warm()` mở cửa sổ Google NGAY trong lúc bấm (Google Identity Services, quyền `gmail.send` + `userinfo.email`; lần đầu hỏi quyền, token 1 giờ ở `sessionStorage.mmh_gm_tok`)
  ⇒ `postBody` weeklyReport / `apiPost` monthlyReport kèm `selfMail=1` (chỉ khi `probeCors()` đọc được phản hồi) ⇒ máy chủ dựng email + PDF như cũ nhưng KHÔNG gửi, trả `mails` + `ack` ⇒ app gửi bằng Gmail API (upload `message/rfc822`, Reply-To = <tên>@mani.inc)
  ⇒ `selfAck` (ghi `rpMark_` / `rplAdd_`). Chỉ nhận tài khoản Google @manimedicalhanoi.com / @mani.inc trùng phần trước @ với phiên đăng nhập. Không có Client ID (`SELFMAIL_CFG.clientId`) / chưa cho phép / sai tài khoản / Gmail lỗi / chế độ TEST, hộp cát
  ⇒ hệ thống gửi như cũ (`sys()` bỏ dấu "vừa gửi" của lớp W28 để không hỏi lại); đã gửi được một phần ⇒ không gửi lại. Module dùng chung được cho app khác (Report Hub…). Test: Playwright + mock GSI / userinfo / gmail (route).
  Client ID = OAuth Client ID loại Web trên Google Cloud (Internal, Gmail API bật, origin `https://manimedicalhanoi.github.io`) — công khai được.
- **v39.2 (23/11/2026, khối `v392-css` + `v392-js` cuối file + sửa module WQ v30.6; backend 5 CRM `MMH_KpiQuick.gs` + crm-thai `TH_Speed.gs`) — tốc độ lưu MỌI nhóm + phản hồi Yong**:
  ① Nguyên nhân chậm chung: từ v30.6 task / ảnh lưu qua hàng chờ WQ KHÔNG đi qua lớp v28 ⇒ thiếu `push=0` ⇒ máy chủ đẩy KPI sang file KPI tổng trong MỖI lần lưu (và giữ ScriptLock ⇒ "busy").
  Nay lớp ngoài cùng của `apiPost` gắn `push=0` cho mọi lệnh `W28`; `kpiPushSoon` chờ WQ rỗng rồi mới gọi `kpiPush` (1 lượt). Backend: `k68PushQuick_` dùng cờ `k68QLock_` (không chặn lệnh lưu).
  Lệnh ghi mới đi thẳng tới backend CRM (không qua `apiPost`) phải tự gửi `push=0`. ② WQ: thay đổi của task mới chưa lưu ⇒ "waits for the new task above" (không báo lỗi riêng, task gốc lưu xong tự gửi),
  nút **Retry all**, mở app ⇒ mục đã lỗi thử lại 1 lần (cùng rid). ③ Thái (`isTH`): ô **Follow up until** (`#v392-fu-tk` / `#v392-fu-nt` ⇒ `data.finish`; đang chuyển Completed ⇒ thay `S._v343fin`, kẹp ≤ hôm nay),
  lịch: task khách hàng Finish > Start hiện mọi ngày (≤ 31) + "Follow-up dd/mm→dd/mm". ④ Dental Thái: khung đơn v37.0 có hàng **This order is** Regular · New account · New SKU (`.v392-na`, gợi ý theo `thoOrders()`),
  lựa chọn nhớ ở `localStorage.mmh_v392_na` (account|ngày) ⇒ `ordSave` xong ⇒ `naSave` case nháp (orderNo, SKU × SL, NPP); form NA có **Fill from an order** (`V392pick`, `S.na.wz.srcOrder` ⇒ orderNo).
- **v39.5 (04/12/2026, sửa khối `v382-js` + `v395-css`; backend tender-info `MMH_WatchMeet.gs` ▸ `wMeet`) — HỌP NHÓM theo kỳ tự chọn (người dùng: không còn là họp tuần)**: Từ – Đến bất kỳ, kỳ được chồng lấn (`minA` = ""),
  nút nhanh `mtsPre` (Từ kỳ họp trước · 7 / 14 ngày qua · Tháng này · Từ đầu FY), kỳ mặc định = kỳ đang họp hoặc từ sau kỳ trước tới hôm nay (`pNew`), Kế hoạch = 7 ngày sau ngày kết thúc (`nxA` / `nxB`); menu "Họp nhóm" (nhóm Thái vẫn "Họp tuần").
  Phần THẦU (`sumTd`, ô số liệu) tách 4 nhóm: ① khả thi (Surgical: Follow up by Account ① — hợp đồng đang chạy + trúng mới FY, số gói Sales đã cập nhật; Dental: gói MANI / NPP trúng còn hiệu lực từ wMeet)
  · ② chờ kết quả (gói NPP dự Pending, doanh số nếu trúng) · ③ kỳ vọng Sales nhập Tender Map / Working Map (số bệnh viện, cơ hội, doanh số; gói kế tiếp tự tính tách riêng) · ④ thầu FY trúng / trượt / tỉ lệ + số lượng MANI so hãng khác;
  rồi gói mở thầu trong kỳ (số nhà thầu, NPP giá thấp nhất mấy phần), có kết quả trong kỳ, mời thầu mới có hàng MANI (`mkLoad` / `mkData`, `MS.mk`). Phần ĐI ĐỊA BÀN (`sumVis`): gặp bao nhiêu khách / lượt, bệnh viện công / tư (`accKind`: loại Clinic / tên tư nhân / cơ hội kênh tư), NPP,
  sản phẩm tập trung, theo PIC, buổi giới thiệu sản phẩm, đề xuất mở mới / SKU trong kỳ (`naIn`) — không nêu feedback.
- **v39.7 (04/12/2026, `mrpt/mrpt.js` + `mrpt/mani-logo.png`, API `window.MTSAPI` trong khối `v382-js`) — Báo cáo tháng PowerPoint (Surgical VN, tiếng Anh)**: nút **PowerPoint** `#mrp-btn` cạnh nút Word ở Gửi báo cáo ▸ Báo cáo tháng / Kế hoạch tháng,
  chỉ Team leader / quản lý (`isMgrView()`) nhóm `surgical`. `MRP.open()` ⇒ chọn tháng ⇒ tự đọc (dùng lại module Họp nhóm qua `MTSAPI.load/ready`: Turnover getNppDetail + Explanations, Tender Map fuFcList/fuList, visitFeed, present, naList;
  thêm tender-info `wMeet` FY, `winMap` Hùng Vĩ / iCare, KPI `k8Ensure`) ⇒ chữ tóm tắt tiếng Anh sửa được (Results · To improve · Plan, nháp lưu máy) ⇒ pptxgenjs (cdnjs, dự phòng jsdelivr) dựng 6 slide THEO ĐÚNG STYLE deck "MMH Monthly Meeting"
  (Summary · Forecast · Tenders + thị phần MANI có % · Tender list · Field work & events · KPI; tiêu đề 26pt navy, thanh TURNOVER / BACK OFFICE / MARKETING / SALES, logo MANI). Luật thầu: kết quả muasamcong ưu tiên hơn file NPP; gói chỉ có trên muasamcong đánh dấu *.
  Tỷ giá 26.000. Sửa `mrpt.js` ⇒ tăng `?v=` trong index.html (sw.js trả bản đã lưu). Nhóm khác: chưa làm.
- **v40.0 (11/12/2026, khối `v400-css` + `v400-js`)**: nút **Tài sản** `#aoBtn` (Sales Dental / Surgical / Eyeless VN; điện thoại: Thêm ▸ Mang tài sản ra ngoài) — cùng Report Hub v21.6, backend management `aoMeta` / `aoPropose` / `aoDecide` / `aoCancel`. Tour `taisan`.
- **v40.1 (11/12/2026, khối `v401-css` + `v401-js`, Training Hub v3.74 `RH_CrmAssign.gs`)**: **Giao việc** `#asgBtn` — quản lý giao / nhắc việc cho Sales mọi nhóm (sheet CRM_Assign, email + chuông Nhắc tôi, nhắc sáng; nhóm Thái tiếng Anh). Link `#asg` / `#asg=<id>`. Tour `giaoviec`.
  ≤ 1680px nút Giao việc / Tài sản / Chưa cập nhật chỉ còn biểu tượng; ≤ 720px ẩn (điện thoại vào Thêm).
- **v40.2 (11/12/2026, khối `v402-css` + `v402-js`, `window.V402`) — việc CRM chưa cập nhật + Tổng hợp đi địa bàn ở trang KPI**:
  ① `V402.compute()` = lượt tab 6 (Báo cáo tuần: đi địa bàn, gọi, nhắn…) hạn = Finish (trống ⇒ Start) < hôm nay, chưa Completed / Cancel / Stop, bỏ account TBD, chỉ hạn từ đầu FY
  + sub-task Công việc khác quá hạn (`S.other`) — CÙNG LUẬT máy chủ `mmh-backend ▸ MMH_CrmMiss.gs` (sửa 1 nơi xem nơi kia). Sales: việc của mình; quản lý (`isMgrView`): cả nhóm đang tải.
  Nút đỏ `#odBtn` "Chưa cập nhật n" (chỉ khi n > 0; điện thoại: Thêm ▸ Việc chưa cập nhật) ⇒ danh sách (Cập nhật = `openTask(row)` / `calQuick`; Hoàn thành cho Công việc khác = `calOdDone`), nhắc `#v402-ban` 1 lần / ngày
  (`mmh_od402_<nhóm>_<pic>_<ngày>`), link `#quahan` / `#quahan=crm-<nhóm>` (email 7:00). Nhóm VN: việc này vào email cảnh báo 7:00 (Training Hub `RH_TaskKick.gs`, nguồn `tkfData` của 3 backend CRM)
  và từ **15/12/2026** trừ 1 điểm KBI / việc / tháng (kpi `KpiDeadlineKbi.gs` v1.1, `KDK.CRM_FROM`, Script Property `KDK_CRM_FROM`). Nhóm Thái: chỉ nhắc trên app.
  ② Khối `#v402-vb` cuối trang KPI & Mục tiêu (Dental · Surgical VN): bản tổng hợp đi địa bàn tuần / tháng / quý (`vbList` của backend nhóm ▸ `MMH_VisitBot.gs` v1.1, sheet "Nhật ký tổng hợp đi địa bàn" trong Drive
  "MMH CRM · Tổng hợp đi địa bàn"). Sales xem bản của mình (máy chủ bỏ mục "Việc quản lý nên làm"); người nhận email / HOD / Giám đốc / Admin xem cả nhóm. Link `#vb`.
  Bot gửi 16:00 thứ Bảy: mmh-backend `tools/visit/bot.py` + workflow `visit-bot.yml` (Claude viết nhận định từng PIC, mỗi nhóm 1 email / kỳ từ mmh.notify; `tools/visit/config.json` "live" false ⇒ chỉ gửi bản xem trước cho Giang).
  Tour `chuacapnhat` + `tonghop`. Kiểm thử: `NODE_PATH=$(npm root -g) node tools/t402.js [--mobile] [--pic Phuong] [--shots <thư mục>]`.
- **v40.4 (14/12/2026, người dùng: "bỏ lằng nhằng set mật khẩu, mỗi máy chỉ nhập code 6 số 1 lần, sau tự nhớ")**: màn đăng nhập (khối AUTH ▸ `form()`) chỉ còn email ⇒ **Gửi mã đăng nhập** ⇒ mã 6 số; bỏ ô mật khẩu, tự đăng nhập bằng mật khẩu đã lưu,
  bước "Tạo mật khẩu", dải mời `#au-pwn` (`pwNudge` trả về ngay), mục đổi mật khẩu ở menu tên. Máy chủ Training Hub cấp phiên **365 ngày** (`RH_AUTH.TOKEN_DAYS`), `AUTH.renew` vẫn tự gia hạn. Kiểm thử: `tools/auth/pw_test.js [--en]` (luồng mã 6 số).
- **v40.5 (14/12/2026)**: Trợ lý quản lý (`manager/app.js` v1.1) đăng nhập như CRM v40.4 — email công ty ⇒ **Gửi mã đăng nhập** (`rhAuthStart`) ⇒ mã 6 số (`rhAuthVerify`, đủ 6 số tự gửi; Gửi lại mã đếm ngược · Đổi email), bỏ mật khẩu (không gọi `rhAuthPw`).
  Phiên `mmh_tk` dùng chung CRM (365 ngày). `app.js?v=1.1` / `app.css?v=1.1`. Kiểm thử: `tools/mgr/mgr_test.js` (bước 5 = luồng mã 6 số).
- **v40.7 (18/12/2026, khối `v407-css` + `v407-js` cuối file) — Họp nhóm có BẢN CHUẨN BỊ HỌP do bot viết sáng thứ Sáu (Surgical · Dental VN, người dùng yêu cầu)**: mmh-backend ▸ `tools/visit/bot.py` kỳ "họp" (07:17 thứ Sáu)
  ghi nhật ký `vbSave` Loại kỳ `họp`: kết quả đi địa bàn thứ Bảy tuần trước → thứ Sáu + kế hoạch 8 ngày tới đã nhập trên CRM + việc cần chốt khi họp. Phần "Tình hình & kế hoạch đi địa bàn" hiện khối `#v407-bot` dưới `#mts-sum-vis`
  (bản có ngày kết thúc trong kỳ họp đang mở, không có ⇒ bản gần nhất ≤ 7 ngày trước kỳ; theo `MTS.pic`; thu gọn nhớ `mmh_v407_open`). Dùng lại `V402.vbLoad` / `V402.card` (vbList — quyền xem như trang KPI). Link `#hop` mở Họp nhóm. Tour `meetsg` v8.
- **v40.8 (23/12/2026, khối `v408-css` + `v408-js` đặt NGAY TRƯỚC khối v39.1 SELFMAIL — cửa sổ Google vẫn mở đúng lúc bấm) — báo cáo tuần cần MỖI NGÀY LÀM VIỆC có task (người dùng yêu cầu, Dental + Surgical VN)**:
  bấm gửi báo cáo tuần (option `team` / `pic`) ⇒ chờ hàng đợi WQ / OQ lưu xong (≤ 25 giây) ⇒ máy chủ `dayGaps {pic, from, to, week:1}` (mmh-backend ▸ `MMH_DayGap.gs`: lịch làm việc MMH, tuần này + tuần sau; task = lượt Báo cáo tuần trừ TBD / huỷ,
  Công việc khác, thuyết trình, công tác) ⇒ còn ngày trống ⇒ KHÔNG gửi, hộp `#v408-dg` "Vui lòng nhập kế hoạch công việc cho các ngày: …" + nút **Thêm task** từng ngày (`calAdd(iso)`) + **Kiểm tra lại**. Máy chủ cũng tự chặn (`DAY_GAPS`) khi app cũ gửi.
  Lỗi mạng / máy chủ cũ ⇒ gửi như cũ. Nhóm khác (máy chủ trả `on:false`) không đổi. Cùng đợt: email **Báo cáo hoạt động ngày** sáng hôm sau (mmh-backend `tools/visit/daily.py`: Surgical To Giang · Dental To Tuyen).
  Kiểm thử: `NODE_PATH=$(npm root -g) node tools/t408.js [--mobile] [--team surgical] [--shots <thư mục>]`.
- **v40.9 (25/12/2026)**: thêm nhân sự Surgical VN mới **Thắng** (tên PIC `Thang`): `ROLES` (email để trống), `CFGS.surgical.order`, `TRIP_CO_FB`, `manager/app.js` v1.2 (`ROSTER` + `saysThang`: "Thang" bỏ dấu trùng chữ "tháng" ⇒ chỉ nhận là tên khi có dấu "Thắng" hoặc không đứng cạnh chữ chỉ thời gian).
  Chưa gán địa bàn (`PIC_AREA`, `area` của CFGS, `terrOf`) và NPP — chờ người dùng chốt. Danh sách chỗ cần sửa khi thêm người: CLAUDE.md của mmh-backend, mục 25/12/2026.
- **v41.0 (25/12/2026) — Thắng chung địa bàn + KPI với Viet Ha (người dùng chốt, sẽ chia lại sau)**: `PIC_SHARE = {Thang:"Viet Ha"}` + `picOwns(cp, pic)` (cạnh `myCust`) ⇒ Thắng thấy / chọn khách, NPP của Viet Ha (danh sách Địa bàn, chọn account, Turnover theo NPP, Working Map `accEq`);
  `PIC_EXTRA.Thang` = nhãn "Chung địa bàn với Viet Ha". PIC trên CUSTOMER CODE không đổi, task / case / buổi giới thiệu ghi tên người làm. Lọc khách theo PIC ở chỗ mới ⇒ dùng `picOwns`, không so `c.pic===`.
  KPI: khối Thắng ở tab KPI file CRM Surgical (mã đuôi T, xem CLAUDE.md mmh-backend 25/12/2026). Chia lại địa bàn ⇒ danh sách chỗ sửa cũng ở đó.
- **v41.1 (25/12/2026, khối `v411-css` + `v411-js`, `window.V411`; backend `MMH_Leave.gs` + `MMH_DayGap.gs` v1.2) — NGHỈ PHÉP (người dùng yêu cầu; Dental · Surgical · Eyeless VN, nhóm Thái chưa có)**:
  nút **Nghỉ phép** ở đầu lịch, hộp Thêm việc / Ghi nhanh, điện thoại cuối lịch + Thêm, và từng ngày trong hộp "Kế hoạch công việc chưa đủ ngày" (v40.8: lưu xong tự kiểm lại `recheck`, đủ ngày ⇒ hỏi gửi). Form Từ – Đến – Ghi chú (ghi chú có trong email báo cáo tuần); quản lý chọn người.
  Lịch: kind `n`, 1 thẻ / ngày làm việc (`done:true` chỉ để không đếm vào việc hôm nay, thống kê tách ô riêng). Trang Gửi báo cáo có mục Nghỉ phép (`V411.rp` / `inR`). Nghỉ hết các ngày làm việc tuần sau ⇒ `tbdGate` không hỏi TBD.
  Ghi ngầm: hàng đợi `mmh_crm_lvq_<nhóm>_<pic>` (cùng rid, tự gửi lại), bản đọc `mmh_crm_lv_…` 5 phút / lần. Không phải task ⇒ không quá hạn / KBI. Chưa hiện trên lịch của Working Map. Tour `nghiphep`. Kiểm thử: `NODE_PATH=$(npm root -g) node tools/t411.js [--mobile] [--team surgical|eyeless] [--shots <thư mục>]`.
- **v41.2 (26/12/2026, sửa khối `v408-js`; backend `MMH_ReportReady.gs` + `MMH_PlanGap.gs` + `MMH_DayGap.gs` v1.3, Giám đốc yêu cầu)**: gửi báo cáo tuần — MỌI nhóm (thêm Eyeless, 2 nhóm Thái tiếng Anh): `dayGaps` trả thêm `upd` (việc tuần này chưa cập nhật kết quả / tiến độ / trạng thái) ⇒ hộp `#v408-dg` liệt kê, nút Cập nhật mở đúng việc
  (`openTask(row)` / `calQuick`), đóng khung sửa ⇒ quay lại danh sách; ngày tuần sau trống như v40.8. Eyeless + Thái chỉ xét ngày trống của tuần sau. Thử: `t408.js [--team eyeless|thai|thaid]`.
- **v41.3 (26/12/2026, khối `v408-js` ▸ `stamp()`; backend `MMH_ReportReady.gs` v1.1)**: Công việc khác kéo dài từ tuần trước (`why:"old"`) ⇒ Cập nhật nhanh thêm sẵn dòng `[Cập nhật dd/mm] ` (Thái `[Update dd/mm] `) dưới kết quả cũ, chưa gõ kết quả thì không lưu. Lượt đi địa bàn theo dõi nhiều tuần cũng cần cập nhật trong tuần.
- **v41.4 (26/12/2026, sửa thẳng `rpFit` / `otherInRange` / `rpPreviewRows` / `rpOtherPayload`; backend 2 CRM Thái)**: báo cáo tuần lọc Công việc khác theo hạn CŨ (Planned) trước hạn đã dời (Revised) ⇒ việc dời hạn biến mất khỏi email dù hệ thống đã tính là có kế hoạch
  ⇒ nay luôn `revised||planned`. Kỳ báo cáo tuần luôn thứ Hai → Chủ nhật (`rpWeekSet`, ô Đến ngày chỉ đọc). **Chỗ mới cần hạn của một việc: `revised` trước, `planned` sau.** Thử: `t408.js`.
- **v41.5 (27/12/2026, khối `v408-js` + `mailTargets`; backend 5 CRM `dgBlock_` / `rptGate_`)**: Tải PDF báo cáo tuần cũng qua bước kiểm "đủ kết quả + kế hoạch" như gửi chính thức (báo cáo tháng không chặn; Gửi thử: xem v41.6). Người gửi luôn nhận 1 bản email ở @mani.inc (máy chủ thêm vào CC, không trùng). Thử: `t408.js`.
- **v41.6 (27/12/2026, khối `v408-js`; backend 8 nơi)**: Gửi thử cho tôi (báo cáo tuần) cũng cần đủ kết quả + kế hoạch (`whoOf`: nhóm VN xét chính người bấm); chỉ chế độ thử của Admin (`__CRM_TEST` / `testTo`) không kiểm.
- **v41.7 (28/12/2026) — tăng tốc + hết phiên không mất dữ liệu (người dùng duyệt)**: ① app hỏi `version` kèm `nt=1`; máy chủ trả `due:1` (tối đa 1 máy / phút) ⇒ `crmTick()` gọi ngầm `acTick` (mmh-backend `MMH_Fast.gs`: dò Sheet sửa tay từng ô, cất sẵn dữ liệu).
  ② Máy chủ CRM trả `{ok:false, code:"AUTH", crm:1}` ⇒ `crmNeedLogin(d)`: coi như lỗi TẠM (giống mất mạng) ở mọi hàng chờ — WQ (task, ảnh), OB (đơn hàng), OQ (công việc khác), đơn Dental Thái, nghỉ phép ⇒ giữ nguyên trên máy, không đánh dấu hỏng; `AUTH.need()` mở khung nhập email
  (1 lần / 2 phút, ghi số mục đang giữ `AUTH.waiting()`), đăng nhập xong `AUTH.resume()` gửi tiếp cùng `rid`. **Máy chủ hiện CHỈ ĐẾM lệnh thiếu phiên (`MMH_Access.gs`), chưa chặn; chặn = phải hỏi người dùng trước.**
  Đường gọi mới tới máy chủ CRM: dùng `jsonp` / `postBody` / `hubJsonp`, tự viết fetch riêng thì gọi `crmNeedLogin(j)` trước khi đọc `j.ok`. Kiểm thử: `NODE_PATH=$(npm root -g) node tools/t417.js [--mobile] [--team surgical]`.
- **v41.8 (28/12/2026) — chia địa bàn Surgical miền Bắc Viet Ha / Thang, hiệu lực 04/01/2027 (người dùng chốt)**: luật ở `wmap/terr.js` (GIỐNG HỆT mmh-backend `MMH_Terr.gs`; sửa ở đó rồi chép sang, tăng `?v=`). Khách hàng: tới 03/01/2027 vẫn chung (`PIC_SHARE`); từ 04/01/2027 theo cột PIC của CUSTOMER CODE
  (máy chủ tự đổi sáng hôm đó, chưa đổi xong thì tạm chung — `custShared()`). Lọc khách theo PIC ⇒ `picOwns`; nhà phân phối (Hùng Vĩ, MHI vẫn chung) ⇒ `nppOwns`. `terrOf(tỉnh, tên bệnh viện)`: Hà Nội cần tên bệnh viện. Khang chọn được khách Đà Nẵng cho Manipler (An Tâm). Lịch sử, đơn hàng, thuyết trình không đổi người.
  Kiểm thử: `NODE_PATH=$(npm root -g) node tools/t418.js`.
- **v41.9 (28/12/2026)**: 27 khách Surgical miền Bắc đổi tên theo file người dùng (mmh-backend `MMH_NameFix.gs`, đổi thẳng trên Sheet nên app tự có tên mới). `wmap.js` tìm vị trí bệnh viện theo tên chuẩn, tên trên CRM và tên cũ (cột `alt` của `fuVisits`).
- **v42.0 (28/12/2026) — TRANG SALES: màn hình chính mới cho Dental + Surgical VN (`hom/`, người dùng duyệt bản mẫu dữ liệu thật rồi yêu cầu đưa vào app)**: `hom/hom.js` (giao diện, lớp phủ `#hx` Shadow DOM, z-index 690 nên mọi form cũ nằm trên) + `hom/hom-data.js` (`window.HXD`, chỉ đọc) + `hom/hom.css` + `hom/scene.min.js` (cảnh 3D, dựng từ `tools/hom/`).
  5 trang: Hôm nay (Ngày / Tuần) · Ưu tiên (Kênh thầu, theo địa bàn từng Sales) · Khách hàng · KPI (từng tháng, Cả năm) · Thêm (mọi màn hình cũ).
  **Chỉ là MÀN HÌNH, không có form nhập liệu riêng**: chụp ảnh, hoàn thành, lên lịch, đổi ngày, đơn hàng, khách mới đều gọi hàm / form đang dùng ⇒ quy tắc ảnh, ô bắt buộc, hàng đợi WQ không đổi. Sửa luật nhập liệu thì sửa ở form cũ, KHÔNG viết lại trong `hom/`.
  Số liệu không tự đặt luật tính: lượt gặp = `kpiVisitOk`, KPI = `S.kpi` sau `k8ApplyLive`, đơn = `ordGK` + `v316OrdAppr`, khách của ai = `picOwns`, thầu = tender-info `wMkFac` + `terrWho_`. Màn hình cũ đổi luật thì hàm chung đổi theo.
  Ai tự mở: Sales + trưởng nhóm Dental / Surgical VN (`HX.wants()`). Quản lý vẫn vào Working Map, có nút **Trang Sales** (`#hxBtn`, điện thoại `#hxb`), mở 1 lần thì nhớ. Nút **Giao diện cũ** ⇒ `localStorage.mmh_hx='0'`. Eyeless, 2 nhóm Thái không đổi.
  API: `HX.open/close/state/act/el/kpi`. Bài hướng dẫn `sales`; bài khác chạy thì Trang Sales tự đóng, xong tự mở lại (accessor `window.__tourOn` trong hom.js). Bài thử màn hình CŨ phải đặt `window.__HX_OFF=true` trong `addInitScript`.
  Nội dung chữ: không gợi ý, không giờ (chỉ ngày), tin thầu có mới hiện, dùng chữ "Ưu tiên" (người dùng chốt).
  Cùng bản, sửa 2 lỗi cũ trong `index.html`: ① lượt gặp MỚI bị ghi ngày kết thúc của task vừa xem (khối v34.3 `cfg()` đọc form đã đóng, khung chỉ bị ẩn) ⇒ bị coi là quá hạn, có thể trừ KBI oan; nay chỉ đọc form đang hiện + `apiPost` không cho `finish` sớm hơn `start`;
  ② `noMap()` (v33.6) dựng lại bảng số đơn ở từng dòng làm chậm trang Đơn hàng. `wmap.js` thêm `WM.oppForm(a,id)`.
  Kiểm thử: `NODE_PATH=$(npm root -g) node tools/t420.js [--mobile] [--w 360]` (dữ liệu bịa, tự chạy máy chủ http) · `tools/tour_check.js` chạy hết mọi bài > 85 giây ⇒ truyền từng nhóm id, chạy song song.
- **v42.1 (28/12/2026)**: Management của Report Hub đã gộp vào Back Office ⇒ Mang tài sản ra ngoài (`URL_MG`, lệnh `ao*`) gọi backend backoffice; `rpstat.js` v1.4 + `testflow.js` v1.1 bỏ nguồn Management. Không đổi giao diện nên không có mục thông báo.
- **v42.2 (28/12/2026, khối `v422-css` + `v422-js`, `window.BOX`, Giám đốc yêu cầu) — việc BACK OFFICE giao cho Sales hiện trong CRM (Dental · Surgical · Eyeless VN; nhóm Thái và chế độ TEST không có)**: đọc backend backoffice ▸ `crossTasks {home:"marketing", since}`
  (cùng nguồn Report Hub v25.0) ⇒ ghép vào `S.other.keys` (`k._bo = 1`, số có chữ B: `B168.2`) ⇒ Công việc khác, Lịch, Trang Sales, Chưa cập nhật (v40.2), báo cáo tuần có đủ. Sales chỉ thấy việc của mình; quản lý thấy cả nhóm. KHÔNG chép sang ALL TASK.
  Ghi: qua hàng đợi `OQ` ⇒ `BOX.send` về file Back Office (số thật + `expect` tên việc). `clean()` chỉ cho gửi trạng thái · tiến độ · kết quả · ngày bắt đầu · hạn SỚM hơn; hạn muộn hơn ⇒ hộp Xin gia hạn (`tkfDlReq`). Không thêm / xoá / đổi tên / sửa Key task (`BOX.lock`).
  Chỗ mới duyệt `S.other.keys` để thêm / xoá / chọn Key task ⇒ bỏ qua `k._bo`. Đệm `localStorage.mmh_crm_bo1`, đọc lại ≥ 60 giây. Thử: `NODE_PATH=$(npm root -g) node tools/t422.js [--mobile] [--shots <thư mục>]`.
- **v42.3 (29/12/2026, khối `v414-css` + `v414-js`; `hopdk/hopdk.js` + `giaoviec/giaoviec.js` GIỐNG HỆT MMH-Report — sửa 1 nơi chép sang nơi kia, tăng `?v=`) — họp định kỳ + Việc cần follow (Giám đốc yêu cầu, xem CLAUDE.md MMH-Report v24.7)**:
  Key task họp ảo (`__hdk`) ghép vào `S.other.keys` lúc vẽ (Dental: DENTAL + MMH · Surgical: SURG + MMH · Eyeless: MKT + MMH; nhóm Thái không có họp định kỳ). Nút `#asgBtn` = **Việc cần follow** cho MỌI người, mọi nhóm (Thái tiếng Anh "Follow list") — khối v40.1 đã gỡ, `window.V401` chỉ còn tên gọi cũ.
  Trang **Họp nhóm** (Surgical / Dental): bỏ ô ghi chú từng phần, thay bằng khung `#v414-mt` (1 meeting note cho cả buổi + giao việc, mở hộp HOPDK; tổng hợp 5 phần chỉ để tham khảo, xem được ngay trong hộp ghi note qua `mtsRef`). Ghi chú cũ của các kỳ trước vẫn xem được. Email biên bản lấy meeting note (`snap.other`).
  Thử: `NODE_PATH=$(npm root -g) node tools/t423.js [--mobile] [--shots <thư mục>]`. Tour `hopdk`, `giaoviec`, `meetsg` v9.
- **v42.4 (29/12/2026) — Trang Sales ▸ Ưu tiên: HÃNG ĐANG TRÚNG theo từng loại hàng (người dùng yêu cầu: logo thì tốt nhất, không có thì tên ngắn)**: thẻ bệnh viện có mỗi loại hàng 1 dòng: ảnh sản phẩm + logo hãng (`bls` / `lgs` / `lgo` trong hom.js), tối đa 2 hãng + "+n", 3 loại hàng + "và n loại khác"; MANI 0% thì không còn dòng "MANI đã trúng 0%".
  Chạm vào ⇒ hồ sơ khách ▸ Thầu, có tỉ lệ % từng hãng theo số lượng. Nguồn: tender-info `wMkFac` cột `brA` (mọi hợp đồng còn hiệu lực); không còn hợp đồng nào thì lấy `brands` (gói gần nhất) và ghi "đã hết". Chưa rõ hãng thì không đoán.
  Bảng hãng `BRD` trong hom-data.js: [mã logo, tên ngắn, từ nhận diện]. Thêm hãng: thêm dòng vào `BRD`; có logo thì đặt `hom/br/<mã>.webp` (cao 66 px, rộng tối đa 256 px, lấy từ website chính hãng, xem bằng mắt đúng hãng), tăng `HV` + `?v=`. Hãng trùng tên viết tắt dễ nhầm (vd. CPT ở cpt.com.vn là công ty khác; CPT Sutures là cpt-sutures.com).
  **Cùng bản, nút Thêm và nút Báo cáo (người dùng yêu cầu)**: nút "+" (`H.add`) chia 3 nhóm Đi địa bàn · Khách hàng · Việc khác, thêm Người liên hệ (`cbc` ⇒ `formCBC`), Đào tạo khách (`te` ⇒ `teForm`, chỉ khi `v316TeOn()`), Gửi báo cáo. Mục nào cũng gọi form cũ.
  Nút **Báo cáo** (`.rpb`) nằm cạnh Ngày / Tuần ở mọi cách xem lịch ⇒ `rpt(thứ Hai)`: trang Gửi báo cáo, đúng tuần đang xem (tuần chưa tới thì lấy tuần này), đúng PIC đang chọn; mục "chưa gửi báo cáo tuần trước" ở Cần xử lý mở tuần trước. Cần xử lý đổi biểu tượng sang chuông.
  Lưu khách mới / người liên hệ xong ⇒ `goC()` mở hồ sơ khách đó ngay trên Trang Sales (`window.openCust` được bọc, chỉ khi ngăn kéo cũ không mở). Đang xem hồ sơ khách ngoài ngày thì `rebuild()` không đổi sang khách khác nữa.
  Bản đồ máy tính: `.lys` nằm hàng dưới nút Báo cáo; thêm nút trên bản đồ thì chụp lại ở 1440, 1280, 1024, 390, 360 px. Kiểm thử thêm: `node tools/t420.js --case them [--team dental|surgical] [--mobile] [--w 360]`.
  **Cùng bản, lỗi app đã cài (người dùng báo: mở MMH CRM lại ra Report Hub)**: `"id": "./"` trong `manifest.webmanifest` được Chrome tính theo GỐC tên miền ⇒ mọi app khai như vậy có chung mã nhận dạng `https://manimedicalhanoi.github.io/`,
  cài app sau đè lên app trước. **Mã nhận dạng phải là đường dẫn đầy đủ của app** (`"/MMH-CRM/"`, `"/MMH-CRM/manager/"`) hoặc không khai. App đã cài từ trước vẫn mở được; máy bị nhầm thì gỡ rồi cài lại 1 lần (không tích ô xoá dữ liệu duyệt web: ô đó xoá cả đăng nhập và ảnh đang chờ gửi).
  Khung hướng dẫn cài dùng lớp `div.v344-app` vì `<html>` cũng mang lớp `v344-app` khi mở bằng app đã cài (trước đó mọi chữ đậm nhảy dòng, ảnh bị ép 52 px). Thử giao diện app đã cài: CDP `Emulation.setEmulatedMedia` display-mode = standalone.
- **v42.5 (29/12/2026, `hopdk/hopdk.js` v1.2 GIỐNG HỆT MMH-Report v25.4)**: việc cần follow sau họp — gõ tên việc rồi tích một hoặc nhiều người (mỗi người 1 việc riêng), người phụ trách chia đầu việc nhỏ trong hộp Cập nhật. Ở Report Hub việc đó là Key task riêng; CRM giữ là đầu việc dưới cuộc họp (không đặt `HOPDK_CFG.actKey`, vì Sales chỉ có Key task cố định). Thử: `t423.js`.
- **v42.6 (29/12/2026, người dùng: đổi ảnh MMG trong CRM sang bao bì mới, ảnh tượng trưng theo nhóm sản phẩm; thay yêu cầu 25/12 "để bao bì cũ")**: `hom/img/p-micro` · `p-flow` · `p-bond` · `p-bleach` (360×360, nền trong) dựng bằng MMH-Report ▸ `tools/anh/nhom.py` (cảnh `composite_v` · `flow_v` · `bond_v` · `bleach_v`).
  Tên hiện trên Trang Sales theo nhóm (`PRD` trong hom-data.js), không ghi tên một sản phẩm cụ thể; tên sản phẩm trong đơn hàng không đổi. Ảnh sản phẩm có `?v=HV`: đổi ảnh ⇒ tăng `HV` trong hom.js + `?v=` trong index.html.
- **v42.8 (30/12/2026, khối `v428-css` + `v428-js`, `hom/hom.js` HV 1.4; máy chủ mmh-backend ▸ `MMH_Own.gs` ở 5 CRM) — người dùng yêu cầu áp dụng luật của Report Hub v26.1 cho CRM**:
  ① **MỖI NGƯỜI CHỈ SỬA ĐƯỢC VIỆC CỦA MÌNH**, kể cả trưởng nhóm, HOD, Giám đốc, Admin: `ownCan(pic)` (`canEditOther` = `ownCan`). Áp dụng: đi địa bàn + ảnh, công việc khác, thuyết trình, kế hoạch tháng, ADP, đơn hàng, T&E, phiếu mở mới, đơn Dental Thái.
  Mở việc của người khác ⇒ form chỉ xem (`lock()` chèn dòng `.own-n`, CSS `:has(.own-n)` khoá ô + ẩn nút; nút nào vẫn cần thì thêm lớp `own-k`); `apiPost` chặn lệnh ghi vào dòng của người khác, máy chủ trả `NOT_OWNER`.
  Vẫn được: xem, thêm lịch / việc mới cho người khác, nhắc việc, duyệt, yêu cầu chỉnh sửa. Đơn đã duyệt chỉ người duyệt xoá được. Như cũ: khách hàng, người liên hệ, cơ hội thầu, công tác, nghỉ phép nhập thay, họp nhóm. PIC đã nghỉ (không có trong `ROLES`) ⇒ quản lý sửa được.
  Chỗ mới có nút sửa / xoá theo PIC ⇒ hỏi `ownCan(pic)`, KHÔNG hỏi `isMgrView()` / `role==="manager"`; lệnh ảnh gửi kèm `by` = người bấm.
  ② **Phiếu mở mới, chăm sóc qua tin nhắn (Viet Ha đề nghị)**: loại Message trên Báo cáo tuần vốn đã được tính, phiếu báo thiếu vì chưa ghi lượt nào. Nay khung `#nc-box` (`window.NC`) ghi ngay trong phiếu: Messenger · Zalo (Thái: LINE) · gọi điện · email ⇒ 1 lượt Completed trên Báo cáo tuần
  (không ghi được ngày sau ngày NPP xác nhận); ảnh chụp tin nhắn = chứng từ loại `care`, không thay cho "Xác nhận NPP". Người duyệt thấy "2 lượt trên báo cáo tuần (1 tin nhắn, 1 gặp trực tiếp). Gần nhất …" (`naWeeklyText_`). Khách thêm từ form Khách hàng nay có sẵn ngày mở = hôm nay.
  Kiểm thử: `NODE_PATH=$(npm root -g) node tools/t428.js [--mobile] [--case phieu|quyen|sales|thai]`.
- **v42.7 (29/12/2026, `hopdk/hopdk.js` v1.4 + `giaoviec/giaoviec.js` v1.1 GIỐNG HỆT MMH-Report v26.1, v26.2; người dùng yêu cầu)**: họp định kỳ áp dụng từ 01/2027 (`HOPDK.FROM`), meeting note không tính hạn. Note = một ô ghi rộng chia TAB theo hạng mục công việc của nhóm (`CAT` trong hopdk.js), việc cần làm ngay bên cạnh.
  Lưu xong ⇒ **Gửi meeting note**: To mọi người tham dự, CC trưởng phòng + Giám đốc; cuộc họp lần 2 trong tháng nối vào email lần 1 (mmh-backend `RH_MeetFollow.gs` v1.2). Trang Họp nhóm xem ngày trước 01/2027 thì khung meeting note trỏ tới cuộc họp giữa tháng 01/2027.
  Thử: `tools/t423.js` (ngày giả 25/01/2027). Luật "mỗi người chỉ sửa việc của mình": áp dụng cho CRM từ v42.8.
- **v43.0 (30/12/2026, khối `v430-css` + `v430-js`, `window.THAU`; người dùng: "tận dụng view ở Tender Map để Sales cập nhật ngay trên CRM, hai bên có nút sang nhau, dùng chung một Google Sheet")**: **Follow up thầu** = Tender Map của app Tender Result mở toàn màn hình
  trong CRM (iframe `../Tender-Result/kqtt/?crm=1&sp=mat|rang[&bv=<bệnh viện>&tinh=<tỉnh>]`), KHÔNG viết lại form ở CRM. Dental + Surgical VN (`THAU.ok()`; Eyeless, 2 nhóm Thái, chế độ TEST không có). Mở từ: menu Cập nhật công việc ▸ Follow up thầu (`go("thau")`),
  Trang Sales ▸ Ưu tiên ▸ nút Tender Map, nút Nhập / Cập nhật trên thẻ bệnh viện (`exp`, dùng tên trong kho thầu `c.mkn`), link `#thau=<bệnh viện>|<tỉnh>`. Hai trang nói với nhau bằng postMessage: Tender Map gửi `{tr: "san" | "luu" | "dong"}`, CRM gửi `{tr: "mo", sp, name, prov}` | `{tr: "ve"}`;
  chỉ nhận tin cùng origin. Lưu xong ⇒ `HX.thau()` đọc lại doanh số kỳ vọng trên Trang Sales. Nút **CRM** góc trái / nút Back của máy ⇒ về đúng màn hình cũ.
  Dữ liệu: máy chủ `MMH_FollowList.gs` (crm-surgical + crm-dental, xem CLAUDE.md mmh-backend 30/12/2026) + Google Sheet **Follow up thầu MMH**. Tour `thau`. Thử: `node tools/t420.js --case thau [--mobile]`.
- **v43.1 (31/12/2026, sửa khối `v316b-js` + `v408-js`; Sales báo "cập nhật hết rồi mà không gửi được báo cáo tuần", người dùng chốt "chỉ cần có task là được, không nhất thiết phải đi địa bàn")**:
  ① Hàng đợi OQ (Công việc khác): lệnh bị máy chủ từ chối KHÔNG chặn lệnh sau (`next()`); trước đây cả hàng đứng lại mà màn hình vẫn như đã lưu. Mở app ⇒ lệnh lỗi tự gửi lại 1 lần; sửa / xoá tiếp đúng việc đang lỗi ⇒ `fold()` gộp vào lệnh mới.
  ② Số tạm `t<mã lệnh>`: sổ `ADD` (localStorage `mmh_crm_oqadd_<nhóm>`) nhớ số tạm ⇒ No thật (`tmpOf`), nên Key task tháng mới tạo xong rồi mới gõ tên việc vẫn lưu đúng. Lệnh kẹt của bản cũ: `heal()` tìm Key task cố định cùng tháng, nhiều Key task thì cho chọn trong hộp.
  ③ Hộp **Việc chưa lưu được** (`OQ.panel()`, `OQ.bad()`) thay 2 hộp `confirm`; hộp báo cáo tuần nêu riêng việc chưa lưu, tách việc tuần trước khỏi việc tuần này, không chờ 25 giây vì việc lỗi.
  ④ Bỏ hẳn cổng `tbdGate` (bắt có kế hoạch đi địa bàn / TBD tuần sau) ở mọi nhóm; máy chủ kiểm mỗi ngày làm việc có 1 task bất kỳ (`MMH_DayGap.gs` v1.5 / `MMH_PlanGap.gs`). Thử: `tools/t431.js [--mobile] [--shots <thư mục>]`, `t408.js`, `t411.js`.

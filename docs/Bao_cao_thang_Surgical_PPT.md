# Báo cáo tháng PowerPoint — nhóm Surgical Việt Nam

Nút **PowerPoint** trong CRM ▸ Gửi báo cáo ▸ Báo cáo tháng (hoặc Kế hoạch tháng). Chỉ Team leader và quản lý thấy nút.
Bấm ▸ chọn tháng ▸ **Load data** ▸ đọc lại / sửa phần chữ ▸ **Create PowerPoint** ⇒ tải về file 6 slide tiếng Anh, đúng mẫu deck Monthly Meeting.

## 1. Bố cục 6 slide

| Slide | Nội dung chính | Lấy số từ đâu |
|---|---|---|
| **1. Summary** | 3 ô số: doanh số tháng (so budget) · ước tính doanh số thầu FY · số lượt thăm khách (so mục tiêu). Bảng 3 hàng **Forecast · Tenders · Field work & events** × 3 cột **Kết quả tháng · Cần cải thiện · Kế hoạch tháng sau** | Tóm tắt tự viết từ 4 slide sau, người làm báo cáo sửa lại được |
| **2. Forecast** | Doanh số từng NPP (Hùng Vĩ, iCare, An Tâm…): thực tế tháng, budget, forecast tháng sau, lũy kế FY + lý do chính | Turnover (số + giải trình Key Factors) |
| **3. Tenders** | Bảng gói thầu theo NPP: tham dự · trúng · trượt · chờ kết quả (số gói, tiền, số lượng) — lũy kế FY và riêng tháng. 4 ô ước tính doanh số MMH FY: Chắc chắn · Đang dự thầu · Kỳ vọng · Chưa cập nhật. Bảng thị phần MANI (dao, chỉ khâu, ghim da): số lượng và % so với 3 đối thủ lớn nhất | File thầu NPP + kết quả muasamcong + Tender Map |
| **4. Tender list** | Danh sách gói: bệnh viện · NPP · trạng thái · mặt hàng + số lượng · giá trị · kết quả (gói chỉ có trên muasamcong đánh dấu *) | File thầu NPP + muasamcong |
| **5. Field work & events** | Lượt thăm khách, số khách, theo từng PIC (so mục tiêu, phản hồi khách), biểu đồ 3 tháng, thuyết trình / sự kiện, mở mới khách / SKU | CRM: đi địa bàn, thuyết trình, Mở mới |
| **6. KPI** | KPI từng PIC + cả nhóm, % đạt, điểm | File KPI (tab TARGET & KPI) |

## 2. Luồng dữ liệu tự động (dễ hiểu)

```
 Turnover ──────────────► Slide Forecast (doanh số, budget, forecast, giải trình)
 File thầu Hùng Vĩ / iCare ┐
 Kết quả muasamcong ───────┼► Slide Tenders + Tender list
 Tender Map (Sales cập nhật)┘   (ước tính doanh số FY, gói chờ kết quả)
 CRM: đi địa bàn, thuyết trình, Mở mới ─► Slide Field work & events
 File KPI ──────────────► Slide KPI
 Tất cả các slide trên ──► Slide Summary (máy viết nháp, người sửa)
```

- **Không ai phải nhập lại số**: mọi con số đọc thẳng từ hệ thống đang dùng hằng ngày.
- **Thầu**: kết quả trên muasamcong được tin hơn file NPP tự nhập. Nếu 2 nguồn lệch (vd. file NPP ghi trượt mà muasamcong ghi trúng) ⇒ theo muasamcong.
- **Tiền**: triệu VND trên bảng thầu; USD ở doanh số (tỷ giá cố định 26.000).
- **Chữ tóm tắt**: máy viết sẵn theo số liệu; người làm báo cáo sửa trong hộp thoại trước khi tạo file. Nháp lưu trên máy, mở lại vẫn còn.
- **Muốn số đúng thì dữ liệu gốc phải đủ**: Sales cập nhật Tender Map, lượt thăm có kết quả + phản hồi, Turnover có giải trình.

## 3. Chưa làm
- Nhóm Dental VN, Eyeless, nhóm Thái (làm sau khi Surgical chạy ổn).
- Kìm vi phẫu, móc mở vùng bè chưa có giá trong bảng giá ⇒ chưa vào ước tính doanh số.

# Báo Mộng · Oan hồn phủ Hội đồng

Board game suy luận hợp tác chơi online trên trình duyệt (lấy cảm hứng từ thể loại "hồn ma báo mộng, người chơi tìm hung thủ"), bối cảnh Việt Nam đầu thế kỷ 20.

- 2 đến 7 người, mỗi người một máy (điện thoại hoặc máy tính)
- 1 người làm **Oan hồn**: không được nói, chỉ gửi lá mộng (tranh siêu thực) để gợi ý
- Những người còn lại làm **Người đọc mộng**: giải mã để tìm Nhân vật, Địa điểm, Hung khí của mình, rồi cùng tìm hung thủ thật
- Không cần server, không cần tài khoản: kết nối trực tiếp giữa các máy bằng [PeerJS](https://peerjs.com)

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ `bao-mong`), để **Public**.
2. Upload toàn bộ file trong thư mục này (giữ nguyên cấu trúc `css/`, `js/`, `assets/`, `tools/`).
3. Vào **Settings → Pages**, phần *Build and deployment* chọn **Deploy from a branch**, branch `main`, thư mục `/ (root)`, bấm Save.
4. Chờ 1 đến 2 phút, game sẽ có link dạng `https://<tên-github>.github.io/bao-mong/`.

## (Nên làm) Lưu ảnh vào repo

Ảnh lá bài hiện được tải từ link Higgsfield. Để game chạy ổn định lâu dài, tải ảnh về repo:

```bash
python tools/download_assets.py
```

Lệnh này tạo 17 file `.png` trong `assets/`. Commit và push thư mục đó lên. Game tự ưu tiên ảnh trong `assets/`, nếu không có mới dùng link online.

## Cách chơi

1. Một người bấm **Tạo phòng mới**, gửi **link mời** (hoặc mã 5 ký tự) cho bạn bè.
2. Chủ phòng chọn ai làm Oan hồn, độ khó, thời gian đồng hồ cát, rồi bấm **Bắt đầu**.
3. Luật chi tiết có trong nút **Luật chơi** ở trong game.

Lưu ý: máy của **chủ phòng** giữ ván chơi, nên chủ phòng đừng đóng tab. Nếu lỡ tải lại trang, mở lại link và bấm "Mở lại phòng".

## Tuỳ biến

- **Đổi tên nhân vật, địa điểm, hung khí:** sửa trường `"name"` (và `"desc"` cho nhân vật) trong `js/data.js`.
- **Đổi ảnh:** mỗi file trong `assets/` là một tấm lưới (2x2 cho nhân vật/địa điểm/hung khí, 3x3 cho lá mộng). Thay bằng ảnh cùng bố cục và giữ tên file.
- **Đổi độ khó, số quạ:** sửa `DIFF` trong `js/engine.js`.
- **Thử một mình trên 1 máy:** mở `index.html?local=1` trong nhiều tab cùng trình duyệt.

## Cấu trúc

```
index.html          trang chính
css/style.css       giao diện
js/data.js          danh sách lá bài + link ảnh
js/engine.js        luật chơi
js/net.js           kết nối mạng (PeerJS)
js/app.js           giao diện và điều phối phòng
assets/             ảnh lá bài (sau khi chạy tools/download_assets.py)
```

Ảnh minh hoạ được tạo bằng AI (Higgsfield).

# Link vào ba micro-prototype — Team2

Mở [màn bắt đầu](prototype/index.html) để thử cả ba phương án. Các link dưới đây mở từng phương án riêng.

| Phương án | Cơ chế | Link trong repo |
|---|---|---|
| A | Tự kiểm tra giá với dự báo theo yêu cầu | [Mở A](prototype/app.html?opt=A) |
| B | Theo dõi và báo khi giá chạm ngưỡng | [Mở B](prototype/app.html?opt=B) |
| C | Tự giữ vé trong 15 phút khi đủ điều kiện | [Mở C](prototype/app.html?opt=C) |

## Chạy trên máy

Mở `prototype/index.html` bằng Chrome hoặc Edge. Nếu muốn thử qua đường dẫn trên cùng máy, chạy `python -m http.server 8000 --bind 127.0.0.1` tại thư mục chứa README rồi mở [màn bắt đầu trên máy](http://127.0.0.1:8000/prototype/).

Các lượt luân phiên gồm [A → B → C](prototype/app.html?opt=A&order=ABC&i=0), [B → C → A](prototype/app.html?opt=B&order=BCA&i=0) và [C → A → B](prototype/app.html?opt=C&order=CAB&i=0). Thêm `notes=1` vào link chỉ khi cần xem ghi chú điều phối.

## Truy cập công khai

[Repo GitHub của nhóm](https://github.com/VUDUCTHANG130604/K5-Track1-Day19-Team2) có thể truy cập ẩn danh. Bản cập nhật hiện ở máy, địa chỉ GitHub Pages dự kiến trả 404 khi kiểm tra. Các link tương đối phía trên dùng để chạy bản trên máy. [Hướng dẫn và Gate 4](Chang4-Prototype.md)

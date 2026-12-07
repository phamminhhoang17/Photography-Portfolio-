# Pham Minh Hoang — Photography Portfolio

Trang portfolio tĩnh (HTML/CSS/JS thuần), chạy được trên GitHub Pages.

## Cấu trúc

```
index.html        Trang chính
css/style.css     Giao diện
js/projects.js    ← DANH SÁCH ẢNH (chỉ cần sửa file này)
js/main.js        Hiển thị lưới ảnh + lightbox xem ảnh
images/           Ảnh đã nén
```

## Thêm / sửa thông tin ảnh

Mỗi ảnh hiển thị riêng (không gộp theo dự án). Mở `js/projects.js`, mỗi ảnh là một dòng:

```js
{ src: "images/photo-01.jpg", project: "Tên dự án IFAD", location: "Tỉnh, Quốc gia", caption: "Chú thích" },
```

Các ô để trống sẽ được ẩn. Muốn thêm ảnh: chép ảnh vào `images/` rồi thêm một dòng mới.
Nên nén ảnh về cạnh dài ~2000px, dung lượng < 500 KB để trang tải nhanh.

## Sửa thông tin liên hệ

Trong `index.html`, tìm `your.email@example.com` và thay bằng email thật.

## Đưa lên mạng bằng GitHub Pages

Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
Trang sẽ có địa chỉ `https://phamminhhoang17.github.io/Photography-Portfolio-/`.

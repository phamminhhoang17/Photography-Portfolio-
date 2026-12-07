# Pham Minh Hoang — Photography Portfolio

Trang portfolio tĩnh (HTML/CSS/JS thuần), chạy được trên GitHub Pages.

## Cấu trúc

```
index.html        Trang chính
css/style.css     Giao diện
js/projects.js    ← DANH SÁCH DỰ ÁN IFAD (chỉ cần sửa file này)
js/main.js        Hiển thị thẻ dự án + lightbox xem ảnh
images/           Đặt ảnh vào đây, mỗi dự án một thư mục con
```

## Thêm một dự án IFAD

1. Tạo thư mục ảnh, ví dụ `images/ifad-cbrip-ninh-thuan/`, và chép ảnh vào.
2. Mở `js/projects.js`, thêm một khối:

```js
{
  title: "Tên dự án / chương trình IFAD",
  location: "Quốc gia / tỉnh / vùng",
  year: "2025",                       // không bắt buộc
  summary: "Mô tả ngắn 1–2 câu.",     // không bắt buộc
  photos: [
    { src: "images/ifad-cbrip-ninh-thuan/01.jpg", caption: "Chú thích ảnh" },
    { src: "images/ifad-cbrip-ninh-thuan/02.jpg", caption: "" }
  ]
}
```

Ảnh đầu tiên là ảnh bìa. Dự án chưa có ảnh sẽ hiện khung "Photos coming soon".
Nên nén ảnh về cạnh dài ~2000px, dung lượng < 500 KB để trang tải nhanh.

## Sửa thông tin liên hệ

Trong `index.html`, tìm `your.email@example.com` và thay bằng email thật.

## Đưa lên mạng bằng GitHub Pages

Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
Trang sẽ có địa chỉ `https://phamminhhoang17.github.io/Photography-Portfolio-/`.

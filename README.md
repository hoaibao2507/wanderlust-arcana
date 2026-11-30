# Cạn Ly Lên Đường

Bộ bài nhậu cho những chuyến đi cùng hội bạn — thử thách, ly phạt và trò chơi cả bàn. Chơi chuyền tay trên một điện thoại (Pass & Play), chạy offline như một app (PWA).

Chơi ngay: https://hoaibao2507.github.io/wanderlust-arcana/

## Chạy thử

```bash
npm install
npm run dev        # http://localhost:5173 (thêm --host để mở bằng điện thoại cùng Wi-Fi)
npm run build      # bản production + service worker offline trong dist/
npm run preview    # xem thử bản build
```

Mỗi lần push lên `main`, GitHub Actions tự build và deploy lên GitHub Pages (`.github/workflows/deploy.yml`).

## Bộ bài (129 lá)

| Nhóm | Số lá | Ghi chú |
|---|---|---|
| Thử Thách | 65 | ~50% — làm hoặc chịu phạt, gồm 13 lá nói thật / bị hỏi |
| Ly Phạt | 39 | ~30% |
| Cả Bàn | 16 | cả bàn cùng chơi, gồm 2 lá hỏi nhau |
| Miễn Phạt | 4 | ~7% gộp với Đặc Quyền — ít để ván dài hơn |
| Đặc Quyền | 5 | |

Toàn bộ nội dung lá bài nằm trong `src/data/cards.ts`. Trong chữ luật: `**từ khóa**` để in đậm, `{1}` là 1 ly, `{½}` là nửa ly ở mức tiêu chuẩn. Mỗi lần phạt chỉ nửa ly hoặc 1 ly: mức “Đô” Nhẹ nhàng thì mọi hình phạt là nửa ly, Tới bến thì mọi hình phạt là 1 ly.

## Cấu trúc

- `src/game/` — state (Zustand, tự lưu vào localStorage), hiệu ứng theo vòng, túi đồ.
- `src/components/art/` — minh họa SVG vẽ bằng code (32 biểu tượng × 7 phong cảnh) và mặt lưng lá bài.
- `src/components/cards/` — mặt bài, lật 3D, hiệu ứng ánh kim theo con quay hồi chuyển.
- `src/audio/sfx.ts` — âm thanh tổng hợp bằng Web Audio (không cần file, chạy offline).
- `src/screens/` — Chào, Thiết lập, Bàn chơi, Xem bộ bài, Bảng vinh danh.

Icon PWA tạo từ `public/icons/icon.svg` bằng `npm run icons`.

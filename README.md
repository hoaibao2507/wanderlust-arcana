# Wanderlust Arcana

Party card game kiểu bài Tarot huyền bí cho những chuyến đi cùng hội bạn — chơi chuyền tay trên một điện thoại (Pass & Play), chạy offline như một app (PWA).

## Chạy thử

```bash
npm install
npm run dev        # http://localhost:5173 (thêm --host để mở bằng điện thoại cùng Wi-Fi)
npm run build      # bản production + service worker offline trong dist/
npm run preview    # xem thử bản build
```

## Bộ bài (123 lá)

| Nhóm | Số lá | Ghi chú |
|---|---|---|
| Thử Thách (Trials) | 56 | ~45% — tăng mạnh so với đặc tả |
| Chén Phạt (Chalices) | 42 | ~34% — gồm 2 lá Chén Thánh Đầy Tràn |
| Sự Kiện (Cosmos) | 16 | cả bàn cùng chơi |
| Bảo Vệ (Shields) | 4 | ~7% gộp với Quyền Năng — giảm để ván dài hơn |
| Quyền Năng (Artifacts) | 5 | |

Toàn bộ nội dung lá bài nằm trong `src/data/cards.ts`. Trong chữ luật: `**từ khóa**` để in đậm, `{n}` là số ngụm (tự nhân theo mức “Đô”).

## Cấu trúc

- `src/game/` — state (Zustand, tự lưu vào localStorage), luật Ly Chung, hiệu ứng theo vòng, túi đồ.
- `src/components/art/` — minh họa SVG vẽ bằng code (32 biểu tượng × 7 phong cảnh), mặt lưng Celestial Tarot.
- `src/components/cards/` — mặt bài, lật 3D, hiệu ứng foil theo con quay hồi chuyển, bụi sao.
- `src/audio/sfx.ts` — âm thanh tổng hợp bằng Web Audio (không cần file, chạy offline).
- `src/screens/` — Chào, Thiết lập, Bàn chơi, Thư viện bộ bài, Bảng vinh danh.

Icon PWA tạo từ `public/icons/icon.svg` bằng `npm run icons`.

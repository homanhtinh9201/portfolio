# Hardware project sources (local)

Portfolio web chỉ chứa ảnh/copy. Nguồn schematic/PCB nằm ở đây để agent/render dùng lại.

## Cấu trúc

| Thư mục | Nội dung |
|---------|----------|
| `manifest.json` | Map portfolio ↔ đường dẫn gốc + slim/link |
| `links/` | Junction Windows → project gốc đầy đủ (không nhân đôi dung lượng) |
| `slim/` | Bản copy **không** `History` / `__Previews` / `Project Logs` (ổn định hơn khi ổ E: đổi) |

## Tái tạo junction (nếu mất)

Chạy PowerShell **Admin** từ repo root, hoặc mở terminal thường rồi:

```powershell
powershell -ExecutionPolicy Bypass -File .\hardware-sources\relink.ps1
```

## Lưu ý

- `links/` và `slim/` **không** commit Git (xem `.gitignore`).
- Chỉ `manifest.json` + `README.md` + `relink.ps1` được track.

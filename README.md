# Pac-Man

Game Pac-Man viết bằng JavaScript thuần (ES module) và HTML5 Canvas, không cần thư viện hay bước build.

## Chạy game

Trình duyệt chặn ES module qua `file://`, nên cần máy chủ cục bộ:

- **VS Code:** cài extension Live Server, nhấp phải `index.html` → *Open with Live Server*.
- **Node.js:** chạy `npx serve` trong thư mục dự án, rồi mở địa chỉ được in ra.

## Điều khiển

| Phím | Chức năng |
|---|---|
| Mũi tên / WASD | Di chuyển, bắt đầu |
| Enter / Space | Bắt đầu, chơi lại |
| P | Tạm dừng / tiếp tục |

## Luật chơi

- Ăn hết hạt để thắng. Có 3 mạng.
- Hạt thường: 10 điểm. Hạt năng lượng: 50 điểm, làm ma sợ trong 7 giây.
- Ăn ma đang sợ: 200 điểm.
- Kỷ lục được lưu trong `localStorage`.

## Cấu trúc

```
pacman/
├── index.html
├── css/style.css
├── js/
│   ├── main.js                 Điểm khởi chạy
│   ├── core/
│   │   ├── Game.js             Điều phối các thành phần
│   │   ├── GameLoop.js         Vòng lặp requestAnimationFrame
│   │   └── GameState.js        Trạng thái, mạng, thời gian ma sợ
│   ├── entities/
│   │   ├── Entity.js           Lớp cơ sở: vị trí, di chuyển theo ô
│   │   ├── Pacman.js           Điều khiển theo người chơi
│   │   ├── Ghost.js            Trí tuệ của ma
│   │   └── Pellet.js           Hạt và hạt năng lượng
│   ├── systems/
│   │   ├── InputManager.js     Bàn phím
│   │   ├── Collision.js        Phát hiện va chạm
│   │   └── ScoreManager.js     Điểm và kỷ lục
│   ├── map/
│   │   ├── Map.js              Kiểm tra tường, đường hầm
│   │   └── MapLoader.js        Đọc bản đồ từ mảng chuỗi
│   └── render/
│       ├── CanvasRenderer.js   Vẽ bản đồ và thực thể
│       └── UIRenderer.js       Điểm, mạng, thông báo
└── assets/                     Dành cho hình ảnh, âm thanh (đang trống)
```

## Kiến trúc

```
InputManager ─► Game.update() ─► entities ─► Collision ─► ScoreManager / GameState
                     ▲                                          │
                  GameLoop ─► Game.render() ◄───────────────────┘
                                   ├─► CanvasRenderer
                                   └─► UIRenderer
```

## Tùy chỉnh

| Mục | Vị trí |
|---|---|
| Bản đồ | `LEVEL` trong `js/map/MapLoader.js` |
| Tốc độ | `super(...)` trong `Pacman.js`, `Ghost.js` |
| Độ bám đuổi của ma | `CHASE_PROBABILITY` trong `Ghost.js` |
| Thời gian ma sợ, màu và số màu ma | hằng số đầu `Game.js` |

Ký hiệu bản đồ: `#` tường, `.` hạt, `o` hạt năng lượng, `P` Pac-Man, `G` ma, khoảng trắng là ô trống. Các hàng phải dài bằng nhau.

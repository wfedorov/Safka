# Safka — вёрстка концепта

Статичный сайт без сборки: открыть `index.html` (лучше через локальный сервер, например `python3 -m http.server`).

- `index.html` — разметка
- `styles.css`, `blocks.css` — стили (первый экран и остальные блоки)
- `script.js`, `blocks.js` — слайдер, анимации, прелоадер, карта
- `pack3d.js` — 3D-пачка (three.js r128 с CDN)
- `assets/` — графика

Яндекс.Карты: ключ задаётся в `index.html` через `window.SAFKA_YMAPS_KEY`.

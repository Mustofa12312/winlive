# Cockpit Tactical HUD — Local Companion Bridge (Optional)

Lively Wallpaper menjalankan halaman web dalam sandbox browser (WebView2), sehingga akses metrik sistem Windows penuh (CPU %, RAM GB) dan peluncuran aplikasi Windows lokal memerlukan companion service opsional di `http://127.0.0.1:4820`.

## Menjalankan di Windows 10/11 (Node.js 18+)

```powershell
node .\companion\hud-companion.mjs
```

Endpoint yang tersedia (lokal `127.0.0.1` saja):
- `GET /health` — status aktif bridge
- `GET /metrics` — metrik CPU (%) & RAM (GB) real-time untuk `System Monitor`
- `POST /launch` — meluncurkan aplikasi allowlist (`explorer`, `terminal`, `vscode`, `notepad`, `calc`)

# HistoLab Atlas — Atlas Práctico de Microscopía Virtual (Hitos 2–5)

Aplicación web 100% estática en React 19, Vite y Tailwind CSS con 64 órganos, 287 láminas (objetivos 4x / 10x / 40x, tinciones especiales y láminas de Ross & Gartner) y segmentación píxel a píxel sobre 382 microfotografías.

## Desarrollo y compilación local

```bash
bun install        # o npm install
bun run dev        # servidor local de desarrollo (Vite)
bun run lint       # verificación estricta de TypeScript
bun run test       # 28 pruebas unitarias
bun run build      # genera la carpeta estática lista en dist/
```

## Publicación estática

La carpeta compilada `dist/` contiene toda la aplicación y sus imágenes (`dist/slides/`). Se puede publicar directamente sin backend en **Cloudflare Pages**, **GitHub Pages**, **Netlify** o **Vercel** (y opcionalmente incrustarla en Google Sites mediante **Insertar → Incorporar por URL**).

# Швидке Налаштування

## 1. Встановіть залежності

```bash
npm install
```

## 2. Згенеруйте іконки

```bash
npm run generate-icons
```

Це створить SVG шаблон. Конвертуйте його в PNG через:
- https://convertio.co/svg-png/ або
- ImageMagick: `convert public/icons/template.svg public/icons/icon-192x192.png`

## 3. Запустіть локально

```bash
npm run dev
```

Відкрийте http://localhost:3000

## 4. Розгортання на Vercel

### Варіант A: Через GitHub

```bash
# Ініціалізуйте git
git init
git add .
git commit -m "Initial commit"

# Додайте remote (замініть YOUR_USERNAME)
git remote add origin https://github.com/ivshestakov/flower-shop.git
git branch -M main
git push -u origin main
```

Потім:
1. Перейдіть на https://vercel.com
2. Натисніть "Add New Project"
3. Виберіть репозиторій flower-shop
4. Vercel автоматично розпізнає Next.js
5. Натисніть "Deploy"

### Варіант B: Через Vercel CLI

```bash
npm i -g vercel
vercel
```

## 5. Встановіть на телефон

**iPhone (Safari):**
1. Відкрийте сайт в Safari
2. Share → Add to Home Screen

**Android (Chrome):**
1. Відкрийте сайт в Chrome
2. Menu (⋮) → Install app

## Готово! 🌸

Ваше PWA тепер доступне як встановлюваний додаток!

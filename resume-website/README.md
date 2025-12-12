# سایت رزومه شخصی

یک وب‌سایت رزومه مدرن و حرفه‌ای ساخته شده با React و Vite.

## ویژگی‌ها

- ✨ طراحی مدرن و زیبا
- 📱 کاملاً ریسپانسیو (موبایل، تبلت، دسکتاپ)
- 🎨 رنگ‌بندی جذاب با گرادیانت
- 🚀 سریع و بهینه (ساخته شده با Vite)
- 📝 بخش‌های کامل: درباره من، مهارت‌ها، تجربه کاری، تحصیلات، پروژه‌ها، تماس
- 🌐 آماده برای دیپلوی روی GitHub Pages

## نحوه استفاده

### نصب وابستگی‌ها

```bash
npm install
```

### اجرای محیط توسعه

```bash
npm run dev
```

سپس مرورگر خود را به آدرس `http://localhost:5173` باز کنید.

### ساخت برای پروداکشن

```bash
npm run build
```

### دیپلوی روی GitHub Pages

```bash
npm run deploy
```

## شخصی‌سازی

برای شخصی‌سازی سایت:

1. **اطلاعات شخصی**: فایل `src/components/Header.jsx` را ویرایش کنید
2. **درباره من**: فایل `src/components/About.jsx` را ویرایش کنید
3. **مهارت‌ها**: آرایه `skillCategories` در `src/components/Skills.jsx` را تغییر دهید
4. **تجربه کاری**: آرایه `experiences` در `src/components/Experience.jsx` را به‌روزرسانی کنید
5. **تحصیلات**: آرایه `educations` در `src/components/Education.jsx` را ویرایش کنید
6. **پروژه‌ها**: آرایه `projects` در `src/components/Projects.jsx` را تغییر دهید
7. **اطلاعات تماس**: فایل `src/components/Contact.jsx` را به‌روزرسانی کنید

## تکنولوژی‌های استفاده شده

- React 19
- Vite
- CSS3 (با Flexbox و Grid)
- GitHub Pages

## ساختار پروژه

```
resume-website/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Skills.jsx
│   │   ├── Skills.css
│   │   ├── Experience.jsx
│   │   ├── Experience.css
│   │   ├── Education.jsx
│   │   ├── Education.css
│   │   ├── Projects.jsx
│   │   ├── Projects.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## لایسنس

MIT

---

ساخته شده با ❤️ و React

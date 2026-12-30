# Shaimaa Yasser, Portfolio

Portfolio in Arabic and English, built with React, Vite and Framer Motion.
Live: https://protifilio-eight.vercel.app

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## تعديل المحتوى
كل النصوص والمشاريع والكورسات في `src/data/portfolio.js`، وكل نص نسختين: `['English', 'عربي']`.

- **مشروع جديد:** ضيفيه في `projects`، وصوره في `public/images/projects/اسم-المشروع/` بصيغة webp. `demo` لينك الموقع و`github` لينك الكود، واللي مش موجود ما تكتبيهوش.
- **منصة المعرفة:** لما تترفع، احذفي سطر `status` وضيفي `demo: 'لينك المنصة'`.
- **صورة المشاركة** اللي بتظهر على واتساب وLinkedIn: `public/images/share.jpg`.

## الملفات
- `src/components/` الأقسام: Navbar, Hero, Projects, Sections (الكورسات، المهارات، المسيرة، التواصل)
- `src/fx.jsx` كل حركات الـ 3D (الأيقونات اللي بتلف، كورة المهارات، الموجة، المكعبات، ميل الكروت)، و`src/scroll.js` السكرول الناعم
- `src/ui.jsx` اللغة والوضع الفاتح والغامق
- `src/styles/globals.css` الألوان والستايل

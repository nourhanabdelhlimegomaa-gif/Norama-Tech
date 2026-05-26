# Norama Tech - Corporate Website

موقع إلكتروني احترافي متعدد الصفحات لشركة **Norama Tech** مبني بـ HTML5, CSS3, JavaScript ES6, و Bootstrap 5.

## هيكل المشروع

```
/project
├── index.html          # الصفحة الرئيسية
├── about.html          # من نحن
├── services.html       # الخدمات
├── projects.html       # المشاريع
├── blog.html           # المدونة
├── gallery.html        # معرض الصور
├── courses.html        # الكورسات
├── contact.html        # التواصل
├── login.html          # تسجيل الدخول / إنشاء حساب
├── css/style.css       # التنسيقات الرئيسية
├── js/main.js          # JavaScript (i18n, theme, animations)
└── assets/
    ├── images/
    ├── icons/
    └── videos/
```

## المميزات

- دعم كامل للعربية (RTL) والإنجليزية (LTR)
- Dark Mode / Light Mode مع حفظ التفضيل في Local Storage
- تأثيرات 3D، Glassmorphism، Particles، Custom Cursor
- AOS Scroll Animations، Typed.js، Swiper Carousel
- نموذج تواصل مع Validation
- صفحة تسجيل دخول احترافية (دخول / إنشاء حساب)
- نوافذ منبثقة لقراءة المقالات وتفاصيل الكورسات
- أزرار "المزيد" في جميع أقسام الصفحة الرئيسية
- معرض صور مع فلترة و Lightbox
- أزرار طلب الخدمة عبر WhatsApp و Email

## التشغيل

افتح `index.html` في المتصفح، أو استخدم خادم محلي:

```bash
npx serve .
```

## التخصيص

في `js/main.js` عدّل:

- `CONFIG.whatsapp` — رقم الواتساب
- `CONFIG.email` — البريد الإلكتروني
- `translations` — النصوص

## المكتبات (CDN)

- Bootstrap 5.3.3
- Font Awesome 6.5
- AOS 2.3.4
- Swiper 11
- Typed.js 2.1

## الترخيص

© 2026 Norama Tech. All rights reserved.

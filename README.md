# موقع المدرب الشخصي (React + Vite + React Router)

## التشغيل

```bash
npm install
npm run dev      # تشغيل محلي
npm run build    # نسخة الإنتاج في dist/
```

## الصفحات

| الرابط | الصفحة |
|---|---|
| `/` | الرئيسية (Hero + ازاي نبدأ + عني + الباقات + نتائج + آراء) |
| `/about` | عني |
| `/plans` | الباقات |
| `/results` | نتائج قبل/بعد + آراء العملاء |
| `/calculator` | حاسبة السعرات والماكروز |
| `/faq` | أسئلة شائعة |
| `/contact` | تواصل (فورم يتحول لرسالة واتساب) |
| `/assessment` | استبيان التقييم المجاني |
ارفع فولدر `dist/` على Netlify أو Vercel. ملفات إعادة التوجيه جاهزة
(`public/_redirects` لـ Netlify، و`vercel.json` لـ Vercel)، فروابط زي `/plans` بتشتغل لما العميل يفتحها مباشرة.
على GitHub Pages محتاج إعداد إضافي لأنه مش بيدعم الـ SPA routing بشكل افتراضي.

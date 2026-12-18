# Islom mehmonxonasi

ZIP faylni oching. Saytni ko‘rish uchun dist/index.html faylini brauzerda oching. Suratlar Unsplash orqali yuklanadi, internet kerak.

## Vercel orqali joylash

1. Node.js va npm o‘rnatilgan kompyuterda vercel.json joylashgan papkada terminal oching.
2. `npx vercel login` bilan Vercel hisobingizga kiring.
3. `npx vercel --prod` buyrug‘ini bajaring. Yangi loyiha uchun joriy papkani (./) tanlang. Vercel bergan havolani oching.

Git orqali joylash uchun shu papkani repozitoriy ildizi qilib Vercel orqali import qiling. Framework sifatida Other ni tanlang. Build bosqichi kerak emas. Sayt fayllari dist ichida.

## Nashrdan oldin

- dist/app.js ichidagi rooms ro‘yxatida xona nomi, sig‘imi, karavotlari va bir kechalik narxini haqiqiy ma’lumotlarga moslang. 450 000, 530 000 va 580 000 so‘m namunaviy tariflardir. Denovdagi ayrim tariflar uchun https://mybooking.uz/en/hotels/denau/denov-plaza sahifasi ko‘rib chiqildi.
- Haqiqiy suratlar uchun dist/img papkasidan foydalaning. dist/index.html ichidagi bosh sahifadagi xona rasmi manzilini almashtiring. dist/app.js da image qiymatlariga fayl nomlarini yozib, photo funksiyasini `const photo = r => 'img/' + r.image;` bilan almashtiring. Namuna haqidagi yozuvlarni ham yangilang.
- dist/index.html ichida telefon raqamini tekshiring va aniq manzilni kiriting. Denov asoschining tug‘ilgan joyi sifatida berilgan.
- Hisoblagich bir xona uchun tunlar sonini tarifga ko‘paytiradi. Bo‘sh xonalar tekshirilmaydi. Bron faqat telefon orqali kelishiladi.

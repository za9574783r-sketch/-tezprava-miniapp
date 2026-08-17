# TezPrava Mini App — botga ulash qo'llanmasi

Bu 3 bosqichdan iborat: (1) ilovani internetga joylash, (2) BotFather'da sozlash,
(3) bot kodiga URL yozish. Umumiy vaqt: 10-15 daqiqa.

## 1-BOSQICH: Ilovani Vercel'ga joylash (bepul)

1. https://vercel.com saytiga o'ting, GitHub (yoki email) orqali ro'yxatdan o'ting.
2. `miniapp` papkasini GitHub'ga yuklang:
   - https://github.com/new orqali yangi repository yarating (masalan `tezprava-miniapp`)
   - Kompyuteringizda terminalda `miniapp` papkasi ichida:
     ```
     git init
     git add .
     git commit -m "TezPrava mini app"
     git branch -M main
     git remote add origin https://github.com/FOYDALANUVCHI_NOMI/tezprava-miniapp.git
     git push -u origin main
     ```
3. Vercel'da "Add New Project" tugmasini bosing, shu repository'ni tanlang.
4. Vercel avtomatik "Vite" loyihasi ekanini aniqlaydi — sozlamalarni o'zgartirmasdan
   "Deploy" tugmasini bosing.
5. Bir necha daqiqadan keyin sizga shunga o'xshash manzil beriladi:
   `https://tezprava-miniapp.vercel.app`
   **Shu manzilni saqlab qo'ying — keyingi bosqichlarda kerak bo'ladi.**

Muqobil variant: agar GitHub bilan ishlashni istamasangiz, Netlify Drop'dan
foydalanishingiz mumkin — https://app.netlify.com/drop ga o'ting va terminalda
`npm run build` buyrug'idan hosil bo'lgan `dist` papkasini sudrab tashlang, u sizga
darhol HTTPS manzil beradi.

## 2-BOSQICH: @BotFather'da Mini App'ni yoqish

1. Telegram'da @BotFather ga o'ting.
2. `/mybots` yuboring, botingizni tanlang.
3. **Bot Settings** → **Menu Button** ni tanlang.
4. **Configure menu button** ni bosing.
5. So'ralganda 1-bosqichdagi URL'ni yuboring (masalan `https://tezprava-miniapp.vercel.app`)
6. Keyin tugma matnini so'raydi — masalan: `📱 Ochish` deb yozing.

Shu qadamdan so'ng botingizning yozish maydoni yonida (chap tarafda) mini-app
tugmasi paydo bo'ladi — bosilganda ilova to'g'ridan-to'g'ri Telegram ichida ochiladi.

## 3-BOSQICH: bot.py kodiga URL yozish (ixtiyoriy, qo'shimcha tugma uchun)

Agar botning `/start` xabarida ham alohida "Mini App'da ochish" tugmasi chiqishini
istasangiz, `.env` fayliga bitta qator qo'shing:

```
MINIAPP_URL=https://tezprava-miniapp.vercel.app
```

Botni qayta ishga tushiring — endi bosh menyuda avtomatik shu tugma ko'rinadi.

## Tekshirish

Botga `/start` yuboring — endi:
- Pastda yozish maydoni yonida mini-app tugmasi (2-bosqichdan)
- Xabar ichida "📱 Mini App'da ochish" tugmasi (3-bosqichdan, agar sozlagan bo'lsangiz)

ko'rinishi kerak. Bosilganda TezPrava ilovasi to'liq ekranli holatda ochiladi.

## Keyingi safar yangilash

Kodga o'zgartirish kiritganingizda, shunchaki:
```
git add .
git commit -m "yangilanish"
git push
```
Vercel avtomatik qayta joylashtiradi, bir necha soniyada yangi versiya jonli bo'ladi.
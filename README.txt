MR.ALGO Portfolio

Rasmlar: assets/p1.webp ... p6.webp (kvadrat, yaxshisi 720x720 yoki kattaroq). Tartibi app.js ichidagi P ro'yxati bilan bir xil.

Chat botni ulash (Vercel):
1. Telegramda @BotFather orqali bot oching, tokenni oling.
2. Botingizga /start yozing.
3. Brauzerda https://api.telegram.org/bot<TOKEN>/getUpdates ni oching, "chat":{"id":...} raqamini oling.
4. Papkani vercel.com ga yuklang (GitHub orqali yoki `npx vercel`).
5. Settings > Environment Variables: BOT_TOKEN va CHAT_ID qo'shing, keyin Redeploy.

Tokenni index.html yoki app.js ichiga YOZMANG va hech kimga yubormang.
index.html ni kompyuterda oddiy ochsangiz chat yubormaydi, u faqat serverda ishlaydi.

# מסך תשלום (RevenueCat)

1. הכנס את ה-Public API Key ב-`App.js`.
2. ב-RevenueCat: הגדר Offering נוכחי עם 2 החבילות ופרסם את הפייווול.
3. `npm install` ואז `npx expo run:android` / `run:ios` (דורש development build, לא Expo Go).

## עמוד תשלום באתר (Paddle)
`web/index.html` – עמוד עם Paddle.js. מלא את `CONFIG` (token ו-Price IDs מה-sandbox של Paddle), הרץ `npx serve web` ובדוק.
בנוסף, יש להוסיף את הדומיין תחת Checkout settings ב-Paddle.

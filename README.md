# 🥩 MeatHub — בשר פרימיום ישר מהיבואן

פלטפורמת קנייה קבוצתית לבשר פרימיום. המשתמשים מצטרפים לקבוצות קנייה ורוכשים נתחים איכותיים ישירות מיבואנים — במחיר סיטוני.

---

## Features

- **קנייה קבוצתית** — הצטרפות לקבוצות פעילות עם progress bar חי
- **קטלוג מוצרים** — פילטור לפי קטגוריה (ריבאי, סינטה, פילה...) וציון (A–F)
- **עגלה וצ'קאאוט** — תהליך רכישה עם פירוט מחיר ועמלת שירות
- **דשבורד משתמש** — היסטוריית הזמנות, הזמנות פעילות, QR לאיסוף
- **RTL מלא** — עברית, כיוון ימין לשמאל, פונט Heebo
- **Responsive** — מובייל, טאבלט ודסקטופ עם ניווט מותאם

---

## Color Palette — Ember & Gold

| Token | Color | Use |
|-------|-------|-----|
| `--primary` | `#C94B2B` | Ember red — כפתורים ראשיים, הדגשות |
| `--primary-dark` | `#9E3B21` | Hover states |
| `--accent` | `#E8B84B` | Warm gold — ציונים, טיימרים, LIVE badge |
| `--accent-light` | `#F5D98A` | Gold hover |
| `--bg` | `#FAF5EE` | Warm cream — רקע ראשי |
| `--text` | `#1C1108` | Charcoal — טקסט ראשי |

---

## Tech Stack

- **React 18** (via CDN, no build step)
- **Babel Standalone** — JSX transpilation בדפדפן
- **CSS Custom Properties** — design tokens ב-`src/styles/tokens.css`
- **Google Fonts** — Heebo (400–900)

---

## Project Structure

```
meathub/
├── index.html              # כניסה ראשית — React + כל הלוגיקה
├── src/
│   ├── data/
│   │   └── data.js         # Mock data: יבואנים, מוצרים, קבוצות
│   ├── styles/
│   │   └── tokens.css      # Design tokens (צבעים, spacing, shadows)
│   ├── components/
│   │   └── components.jsx  # רכיבי UI משותפים (reference)
│   └── screens/
│       ├── screen-home.jsx
│       ├── screen-login.jsx
│       ├── screen-catalog.jsx
│       ├── screen-cart.jsx
│       ├── screen-group.jsx
│       ├── screen-dashboard.jsx
│       └── tweaks-panel.jsx
└── assets/                 # תמונות ואיקונים
```

---

## Getting Started

```bash
# אין צורך בהתקנה — פתח ישירות בדפדפן
open index.html

# או הרץ server מקומי (מומלץ — נדרש ל-data.js)
npx serve .
# ואז פתח http://localhost:3000
```

> **שים לב:** בגלל CORS, הרצה ישירה (`file://`) לא תטעין את `src/data/data.js`. השתמש ב-live server.

---

## Screens

| מסך | Route | תיאור |
|-----|-------|-------|
| Home | `home` | Hero, מוצרים מובילים, קבוצות פעילות |
| Catalog | `catalog` | רשת מוצרים עם פילטרים ומיון |
| Group | `group` | פרטי קבוצה, progress bar חי, הצטרפות |
| Cart | `cart` | עגלת קניות + checkout |
| Dashboard | `profile` | פרופיל, היסטוריה, QR codes |
| Login | `login` | כניסה / הרשמה |

---

## Roadmap

- [ ] Backend API (Node.js + Supabase)
- [ ] Auth אמיתי (Supabase Auth / Google OAuth)
- [ ] Stripe payments
- [ ] Push notifications
- [ ] Admin panel
- [ ] מסך יבואן

---

## License

MIT

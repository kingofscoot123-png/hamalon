# המלון · הבית השלם

אתר מלון יוקרתי בעברית (RTL, Heebo + Frank Ruhl Libre, ArrivalPalaceScroll).

**פרויקט עצמאי לגמרי** — לא NEXD, לא אתר הקליניקה, ולא שום עבודה אחרת. לא למזג ולא להעתיק מכאן לפרויקטים אחרים.

- באוויר: https://hamalon.vercel.app/
- מאגר: https://github.com/kingofscoot123-png/hamalon
- GitHub Pages: https://kingofscoot123-png.github.io/hamalon/

האתר כבר בנוי כ־static export בענף [`gh-pages`](https://github.com/kingofscoot123-png/hamalon/tree/gh-pages) (`html lang=he dir=rtl`). ה־API של GitHub לא מאפשר להפעיל Pages מהאינטגרציה הזו, ולכן צריך פעם אחת ב־GitHub:

1. [Settings → Pages](https://github.com/kingofscoot123-png/hamalon/settings/pages)
2. Source: **Deploy from a branch**
3. Branch: **`gh-pages`** / **`/` (root)**
4. Save

אחרי השמירה האתר עולה ב־https://kingofscoot123-png.github.io/hamalon/

כל דחיפה ל־`main` מריצה את `.github/workflows/deploy.yml` ומעדכנת את `gh-pages`.

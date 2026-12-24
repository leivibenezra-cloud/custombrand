# CustomBrand: התקדמות הפיתוח

מקור האמת: `CUSTOMBRAND_FINAL_CREATIVE_BLUEPRINT.md`. עודכן: 2026-12-24. **לא פורסם לאינטרנט.**

## איך מריצים
```powershell
cd sitio; node armar.mjs; node revisar.mjs
```
תצוגה: שרת `custombrand-sitio` מ-`.claude/launch.json` (http://localhost:4322).

## נבנה (אבן דרך ראשונה)
- [x] מערכת עיצוב: שחור, צהוב, לבן, שלושת פונטי Special Gothic, ריווח, כפתורים (`public/assets/marca.css`)
- [x] ניווט מחשב ונייד (תפריט מסך מלא עם כפתורי הצעה ו-WhatsApp)
- [x] דף הבית: 8 החלקים מהפרק 8
- [x] 13 קטגוריות, כרטיסים ופילטרים (כולל סטטוס)
- [x] עמוד מוצר: גלריה, צבע, טכניקה, מיקום לוגו, כמויות לפי מידה או סך הכול
- [x] 94 מוצרי "A confirmar" ו-"Concepto" עם עמוד מצומצם (`catalogo.mjs`)
- [x] 8 קולקציות עם 3 פריסות (`colecciones.mjs`)
- [x] בקשת הצעה בשלושה שלבים: WhatsApp, העתקה, מייל, תצוגת ההודעה
- [x] נשמרו: כל הכתובות הקודמות, פרטי העסק, המבחן עם לוגו (`/probador/`), הקלדת שם קבוצה בעמוד המוצר

## נבדק
- `node armar.mjs` ו-`node revisar.mjs`: 151 עמודים, בלי שגיאות (38 מהם ל-Google).
- 24 עמודים ב-320, 768, 1100 ו-1440: אין גלישה לצדדים ואין תמונות שבורות.
- בדיקה ידנית: הוספה לבקשה, הוספת רעיון לבדיקה, הודעת WhatsApp, תפריט נייד.
- **לא נבדק:** iPhone ו-Android אמיתיים, קורא מסך, זום 200%, מדדי ביצועים, שליחה אמיתית ב-WhatsApp. אין בפרויקט lint או בדיקות אוטומטיות מעבר ל-`revisar.mjs`.

## איפוס ויזואלי (2026-12-24)
- [x] כל צילומי האתר הקודם הוסרו מהאתר הבנוי. הקבצים נשארו ב-`public/assets/{fotos,recortes,prendas}` ולא מועתקים ל-`dist`.
- [x] תמונות חדשות שנוצרו ב-AI (Figma, מודל gpt-image) ב-`public/assets/campana/`: `p-*` מוצרים, `m-*` דוגמנים, `col-*` קולקציות, `det-*` תקריבים. כולן מסומנות "Imagen conceptual" וגם בתחתית האתר.
- [x] דף הבית, כרטיסים, עמודי מוצר, קטגוריות, "Para quién" ו-"Nosotros" נבנו מחדש סביב התמונות. ב-`/probador/` ובתצוגת שם הקבוצה יש ציורים בקוד במקום צילומים.
- [x] נבדק: `revisar.mjs` על 151 עמודים, ואותם 151 ב-360 וב-1280 בלי גלישה לרוחב ובלי תמונות שבורות.

### מגבלות של התמונות
- תמונה אחת לכל מוצר, בצבע אחד. בחירת צבע לא מחליפה תמונה.
- הקרדיטים של Figma נגמרו (מתאפסים 2026-12-25 00:00 UTC). עדיין חסרות: תמונת קבוצה לפתיחה, וצילומים לקולקציות `esquina`, `turno-noche`, `sobremesa`, `prueba-de-sonido` (כרגע קומפוזיציה של מוצרים וטיפוגרפיה). תמונות שיצאו מאוירות נפסלו.
- להוספה: `campana/col-<slug>.jpg` מחליף את הקומפוזיציה אוטומטית.
- לא נבדק על טלפון אמיתי.

## החלטות זמניות
- קטגוריה בלי מוצר זמין, עמוד רעיון וקולקציה: `noindex` ולא ב-sitemap.
- "25 יחידות" נכתב כ-"mínimo habitual".
- נוסף קובץ הפונט Special Gothic Expanded One (25KB, רישיון OFL) מ-jsDelivr / Fontsource.
- גיבוי האתר הקודם: `respaldo-sitio-2026-12-24/`.

## חסר בפועל
- [ ] דומיין אמיתי (`contenido.mjs`). בלי זה `--publicar` נעצר.
- [ ] אישור ש-22 המוצרים עדיין מיוצרים, ושהזמנים, התשלום והמשלוח נכונים.
- [ ] טבלאות מידות, הרכבים ומשקלי בד.
- [ ] טכניקות לכל מוצר: כרגע מוצגות רק אלה שאינן מסומנות בספק ב-Blueprint, וגם הן דורשות אישור.
- [ ] לוגו וקטורי וגוון צהוב מדויק.
- [ ] צילומים אמיתיים של המוצרים, כשיהיו.
- [ ] עמוד פרטיות (טקסט מהעסק).
- [ ] עדיין לא נבנה מה-Blueprint: סרגל קנייה קבוע בנייד, מונה "2 de 6" בגלריה, תת-קטגוריות, איורי מיקום הדפסה.

## Segunda dirección de arte (2026-12-24, noche)
- Portada: "La Lista" a pantalla completa (seis espaldas con nombre y número en HTML; el visitante escribe el nombre de su equipo).
- Mosaico de productos, campañas a todo el ancho, "Para quién" tipográfico, títulos grandes, producto destacado por categoría, dos detalles por ficha, transiciones entre páginas.
- Publicado en https://leivibenezra-cloud.github.io/custombrand/ (vista previa, noindex).
- Pendiente: fotos nuevas (grupo y 4 colecciones) cuando se renueven los créditos de Figma.

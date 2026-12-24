# CustomBrand: Final Creative Blueprint

| | |
|---|---|
| **גרסה** | 1.0 |
| **תאריך** | 2026-12-24 |
| **סטטוס** | ממתין לאישור. לא נכתב קוד, לא הופקו תמונות, האתר לא שונה |
| **כיוון** | TRIBUNA, Premium Urban Merchandise, עם שכבת El Taller |
| **שוק ושפה** | ארגנטינה. כל טקסט באתר בספרדית ארגנטינאית (voseo) |
| **מסמך משלים** | `docs/ARCHITECTURE.md` (מערכת, נתונים, הזמנות). מסמך זה קובע עיצוב, תוכן וחוויה |

> ההסברים בעברית. שמות מוצרים וטקסט שמופיע באתר בספרדית. מונחים טכניים באנגלית.

## איך קוראים את המסמך

| סימון | משמעות |
|---|---|
| **[אושר]** | המשתמש ביקש זאת במפורש |
| **[מאומת]** | נבדק בקוד, במדידה או בתוכן האתר הקיים |
| **[הצעה]** | החלטת עיצוב שלי, ממתינה לאישור |
| **[פתוח]** | חסר מידע עסקי. אסור לנחש. ראה פרק 13 |

בכל סתירה בין פרקים, כללי האמינות בפרק 1.5 גוברים.

## תוכן עניינים

1. [Brand Direction](#1-brand-direction)
2. [Art Direction](#2-art-direction)
3. [Complete Product Taxonomy](#3-complete-product-taxonomy)
4. [AI Photography Production Plan](#4-ai-photography-production-plan)
5. [Collection Concepts](#5-collection-concepts)
6. [Design System](#6-design-system)
7. [Sitemap](#7-sitemap)
8. [Homepage Structure](#8-homepage-structure)
9. [Category and Product Page Specifications](#9-category-and-product-page-specifications)
10. [Mobile and Desktop Specifications](#10-mobile-and-desktop-specifications)
11. [Content Strategy](#11-content-strategy)
12. [Implementation Roadmap](#12-implementation-roadmap)
13. [Open Business Questions](#13-open-business-questions)
14. [Asset Production Checklist](#14-asset-production-checklist)

---

# 1. Brand Direction

## 1.1 מה CustomBrand

CustomBrand מייצרת מרצ'נדייז וביגוד ממותג בהתאמה אישית לקבוצות: חברות, מועדונים, בתי ספר, צוותים ואירועים. **[אושר]**

הלקוח לא קונה חולצה. הוא קונה את הרגע שבו קבוצה נראית כמו קבוצה.

## 1.2 הרעיון המרכזי

מותגי אופנה מצלמים אדם אחד. **CustomBrand מצלמת את מי שבאים ביחד.** **[הצעה]**

| מרכיב | תפקיד |
|---|---|
| **Tribuna** (כ-80%) | הקבוצה, הרחוב, הצבע, הטיפוגרפיה. עונה על "למה לרצות את זה" |
| **El Taller** (כ-20%) | תקריבי רקמה, תפר, הדפס וחומר. עונה על "למה לסמוך על זה" |

Tribuna מוביל בדף הבית, בקולקציות ובקטגוריות. El Taller מוביל בעמוד המוצר ובעמוד הטכניקות.

## 1.3 מבחן שלוש השאלות

כל מסך חייב לענות "כן":

1. האם רואים קבוצה, או משהו שנעשה עבור קבוצה?
2. האם ברור מה אפשר לבקש ואיך?
3. אם מחליפים את הלוגו במותג אחר, האם המסך כבר לא מתאים?

## 1.4 קול המותג

- ישיר, חם, בטוח. מדבר כמו מישהו מהצוות, לא כמו פרסומת.
- voseo תמיד: "Elegí", "Armá", "Contanos". אף פעם לא "Elige" או "Elija".
- משפטים קצרים ועובדות. בלי "calidad premium", "soluciones integrales" או "llevá tu marca al próximo nivel".
- בלי סימני קריאה בממשק.

**משפטי מותג אפשריים [הצעה]:**

| משפט | הערה |
|---|---|
| **Hecho para ir juntos.** | המומלץ. נכון לכל מוצר ולכל מינימום |
| De 25 en adelante. | חזק, אבל מותר רק אם 25 נכון לכל המוצרים שמוצגים לידו |
| Todos con la misma. | טוב ללה-ליסטה ולמועדונים |

## 1.5 כללי אמינות (גוברים על כל שיקול עיצובי)

לכל מוצר מצב אחד בלבד:

| מצב פנימי | תנאי | תווית באתר | פעולה ראשית | דף מוצר ו-Google |
|---|---|---|---|---|
| `disponible` | מופיע בקטלוג הקיים של העסק | בלי תווית | **Agregar al pedido** | דף מלא, נכנס לאינדקס |
| `a-confirmar` | מוצר מוכר בענף, אבל העסק עדיין לא אימת ספק, מינימום וטכניקה | **A confirmar** | **Consultar si se puede** | דף מצומצם, `noindex` |
| `concepto` | רעיון מקורי להשראה | **Concepto** | **Quiero algo así** | מוצג בקולקציה. דף מצומצם, `noindex` |

**כללים מחייבים:**

- תווית מופיעה על כל כרטיס, דף, תמונה ראשית ושורה בבקשה. לא רק בהערת שוליים.
- ב-`a-confirmar` וב-`concepto` אין מינימום, זמן, צבעים סופיים או מפרט כעובדה. הטקסט: "Lo consultamos y te confirmamos si se puede hacer, en qué cantidad y con qué técnica."
- אין מחיר לשום מוצר עד שהעסק מספק אותו.
- אין Schema מסוג `Offer`, `availability`, `AggregateRating` או `Review` בלי נתון אמיתי.
- אין לוגואים של לקוחות, המלצות, מספרי לקוחות או שנות ניסיון בלי הוכחה.
- מוצר משנה מצב רק אחרי שמולא טופס האימות בפרק 13.2.

## 1.6 יומן החלטות: מה השתנה ולמה

| החלטה קודמת | החלטה עכשיו | הסיבה |
|---|---|---|
| מותג שחור-לבן, הצבע מגיע מהבגד | שחור, **צהוב** ולבן | בקשה מפורשת שלך |
| פתיחה בקורל עם שורת בגדים ושם קבוצה מוקלד | קמפיין צילום קבוצתי | הכיוון החדש. כלי הקלדת השם **לא נמחק**: הוא עובר לעמוד המוצר ול-`/probador/` |
| בגדים בלבד, בלי דוגמנים, כי דוגמנים נראו AI | דוגמנים חוזרים | בקשה מפורשת שלך. הסיכון מטופל בבקרת האיכות בפרק 4.9 |
| דף בית בלי מוצרים, הכול בתפריט | שורה אחת של **עד 4 מוצרים** | ביקשת "מוצרים נבחרים". הקטלוג המלא נשאר בתפריט, והדף נשאר קצר |
| רק Special Gothic Condensed לכותרות | Expanded למשפטים קצרים, Condensed לארוכים | מדידה: פרק 6.2 |
| כותרת 44–56px בנייד | 32–40px בפונט הרחב | **תיקון טעות שלי.** "personalizadas" נכנסת רק עד 38px במסך 375 |
| "25 unidades por modelo" ככלל מוחלט | "El mínimo **habitual** es de 25" | ציינת שיש חריגים. הטקסט באתר הקיים עדיין מוחלט ויש לעדכן אותו בפיתוח |
| 8 דמויות AI | 10 דמויות | שמונה קולקציות דורשות מגוון גילאים וחזרה בלי שחיקה |
| MVP הכולל קנייה ישירה | השלב הזה הוא **בקשת הצעה בלבד** | אין מחירים מאומתים. הקנייה הישירה נשארת ב-`ARCHITECTURE.md` לשלב מאוחר |

---

# 2. Art Direction

## 2.1 העולם הוויזואלי

יציע שכונתי, מדרגות של בית ספר, מטבח בסוף משמרת, מגרש אחרי משחק. מקומות שבהם אנשים מחכים, חוגגים ועובדים **ביחד**.

**לא** יציע של אוהדים קיצוניים: בלי אבוקות, עימותים, מסכות, סמלים או צבעים של מועדונים אמיתיים.

## 2.2 ארבעה סימנים מזהים

| סימן | איך הוא נראה | איפה | גבול |
|---|---|---|---|
| **La Fila** | שורת אנשים או מוצרים שנחתכת בשני הצדדים, כאילו היא ממשיכה | פתיחות, קולקציות | פעם אחת בעמוד |
| **El Paño** | משטח צהוב מלא מקצה לקצה עם טקסט שחור גדול, כמו בד של דגל | משפט מותג, קריאה לפעולה | עד 2 בעמוד |
| **La Prueba** | תקריב מאקרו של רקמה, תפר או הדפס | עמוד מוצר, טכניקות | תמיד עם שם הטכניקה |
| **El Número** | מספר ענק שנושא מידע אמיתי: כמות, חולצה, שעה | קולקציות, בורר כמות | אף פעם לא קישוט ולא מספור חלקים |

## 2.3 קומפוזיציה

- תמונה אחת שולטת בכל מסך. לא קולאז'.
- טקסט יושב על צהוב, לבן, שחור או על אזור ריק בצילום. לא על פנים או על המוצר.
- אין שכבת כהות על כל הצילום. אם הטקסט לא קריא, משנים את החיתוך או מוציאים את הטקסט החוצה.
- מוצר מסחרי אחיד ושקט. קמפיין משוחרר יותר. לא מערבבים באותה רשת, מלבד תמונת קמפיין אחת ששוברת אותה.

## 2.4 השראה: מה לוקחים ומה לא

| מותג | לוקחים עיקרון | לא לוקחים |
|---|---|---|
| Aimé Leon Dore | ביטחון בתמונה אחת | מראה הספר הפתוח, האווירה הניו-יורקית |
| Stüssy | רשת אחידה ומפרט בד אמיתי | תפריט אנכי וטקסט 10px |
| Kith | לכל קולקציה שם וסיפור | אורך הדף וריבוי הקמפיינים |
| Carhartt WIP | גרפיקה מקורית כתוכן | סגנון האיור |
| Bodega | מעבר מהיר מסיפור למוצר | קרוסלה אוטומטית |
| Palace | סימן אחד שזוכרים | האובייקט התלת-ממדי וההומור |

**ההבדל מכולם:** הם מוכרים מלאי. אצל CustomBrand חייבים להסביר מוקדם שהמוצר נעשה לפי הזמנה.

## 2.5 מה אסור

- אתר שחור עם נגיעות צהובות. זה מראה AI נפוץ. הצהוב הוא **משטח**.
- מעברי צבע, זוהר, זכוכית, צללים רכים, אייקון לכל יתרון, תוויות קטנות מעל כל כותרת.
- טקסט נטוי על מילה אחת, כותרות באותיות גדולות, חיצים דקורטיביים.
- תמונות מאגר, מוצרים מרחפים, רקעי סטודיו צבעוניים אקראיים.

---

# 3. Complete Product Taxonomy

## 3.1 מקרא

**מצב:** `D` = disponible, `V` = a-confirmar, `C` = concepto.

`D` מבוסס על 22 המוצרים שקיימים היום ב-`sitio/contenido.mjs`. **[מאומת מול הקובץ]** יש לאשר שכולם עדיין מיוצרים **[פתוח]**.

**מיקומי מיתוג:** `P` pecho · `E` espalda · `M` manga · `K` capucha · `F` frente · `D` dorso · `L` lateral · `T` total (כל השטח) · `Et` etiqueta · `V` vuelta או visera · `B` borde · `I` interior · `Tp` tapa.

**טכניקות:**

| קוד | שם באתר | מצב |
|---|---|---|
| SER | Serigrafía | מופיעה באתר הקיים |
| DTF | DTF | מופיעה באתר הקיים |
| BOR | Bordado | מופיעה באתר הקיים |
| SUB | Sublimación | מופיעה באתר הקיים |
| PAR | Parche bordado o tejido | parche bordado מופיע לכובעים. השאר לבדיקה |
| VIN | Vinilo textil | לבדיקה |
| TEJ | Tejido jacquard | לבדיקה |
| ETQ | Etiqueta tejida | לבדיקה |
| GRA | Grabado láser | לבדיקה |
| TAM | Tampografía | לבדיקה |
| UV | Impresión UV | לבדיקה |
| BAJ | Bajorrelieve o estampado en caliente | לבדיקה |
| IMP | Impresión digital u offset | לבדיקה |
| ESM | Metal esmaltado | לבדיקה |

הטכניקות בטבלאות הן **אפשרויות מקובלות לסוג המוצר, לא הבטחה**. במוצרי `D`, סימן `?` אומר שהטכניקה לא מופיעה בתוכן הקיים. במוצרי `V` ו-`C` כל הטכניקות דורשות אימות.

**חבילות צילום:**

| קוד | מה מצלמים | מספר |
|---|---|---|
| R1 | ropa: frente, espalda, lado, detalle de tela, detalle de técnica, en modelo | 6 |
| R2 | ropa: frente, espalda, detalle de técnica, en modelo | 4 |
| N1 | chicos, **sin modelo**: frente, espalda, detalle de técnica | 3 |
| G1 | cabeza: frente, tres cuartos, detalle de técnica, puesto | 4 |
| A1 | accesorio textil: frente, dorso, detalle, en uso | 4 |
| O1 | objeto: frente, tres cuartos, detalle de marca, escena | 4 |
| S1 | piezas chicas: grupo de piezas, macro, aplicado | 3 |
| K1 | kit: todo desplegado, armado, detalle | 3 |

## 3.2 Camperas `/camperas-personalizadas/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| CA01 | Campera bomber impermeable | Corte aviador, forro matelaseado y puños tejidos | P E M | BOR, DTF? | D | R1 |
| CA02 | Campera puffer con recorte | Ciré acolchado con canesú en otro color | P E | BOR, DTF? | D | R1 |
| CA03 | Campera ciré liviana | Unisex, forrada y con capucha | P E | BOR, DTF? | D | R1 |
| CA04 | Camperón liso con capucha | Impermeable, liso, con lugar para un logo grande | P E | BOR, DTF? | D | R1 |
| CA05 | Camperón largo con capucha | La versión larga para pasar horas afuera | P E | BOR, DTF? | D | R1 |
| CA06 | Campera rompeviento unisex | Liviana, de secado rápido, en dos colores | P E | BOR, DTF? | D | R1 |
| CA07 | Camperón bitono | Cierre y franjas en un segundo color | P E | BOR, DTF? | D | R1 |
| CA08 | Camperón con recortes de color | Tres colores para seguir los del escudo | P E | BOR, DTF? | D | R1 |
| CA09 | Rompeviento anorak | Medio cierre, bolsillo canguro y espalda libre | P E | BOR, DTF? | D | R1 |
| CA10 | Campera varsity | Cuerpo de paño, mangas en contraste y puños rayados | P E M | BOR, PAR | V | R1 |
| CA11 | Campera coach | Liviana, con broches a presión y cuello camisero | P E | SER, BOR | V | R2 |
| CA12 | Chaleco puffer | Abriga el torso y deja los brazos libres para trabajar | P E | BOR, PAR | V | R2 |
| CA13 | Campera softshell | Tejido elástico para trabajo al aire libre | P E M | BOR, VIN | V | R2 |
| CA14 | Campera de jean con parches | Denim con espalda preparada para parches del grupo | E P | PAR, BOR | V | R2 |
| CA15 | Campera varsity de los nombres | Varsity con todos los nombres del grupo en el forro | I E P | SUB, BOR, PAR | C | R1 |

## 3.3 Buzos `/buzos-personalizados/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| BU01 | Buzo canguro con capucha | El clásico de curso, equipo o grupo | P E M K | SER, DTF, BOR? | D | R1 |
| BU02 | Buzo cuello redondo | Sin capucha, simple y prolijo | P E M | SER, DTF, BOR? | D | R1 |
| BU03 | Buzo largo con capucha | Corte largo y caída suelta | P E | SER, DTF, BOR? | D | R1 |
| BU04 | Buzo con cierre | Capucha y cierre entero, fácil de poner y sacar | P E M | BOR, SER, DTF | V | R1 |
| BU05 | Buzo medio cierre | Cuello alto con cierre corto, para oficina y viaje | P M | BOR, PAR | V | R2 |
| BU06 | Buzo oversize pesado | Hombro caído y tela gruesa | P E M | SER, BOR | V | R1 |
| BU07 | Chaleco tejido de equipo | Sin mangas, con escudo en el pecho y borde en contraste | P | TEJ, BOR | V | R2 |
| BU08 | Buzo lista | Todos los nombres del grupo en la espalda, el tuyo resaltado | E P | SER, DTF | C | R1 |

## 3.4 Remeras y camisas `/remeras-personalizadas/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| RE01 | Remera unisex estampada | Algodón o poliéster, corte relajado | P E M | SER, DTF, SUB | D | R1 |
| RE02 | Remera oversize | Hombro caído y manga amplia | P E | SER, DTF | V | R1 |
| RE03 | Remera manga larga | Con espacio para estampar toda la manga | P E M | SER, DTF | V | R2 |
| RE04 | Chomba piqué | Cuello y botones, para atención al público | P M | BOR, DTF | V | R2 |
| RE05 | Musculosa | Sin mangas, para entrenar o para el verano | P E | SER, DTF, SUB | V | R2 |
| RE06 | Camisa de trabajo | Manga corta o larga, con bolsillo | P E | BOR, PAR | V | R2 |

## 3.5 Deporte `/ropa-deportiva-personalizada/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| DE01 | Camiseta de fútbol | Con escudo, nombre y número propios | T P E M | SUB, VIN | V | R1 |
| DE02 | Short deportivo | A juego con la camiseta | L T | SUB, VIN | V | R2 |
| DE03 | Conjunto deportivo | Campera y pantalón para viajar y precalentar | P E L | BOR, VIN | V | R1 |
| DE04 | Pantalón jogging | Con puño y logo en la pierna | L | SER, BOR, DTF | V | R2 |
| DE05 | Pechera de entrenamiento | Para dividir equipos en la práctica | F D | SER, SUB | V | R2 |
| DE06 | Musculosa de básquet | Con número adelante y atrás | T F D | SUB, VIN | V | R2 |
| DE07 | Camiseta de arquero | Diseño propio para que se distinga del equipo | T E | SUB | V | R2 |
| DE08 | Cinta de capitán | Banda elástica con el escudo y una frase del grupo | F | SUB, TEJ | C | S1 |

## 3.6 Ropa de trabajo `/ropa-de-trabajo-personalizada/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| TR01 | Delantal con pechera | Para cocina, barra o taller | P | BOR, SER, DTF | V | A1 |
| TR02 | Delantal corto | A la cintura, con bolsillos | F | BOR, SER | V | A1 |
| TR03 | Chaleco multibolsillo | Para armado, logística y eventos | P E | BOR, SER | V | R2 |
| TR04 | Pantalón cargo | Resistente, con bolsillos laterales | L | BOR, PAR | V | R2 |
| TR05 | Chaqueta de cocina | Cruzada o recta, con nombre y logo | P M | BOR | V | R2 |
| TR06 | Delantal de turno | Con el nombre de quien lo usa y la hora de su turno | P Et | BOR, ETQ | C | A1 |

## 3.7 Chicos `/camperas-para-chicos/`

בכל הקטגוריה: **צילום מוצר בלבד, בלי דמויות ילדים מ-AI.**

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| CH01 | Rompeviento bomber con corte | Liviano, con canesú blanco | P E | BOR, DTF? | D | N1 |
| CH02 | Rompeviento liso con vivo blanco | Fácil de combinar con el uniforme | P E | BOR, DTF? | D | N1 |
| CH03 | Rompeviento bomber bicolor | Dos colores y cordones en la capucha | P E | BOR, DTF? | D | N1 |
| CH04 | Campera de abrigo para chicos | Interior acolchado y capucha fija | P E | BOR, DTF? | D | N1 |
| CH05 | Camperón bitono matelaseado | Largo, con hombros y capucha blancos | P E | BOR, DTF? | D | N1 |
| CH06 | Campera ciré con sherpa | Ciré por fuera y sherpa por dentro | P E | BOR, DTF? | D | N1 |
| CH07 | Buzo escolar para chicos | Con el escudo del colegio | P E | SER, DTF, BOR | V | N1 |
| CH08 | Remera escolar para chicos | Para educación física y actos | P E | SER, DTF | V | N1 |

## 3.8 Gorras y abrigo `/gorras-y-pilusos-personalizados/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| GO01 | Piluso | Gorro pescador con el logo al frente | F L | BOR, PAR, SUB? | D | G1 |
| GO02 | Gorra con visera | Curva o plana, con cierre ajustable | F L V | BOR, PAR, SER? | D | G1 |
| GO03 | Gorro de lana | Con el logo en la vuelta | V | BOR, PAR? | D | G1 |
| GO04 | Gorra trucker | Frente liso y red atrás | F | BOR, PAR, SUB | V | G1 |
| GO05 | Vincha tejida | Para el frío o para correr | F | TEJ, BOR | V | G1 |
| GO06 | Cuello polar | Abriga el cuello y se guarda en el bolsillo | F B | BOR, ETQ, SUB | V | A1 |
| GO07 | Guantes de abrigo | Con el logo en el dorso | D | BOR, TEJ | V | A1 |
| GO08 | Piluso reversible | Dos diseños en uno: día de partido y día de semana | F I | SUB, BOR | C | G1 |

## 3.9 Medias `/medias-personalizadas/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| ME01 | Medias urbanas | Media caña con diseño tejido | L T | TEJ | V | A1 |
| ME02 | Medias deportivas | Altas, para juego o entrenamiento | L T | TEJ, SUB | V | A1 |
| ME03 | Medias desparejas | Un par con dos diseños que se completan al juntarlas | T | TEJ | C | A1 |

## 3.10 Bolsos y mochilas `/mochilas-y-bolsos-personalizados/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| BO01 | Mochila urbana | Para estudio, trabajo o viaje | F Tp Et | BOR, SER, PAR | V | O1 |
| BO02 | Tote bag | Bolsa de tela para todos los días | F D | SER, DTF, BOR | V | A1 |
| BO03 | Bolso deportivo | Con base firme y correa larga | L Tp | SER, BOR | V | O1 |
| BO04 | Riñonera | Para llevar lo justo en un evento | F | BOR, SER, PAR | V | O1 |
| BO05 | Morral | Cruzado, con solapa para el logo | F | BOR, SER | V | O1 |
| BO06 | Bolsa con cordón | Liviana, para gimnasio o colegio | F D | SER, DTF, SUB | V | A1 |
| BO07 | Funda para notebook | Acolchada, con cierre | F | SER, BOR | V | O1 |
| BO08 | Botinero | Para llevar los botines aparte | F L | SER, BOR | V | O1 |
| BO09 | Neceser | Para viaje, regalo o kit | F Et | SER, BOR, ETQ | V | O1 |
| BO10 | Matera | Bolso para termo, mate y yerba | F Et | BOR, SER, BAJ | V | O1 |
| BO11 | Tote plegable de grupo | Se dobla dentro de su bolsillo con el escudo | F I | SER, SUB | C | A1 |

## 3.11 Hinchada `/banderas-bufandas-y-pins/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| HI01 | Bufanda tejida | Con los colores y el nombre del grupo | T | TEJ | V | A1 |
| HI02 | Bandera | Para la cancha, el acto o la puerta | T | SUB, IMP | V | A1 |
| HI03 | Banderín | Para intercambiar o colgar | T | SUB, BOR | V | O1 |
| HI04 | Parches | Bordados o tejidos, para coser o aplicar | T | PAR | V | S1 |
| HI05 | Pins | De metal, con la forma del logo | T | ESM | V | S1 |
| HI06 | Llavero | De metal, goma o tela | T | ESM, GRA, BOR | V | S1 |
| HI07 | Stickers | Troquelados, sueltos o en plancha | T | IMP | V | S1 |
| HI08 | Almohadón de tribuna | Liviano, con manija, para partidos y recitales | F D | SER, SUB | C | O1 |
| HI09 | Bandera de los nombres | Una bandera donde cada nombre es parte del dibujo | T | SUB | C | A1 |
| HI10 | Parches coleccionables | Uno por año, por viaje o por torneo | T | PAR | C | S1 |

## 3.12 Escritorio y mesa `/merchandising-para-empresas/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| ES01 | Botella térmica | De acero, para agua o café | L | GRA, UV, SER | V | O1 |
| ES02 | Botella deportiva | Liviana, con pico | L | SER, TAM, UV | V | O1 |
| ES03 | Taza de cerámica | Para la oficina o de regalo | L I | SUB, SER | V | O1 |
| ES04 | Vaso térmico | Con tapa, para llevar | L | GRA, UV | V | O1 |
| ES05 | Cuaderno | Tapa dura o blanda | Tp I | BAJ, IMP, SER | V | O1 |
| ES06 | Lapicera | De plástico o metal | L | TAM, GRA, UV | V | S1 |
| ES07 | Lanyard | Cinta para credencial | T | SUB, SER, TEJ | V | S1 |
| ES08 | Credencial | Para equipos, prensa o invitados | T | IMP | V | S1 |
| ES09 | Paraguas | Con el logo en uno o más gajos | F | SER, SUB | V | O1 |
| ES10 | Mouse pad | De tela, con base de goma | T | SUB | V | O1 |
| ES11 | Posavasos | De corcho, cartón o cuero | F | GRA, IMP, BAJ | V | S1 |
| ES12 | Toalla | Para deporte, pileta o regalo | B T | BOR, SUB | V | A1 |
| ES13 | Manta polar | Para la oficina, el sillón o la cancha | B | BOR, ETQ | V | A1 |
| ES14 | Mate | De acero, madera o cerámica | L | GRA, BAJ | V | O1 |
| ES15 | Termo | Para el mate de todos los días | L | GRA, UV | V | O1 |
| ES16 | Mazo de cartas de truco | Naipes con dibujos propios de tu equipo | T Tp | IMP | C | O1 |
| ES17 | Mantel de sobremesa | Mantel estampado con frases que dice siempre el grupo | T | SUB, SER | C | A1 |
| ES18 | Cuaderno de turno | Páginas pensadas para el relevo entre turnos | Tp I | IMP, BAJ | C | O1 |

## 3.13 Kits y regalos `/kits-de-bienvenida/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| KI01 | Kit de bienvenida | Buzo o remera, cuaderno y botella en una caja | T | según cada pieza | V | K1 |
| KI02 | Regalo de fin de año | Abrigo y un objeto útil para cada persona | T | según cada pieza | V | K1 |
| KI03 | Kit de evento | Remera, lanyard, tote y botella | T | según cada pieza | V | K1 |
| KI04 | Kit de aniversario | Una prenda y un pin que marca los años en el equipo | T | BOR, ESM, según pieza | V | K1 |
| KI05 | Kit mate de equipo | Matera, termo y mate con la misma marca | T | GRA, BOR, BAJ | C | K1 |
| KI06 | Kit tercer tiempo | Buzo, toalla, botinero y vaso para después del partido | T | según cada pieza | C | K1 |
| KI07 | Caja de egreso | Buzo, pin, parche y foto del grupo en una caja con los nombres | T | IMP, según pieza | C | K1 |
| KI08 | Kit primer día | Lo que necesita alguien nuevo, ordenado por horas del día | T | según cada pieza | C | K1 |

## 3.14 Eventos y festivales `/merchandising-para-eventos/`

| ID | Nombre | Descripción | Marca | Técnicas posibles | Estado | Fotos |
|---|---|---|---|---|---|---|
| EV01 | Pulsera de tela | Para acceso o de recuerdo | T | TEJ, SUB | V | S1 |
| EV02 | Vaso reutilizable | Para barras y festivales | L | SER, UV | V | O1 |
| EV03 | Bandana | Se usa en el cuello, la muñeca o la mochila | T | SER, SUB | V | A1 |
| EV04 | Poncho de lluvia | Se guarda en su propia bolsa | F D | SER | V | A1 |
| EV05 | Abanico | De tela o papel, para el verano | T | SUB, IMP | V | O1 |
| EV06 | Bandana con la grilla | La programación del festival impresa en la bandana | T | SUB, SER | C | A1 |
| EV07 | Remera de equipo de producción | Rol en la espalda, legible desde lejos | E P | SER, DTF | C | R2 |

## 3.15 התאמה לרשימה שביקשת

| ביקשת | היכן |
|---|---|
| Hoodies, Sweatshirts | BU01–BU06 |
| T-Shirts, Oversized | RE01, RE02 |
| Jackets, Puffer, Bomber, Varsity, Windbreakers | CA04, CA02, CA01, CA10, CA06 |
| Tracksuits, Football Jerseys, Sportswear | DE03, DE01, DE02–DE07 |
| Workwear, Aprons | TR03–TR05, TR01–TR02 |
| Caps, Beanies, Socks, Scarves | GO02, GO03, ME01, HI01 |
| Backpacks, Tote, Duffel, Waist Bags | BO01, BO02, BO03, BO04 |
| Patches, Pins, Flags | HI04, HI05, HI02 |
| Bottles, Mugs, Notebooks, Pens, Lanyards | ES01, ES03, ES05, ES06, ES07 |
| Welcome Kits, Employee Gifts, Promotional | KI01, KI02, HI06–HI07 |
| Graduation, School, Club, Team, Event, Festival | עמודי קהל בפרק 7, KI07, CH07, DE01, KI06, KI03, EV02 |

## 3.16 שדות נתונים לכל מוצר

`id`, `nombre`, `breve`, `slug`, `categoria`, `subcategoria`, `estado`, `descripcion`, `zonas[]`, `tecnicas[{codigo, confirmada}]`, `colores[]`, `talles[]`, `minimo` (ריק עד אימות), `materiales[]`, `medidas`, `fotos[{archivo, toma, color, origen, alt}]`, `colecciones[]`, `usos[]`, `verificadoPor`, `verificadoEl`.

שדה ריק **לא מוצג**. אין "Próximamente" ואין ערך ברירת מחדל.

---

# 4. AI Photography Production Plan

## 4.1 עקרונות

1. **המוצר קבוע, העולם משתנה.** מתחילים מתמונת מוצר ומשנים סביבו.
2. **AI לא מצייר לוגואים או טקסט.** הגרפיקה מתווספת בשלב נפרד מקובץ מקור.
3. **AI לא מתעד תהליך.** צילומי הסדנה, המכונות והעבודות חייבים להיות אמיתיים. תמונת AI של סדנה תרמוז על מתקן שלא קיים.
4. **AI לא מוצג כעבודת לקוח.** הסימון: "Imagen conceptual".
5. אין יצירת תמונות עד אישור מפורש של פיילוט ועלות.

## 4.2 שלושה מקורות לתמונה

| `origen` | מה זה | מותר ל |
|---|---|---|
| `real` | צילום אמיתי של מוצר, עבודה או סדנה | הכול. תמיד עדיף |
| `ia-con-base` | AI על בסיס צילום אמיתי של אותו מוצר | מוצרי `D` |
| `ia-concepto` | AI בלי מוצר פיזי | `V` ו-`C`, תמיד עם תווית |

**בדיקה נדרשת:** באתר הקיים יש 113 צילומים מהאתר הישן. באחד מהם, 173, נמצא סימן מים שנראה של מחולל תמונות, והוא הוסר. **בצילומי GO02 (gorra) ו-GO03 (gorro de lana) נראים סימנים של מותגים זרים, ולכן צריך להחליף אותם לפני פרסום.** צריך לברר מה מקור השאר לפני שמשתמשים בהם כבסיס. **[פתוח]**

## 4.3 הליהוק

עשר דמויות בדיוניות, כולן בוגרות. אסור לבסס אותן על אדם אמיתי, מפורסם או פרטי.

| קוד | שם עבודה | גיל | מבנה וגובה | מראה קבוע | מתאים ל |
|---|---|---|---|---|---|
| T01 | Abril | 22 | רזה, 1.65 | שיער כהה מתולתל עד הכתף, נמשים | La Lista, Esquina |
| T02 | Nahuel | 24 | אתלטי, 1.80 | שיער שחור קצר, עור חום, צלקת קטנה בגבה | Tercer Tiempo, Esquina |
| T03 | Camila | 28 | מלאה, 1.70 | שיער חום חלק אסוף, עגילי חישוק קטנים | Primer Día, Prueba de Sonido |
| T04 | Bruno | 31 | גדול ורחב, 1.86 | זקן מלא, קרחת חלקית | Turno Noche, Tercer Tiempo |
| T05 | Yanina | 35 | בינונית, 1.60 | פוני ושיער שחור ישר, עור חום | Turno Noche, Viento Sur |
| T06 | Tomás | 38 | רזה וגבוה, 1.88 | משקפיים, שיער בהיר מתדלדל | Primer Día, Sobremesa |
| T07 | Lorena | 44 | מלאה, 1.66 | שיער אדמוני קצר, קמטי חיוך | Sobremesa, Tercer Tiempo |
| T08 | Darío | 50 | חסון, 1.74 | שיער אפור קצר, שפם | Turno Noche, Viento Sur |
| T09 | Mirta | 58 | קטנה, 1.55 | שיער אפור גלי, משקפיים עגולים | Sobremesa, Primer Día |
| T10 | Ezequiel | 62 | רזה, 1.76 | שיער לבן, עור שזוף | Sobremesa, Tercer Tiempo |

**גיליון זהות לכל דמות (לפני כל קמפיין):** פנים חזית, שלושה רבעים, פרופיל, גוף מלא חזית, גוף מלא גב. אותו בגד אפור חלק ואותו אור. חמש התמונות האלה הן הרפרנס בכל יצירה.

**כלל גיוון:** בתמונת קבוצה יש לפחות שלושה עשורי גיל, שני מבני גוף שונים בבירור, ונשים וגברים. אף דמות לא מופיעה ביותר משלוש קולקציות כדמות מובילה.

## 4.4 שבעה סוגי צילום

| קוד | סוג | אור | רקע | זווית ועדשה (מראה) | יחס |
|---|---|---|---|---|---|
| F1 | Product | רך ואחיד, צל מגע קצר | `#F2F2F2` | חזיתית, 85mm | 4:5 |
| F2 | Close-up | צידי נמוך שמדגיש תבליט | המוצר ממלא את הפריים | מאקרו 100mm | 1:1 |
| F3 | Studio model | מקור גדול אחד, מילוי עדין | לבן או צהוב `#FFD400` | גובה חזה, 70mm | 4:5 |
| F4 | Street editorial | אור יום או פלאש ישיר בערב | רחוב שכונתי | גובה עיניים, 35mm | 4:5 ו-3:2 |
| F5 | Group campaign | אור טבעי צידי או שעת ערב | מדרגות, מגרש, מדרכה | מעט נמוך, 35mm | 16:9 ו-4:5 |
| F6 | Lifestyle | אור חלון | מטבח, אוטובוס, חצר | תיעודי, 50mm | 4:5 |
| F7 | Corporate object | רך מלמעלה | שולחן אפור, לבן או צהוב | 45 מעלות, 70mm | 4:5 |

**סט זוויות לבגד:** חזית וגב באותו מרחק. צד 90 מעלות. בד מ-10 ס"מ בערך. רקמה עם כיוון חוט גלוי. הדפס עם קצה גלוי.

## 4.5 מקומות

מדרגות בטון, מגרש שכונתי עם גדר, מדרכה עם אריחים, מטבח מקצועי, תחנת אוטובוס בלי מספר קו, חצר בית ספר ריקה, שולחן ארוך בפטיו, חוף אגם פטגוני. בלי Obelisco, Caminito או Bombonera, בלי שלטים קריאים, לוחיות רישוי או מותגים.

## 4.6 נאמנות המוצר

לכל מוצר נכתב "דף נעילה" לפני יצירה:

```
PRODUCTO:   BU01 Buzo canguro con capucha
SILUETA:    hombro normal, largo a la cadera
CONSTRUCCIÓN: capucha de dos paneles, bolsillo canguro único, puños y cintura en rib
CIERRES:    ninguno; cordón redondo con dos ojales
COLOR:      negro (muestra de la foto base)
MARCA:      pecho izquierdo, 8 cm; espalda, 28 cm de ancho [A CONFIRMAR]
NO PUEDE:   cierre frontal, segundo bolsillo, costuras inventadas, cordones dobles
```

מידות המיתוג בדוגמה הן נקודת פתיחה לתמונה בלבד, לא מפרט ייצור. **[פתוח]**

## 4.7 תהליך העבודה

| שלב | מה עושים | יוצא |
|---|---|---|
| 1 | בחירת תמונת בסיס אמיתית וכתיבת דף נעילה | `base` |
| 2 | יצירת המוצר על הדמות **עם שטח מיתוג חלק** | `crudo` |
| 3 | בקרת מבנה (4.9 א) | עובר או נפסל |
| 4 | הוספת גרפיקה מקובץ וקטורי, לפי קפלים, פרספקטיבה ומרקם הטכניקה | `marca` |
| 5 | בקרת גרפיקה ועקביות (4.9 ב, ג) | עובר או נפסל |
| 6 | התאמת צבע מול תמונת הבסיס | `final` |
| 7 | חיתוך נפרד לנייד ולמחשב, דחיסה, טקסט חלופי | קבצי אתר |

**תבנית הנחיה (באנגלית, כי רוב המחוללים מגיבים כך טוב יותר):**

```
[SHOT TYPE F1–F7]. [CHARACTER CODE + reference images].
Wearing [PRODUCT, exact construction from the lock sheet].
Blank garment: no logo, no text, no graphics, no labels.
Setting: [LOCATION]. Light: [LIGHT]. Camera: [ANGLE, LENS].
Natural skin texture, real fabric weight, visible seams, relaxed posture.
Leave [AREA] empty for layout.
Exclude: brand marks, signage, extra zippers, extra pockets, distorted hands.
```

## 4.8 גרפיקה לדוגמה

- לדוגמאות משתמשים בגרפיקה מקורית של CustomBrand או ב-"Tu logo". לא בלוגו של עסק אמיתי.
- שמות מועדונים ובתי ספר בדיוניים נבדקים בחיפוש לפני שימוש. אם קיים ארגון כזה, מחליפים.
- רשימות שמות: שמות פרטיים בלבד, בלי שמות משפחה.
- אותו קובץ גרפי, מידה ומיקום בכל התמונות של אותו מוצר.

## 4.9 בקרת איכות

כל תמונה נבדקת בזום 100%. כישלון אחד בעמודה "פוסל" מבטל את התמונה.

| חלק | בודקים | פוסל |
|---|---|---|
| **א. מבנה** | רוכסן, כיסים, תפרים, שרוולים, כפתורים, רצועות | פרט שאי אפשר לתפור, או שונה מתמונת הבסיס |
| **ב. גרפיקה** | כל אות וסימן, מיקום, גודל, קצוות | אות שגויה, לוגו מומצא, מותג זר |
| **ג. עקביות** | פנים מול גיליון, צבע מול בסיס, חזית מול גב | דמות אחרת, גוון שונה, בגד שונה |
| **ד. אדם** | ידיים, אוזניים, שיניים, מבט, עור | אצבע חריגה, עור פלסטי |
| **ה. פיזיקה** | צל, משקל בד, מגע עם הקרקע | ריחוף, צל בכיוון שונה |
| **ו. אמת** | תווית מצב, מקור, טקסט חלופי | קונספט בלי תווית |

בודק שני עובר על כל תמונת Hero. עד שלושה ניסיונות להנחיה. אחרי זה משנים קומפוזיציה ולא רק מריצים שוב.

## 4.10 שמות קבצים ורישום

`cb_[producto|coleccion]_[toma]_[color]_[personaje]_v[00].ext`

דוגמה: `cb_bu01_f3-frente_negro_t02_v03.webp`

גיליון רישום אחד: קובץ, מקור, מחולל וגרסה, הנחיה, תמונות רפרנס, תאריך, מי אישר, היכן מופיע.

## 4.11 כמויות וסדר

| גל | תוכן | תמונות | תנאי להתחלה |
|---|---|---|---|
| **0. Piloto** | תמונת קבוצה F5, שתי תמונות F3, שתי F1, אחת F2. על BU01 ו-CA09 | 6 | אישור כיוון ועלות |
| **1. Casting** | 10 דמויות × 5 תמונות זהות | 50 | הפיילוט עבר בקרה |
| **2. Lanzamiento** | תמונת Hero לכל אחת מ-3 הקולקציות הראשונות ותמונת קמפיין לכל קטגוריה פעילה | 8 | הליהוק אושר |
| **3. Disponibles** | השלמת חבילות ל-22 המוצרים הקיימים, לפי מה שחסר | עד 108 | בדיקת מקור הצילומים הקיימים |
| **4. Colecciones** | לכל קולקציה: 1 Hero, 3 דוגמנים, 4 מוצר, 2 תקריב | 80, פחות 3 שכבר הופקו | אישור כל קולקציה |
| **5. Resto** | מוצרי V ו-C בלבד, אחרי אימות או החלטה להציגם | עד 371 | פרק 13 |

הקטלוג המלא דורש עד 479 תמונות מוצר. **לא מפיקים את כולן מראש.** מפיקים רק מוצר שהוחלט להציג.

**קבוצות:** 5–9 אנשים בפריים. מעבר לזה הפנים והבגדים נשברים. תחושת קהל גדול נוצרת מחיתוך שולי הפריים.

---

# 5. Collection Concepts

כל הקולקציות הן `concepto`. מוצר `D` בתוך קולקציה שומר על מצבו ונשאר ניתן להזמנה. השם והגרפיקה נבדקים מול סימני מסחר לפני פרסום. **[פתוח]**

## 5.1 La Lista

| | |
|---|---|
| **סיפור** | בארגנטינה, buzo של מסיימים נושא את כל השמות. הקולקציה הופכת את הרשימה לגיבור: אף אחד לא מוביל, כולם כתובים |
| **קהל** | בתי ספר, קורסים, מחזורים, קבוצות לימוד |
| **צבע** | צהוב `#FFD400` שולט, הדפס שחור, פרטים לבנים |
| **מוצרים** | BU08, BU01, CA07, RE01, BO01, HI05, HI04, KI07 |
| **גרפיקה** | עמודת שמות פרטיים בפונט הצר. אצל כל אחד, השם שלו בשחור מלא והשאר בקו מתאר. מספר המחזור ענק בשרוול |
| **דוגמנים** | T01 ו-T02 מובילים. T03 בקבוצה. כולם 18+ |
| **צילום** | F5 על מדרגות, F3 על לבן |
| **Hero** | שבעה אנשים יושבים על מדרגות בטון, הגב למצלמה, אחת מסתובבת. השמות קריאים. נייד: חיתוך אנכי על שלושה גבים |

## 5.2 Tercer Tiempo

| | |
|---|---|
| **סיפור** | הזמן השלישי הוא מה שקורה אחרי השריקה: ספסל, מים, שיחה. בגדים לקבוצה כשהמשחק כבר נגמר |
| **קהל** | מועדונים, ליגות חובבים, צוותים |
| **צבע** | פסים שחור-לבן, צהוב רק במספר ובקו אחד |
| **מוצרים** | CA10, DE01, DE03, ME02, HI01, HI02, BO08, HI08, KI06 |
| **גרפיקה** | סמל מקורי משלוש קשתות (זמן ראשון, שני, שלישי) ומספרים רחבים |
| **דוגמנים** | T02, T04, T07, T10 |
| **צילום** | F5 במגרש בשעת ערב, F2 על תפר ומספר |
| **Hero** | קבוצה מגילים שונים על ספסל לצד הקו, תיקים על הרצפה, צעיף מתוח בין שניים. נייד: שניים והצעיף |

## 5.3 Turno Noche

| | |
|---|---|
| **סיפור** | העיר עובדת גם כשהיא ישנה. ביגוד לאנשים שמסיימים כשאחרים קמים |
| **קהל** | מסעדות, לוגיסטיקה, הפקות, צוותי שירות |
| **צבע** | שחור מלא, לבן, צהוב רק בתווית השעה |
| **מוצרים** | CA04, BU02, TR01, TR06, GO03, ES01, ES18 |
| **גרפיקה** | שעות משמרת "22 a 06" כתווית תפורה. שם העובד בגודל קריא |
| **דוגמנים** | T04, T05, T08 |
| **צילום** | F4 עם פלאש ישיר, F6 במטבח |
| **Hero** | ארבעה אנשים יוצאים מדלת שירות לאור רחוב. מעיל אחד פתוח וחושף סינר. נייד: דמות אחת בגוף מלא והדלת |

## 5.4 Esquina (Streetwear)

| | |
|---|---|
| **סיפור** | כל קבוצה מתחילה בפינת רחוב. הפינה היא המקום שבו מחליטים לאן הולכים |
| **קהל** | מותגים צעירים, להקות, סטודיו, קבוצות חברים |
| **צבע** | לבן ושחור, צהוב כמשטח גב שלם על פריט אחד |
| **מוצרים** | BU06, RE02, CA11, GO04, GO08, BO04, ME01, ME03 |
| **גרפיקה** | שתי מילים שנפגשות בזווית של 90 מעלות סביב תפר הצד, כמו שלטי רחוב. בלי שמות רחובות אמיתיים |
| **דוגמנים** | T01, T02 |
| **צילום** | F4 באור יום קשה, F3 על צהוב |
| **Hero** | חמישה אנשים משני צידי פינת בניין, הגרפיקה ממשיכה מגוף לגוף. נייד: שניים, אחד מכל צד |

## 5.5 Primer Día (Corporate)

| | |
|---|---|
| **סיפור** | היום הראשון בעבודה. לקבל משהו עם השם שלך אומר "חיכינו לך" |
| **קהל** | חברות, סטארטאפים, משאבי אנוש |
| **צבע** | לבן שולט, שחור, צהוב בפנים הקופסה |
| **מוצרים** | KI01, KI08, KI04, BU05, RE04, ES05, ES01, ES07, BO07 |
| **גרפיקה** | לוח זמנים של היום הראשון: "9:00 Café. 10:00 Presentaciones. 13:00 Almuerzo." כל פריט מתאים לשעה |
| **דוגמנים** | T03, T06, T09 |
| **צילום** | F7 מסודר לפי שעות, F6 במשרד קטן |
| **Hero** | קופסה פתוחה על שולחן, בפנים צהוב, שתי ידיים מוציאות buzo. ברקע שלושה עמיתים. נייד: קופסה מלמעלה |

## 5.6 Sobremesa (Lifestyle)

| | |
|---|---|
| **סיפור** | הארוחה נגמרה ואף אחד לא קם. חפצים לשעה הארוכה סביב השולחן |
| **קהל** | משפחות מורחבות, מסעדות, מותגי מזון, מתנות ללקוחות |
| **צבע** | לבן ושחור, צהוב במפה או בכוס אחת |
| **מוצרים** | ES17, ES16, ES14, ES15, ES03, ES11, BO10, KI05, TR01, BU02 |
| **גרפיקה** | משפטים שנאמרים ליד השולחן, בשורות ארוכות סביב שולי המפה: "Uno más y nos vamos." |
| **דוגמנים** | T07, T09, T10, T06 |
| **צילום** | F6 בפטיו באור אחר צהריים, F7 לחפצים |
| **Hero** | שולחן ארוך מלמעלה, ידיים, קלפים, mate, מפה כתובה. נייד: קצה שולחן אנכי |

## 5.7 Prueba de Sonido (Festivales) [תוספת]

| | |
|---|---|
| **סיפור** | שעות לפני שהקהל נכנס, הצוות כבר שם. מרצ'נדייז למי שבונה את האירוע ולמי שיבוא אליו |
| **קהל** | מפיקים, פסטיבלים, להקות, כנסים |
| **צבע** | שחור עם גב צהוב מלא לזיהוי מרחוק |
| **מוצרים** | EV07, EV06, EV01, EV02, EV04, BO02, ES08, GO04 |
| **גרפיקה** | תפקידים בענק על הגב: "Sonido", "Luces", "Prensa". התוכנייה מודפסת על bandana |
| **דוגמנים** | T03, T04, T05 |
| **צילום** | F5 מאחורי במה ריקה, F2 על צמיד |
| **Hero** | שישה גבים צהובים מול במה ריקה, כל אחד עם תפקיד. נייד: שלושה גבים |

## 5.8 Viento Sur (Aire libre) [תוספת]

| | |
|---|---|
| **סיפור** | טיול קבוצתי דרומה: אוטובוס, רוח, תמונה אחת שכולם שומרים |
| **קהל** | טיולי קבוצות, תיירות, מועדוני הליכה, חברות |
| **צבע** | לבן ואפור ניטרלי, מעילים צהובים כנקודת זיהוי |
| **מוצרים** | CA09, CA06, CA05, GO06, GO03, ES15, BO03, HI10 |
| **גרפיקה** | קווי גובה מופשטים ונקודות עצירה בלי מפה אמיתית. parche לכל תחנה |
| **דוגמנים** | T05, T08 |
| **צילום** | F5 באור מעונן, F2 על בד רטוב |
| **Hero** | שבעה אנשים בשורה ברוח, מעילים צהובים, אגם ברקע. נייד: שלושה בשורה |

## 5.9 סדר השקה

1. **La Lista**, **Tercer Tiempo**, **Turno Noche**: אחת לכל קהל מרכזי (בתי ספר, מועדונים, חברות).
2. Primer Día ו-Sobremesa: מרחיבות אל מחוץ לביגוד.
3. Esquina, Prueba de Sonido, Viento Sur.

---

# 6. Design System

## 6.1 Color System

| Token | ערך | שימוש |
|---|---|---|
| `--negro` | `#000000` | טקסט, כפתור ראשי, משטחי ניגוד |
| `--amarillo` | `#FFD400` | משטח מותג, El Paño, מצב נבחר |
| `--amarillo-hover` | `#E6BF00` | hover של כפתור צהוב |
| `--blanco` | `#FFFFFF` | רקע ראשי |
| `--gris-foto` | `#F2F2F2` | רקע מוצר בלבד |
| `--gris-texto` | `#5C5C5C` | טקסט משני |
| `--gris-control` | `#767676` | מסגרת שדות |
| `--gris-linea` | `#D9D9D9` | קווי הפרדה לא חיוניים |
| `--gris-sobre-negro` | `#B8B8B8` | טקסט משני על שחור |
| `--error` | `#B3261E` | שגיאה |
| `--ok` | `#1B6B3A` | הצלחה |

הערך המדויק של הצהוב דורש התאמה ללוגו או לדוגמת דפוס, אם יש. **[פתוח]**

**ניגודיות שנמדדה [מאומת]:**

| צמד | יחס | מותר ל |
|---|---|---|
| שחור על צהוב | 14.67 | כל טקסט |
| שחור על לבן | 21.00 | כל טקסט |
| `#5C5C5C` על לבן | 6.69 | כל טקסט |
| `#5C5C5C` על `#F2F2F2` | 5.97 | כל טקסט |
| `#5C5C5C` על צהוב | 4.67 | עובר בקושי. **על צהוב משתמשים רק בשחור** |
| `#767676` על לבן | 4.54 | מסגרות |
| `#767676` על `#F2F2F2` | 4.06 | מסגרות בלבד, לא טקסט |
| `#B8B8B8` על שחור | 10.59 | כל טקסט |
| `#B3261E` על לבן | 6.54 | שגיאות |
| `#1B6B3A` על לבן | 6.54 | הצלחה |
| **צהוב על לבן** | **1.43** | **אסור** לטקסט, אייקון, מסגרת או מיקוד |

**יחס כללי בעמוד:** לבן כ-60%, שחור כ-20%, צהוב כ-20%. בעמוד מוצר הצהוב יורד לכ-5% כדי שצבע הבגד יוביל. אין מצב כהה.

## 6.2 Typography System

**הבדיקה:** חמש אפשרויות כותרת ושלוש אפשרויות טקסט נטענו בדפדפן עם ñ, á, ü, ¿. הטור "מרבי" הוא הגודל שבו המילה "personalizadas" נכנסת במסך 375 עם שוליים של 16px. **[מאומת]**

| פונט | מרבי | סימנים ספרדיים | התאמה למותג | החלטה |
|---|---|---|---|---|
| **Special Gothic Expanded One** | 38px | תקינים | רחב, כמו כתב על דגל. הכי ייחודי | **כן, למשפטים קצרים** |
| **Special Gothic Condensed One** | 69px | תקינים | כמו כרזת אצטדיון. נותן גודל בנייד | **כן, לכותרות ארוכות** |
| Archivo Black | 42px | תקינים | חזק אבל מוכר, אין לו צר תואם באותו אופי | חלופה ראשונה |
| Archivo (wdth 125, 900) | לא נמדד | תקינים | רחב יותר מ-Special Gothic באותו גודל | לא |
| Space Grotesk 700 | 47px | תקינים | אופי טכנולוגי, נפוץ באתרי סטארטאפ | לא |

| טקסט רץ | גובה x ב-100px | ספרות אחידות | החלטה |
|---|---|---|---|
| **Special Gothic** | 51 | כן, חייבים להפעיל | **כן** |
| Archivo | 53 | כן | חלופה טובה. מעט ברור יותר בקטן |
| Space Grotesk | 49 | כן | לא |

**למה Special Gothic:** שלושה רוחבים מאותה משפחה, טעינה אחת עקבית, ועובד בספרדית. שני קבצים כבר קיימים בפרויקט (32KB ו-23KB). הקובץ הרחב חסר ויתווסף בפיתוח.

**חשוב:** ב-Special Gothic הספרה 1 צרה מאוד. בכל טבלה, כמות או מידה חובה `tabular-nums`.

**תפקידים:**

| תפקיד | פונט | משקל |
|---|---|---|
| Display: משפט מותג, שם קולקציה, מספר | Expanded One | 400 (המשקל היחיד) |
| Heading: קטגוריה, מוצר, כותרת חלק | Condensed One | 400 (המשקל היחיד) |
| טקסט, תפריט, טפסים | Special Gothic | 400 |
| כפתור, תווית שדה, שם מוצר בכרטיס | Special Gothic | 600 |
| הדגשה בטקסט | Special Gothic | 700 |

אין הדגשה מלאכותית (`font-synthesis: none`). Graduate נשאר רק לכיתוב מודפס על בגדים, לא לממשק.

**כלל בחירה:** עד 4 מילים, והמילה הארוכה עד 9 אותיות: Expanded. אחרת: Condensed.

**Responsive Typography:**

| סגנון | 320–599 | 600–1199 | 1200+ | גובה שורה | ריווח |
|---|---|---|---|---|---|
| Display XL | 40 | 72 | 112–128 | 0.95 | -0.01em |
| Display L | 32 | 52 | 72 | 1.0 | -0.01em |
| H1 | 52 | 68 | 88 | 0.95 | 0 |
| H2 | 40 | 48 | 60 | 1.0 | 0 |
| H3 | 28 | 30 | 34 | 1.05 | 0 |
| Lead | 18 | 20 | 21 | 1.45 | 0 |
| Body | 16 | 16 | 17 | 1.5 | 0 |
| Small | 14 | 14 | 14 | 1.4 | 0.005em |

- מתחת ל-14px אין טקסט. שדות טופס 16px לפחות, כדי שאייפון לא יבצע זום.
- במסך 320 מותר ל-H1 לרדת ל-48. אין שבירת מילים באמצע.
- שורת טקסט עד 68 תווים.
- תמיכה בהגדלה ל-200% בלי אובדן תוכן.

## 6.3 Spacing Scale

`4, 8, 12, 16, 24, 32, 48, 64, 96, 128`

| מקום | נייד | מחשב |
|---|---|---|
| שולי עמוד | 16 | 32, ומעל 1440: 48 |
| בין חלקים | 64 | 128 |
| כותרת לתוכן | 24 | 32 |
| בין כרטיסי מוצר | 8 אופקי, 32 אנכי | 16 אופקי, 48 אנכי |
| בתוך El Paño | 48 אנכי | 96 אנכי |

## 6.4 Grid System

| טווח | עמודות | מרווח |
|---|---|---|
| 0–599 | 4 | 8 |
| 600–899 | 8 | 16 |
| 900–1199 | 12 | 16 |
| 1200+ | 12 | 24 |

רוחב תוכן מרבי 1600. תמונות קמפיין יכולות להגיע לקצה המסך. טקסט ארוך: 7 עמודות לכל היותר. פינות: 0 בכל מקום, מלבד דוגמיות צבע עגולות.

## 6.5 Buttons

| סוג | מראה | שימוש |
|---|---|---|
| Primary | רקע שחור, טקסט לבן | פעולה אחת במסך |
| Primary על שחור | רקע צהוב, טקסט שחור | על משטח שחור |
| Secondary | רקע לבן, מסגרת שחורה 1px | פעולה משנית בטופס |
| Link | טקסט עם קו תחתון | כל השאר |

גובה 52 בנייד ו-48 במחשב. ריפוד אופקי 24. לחיצה: `translateY(1px)`. מושבת: רק בזמן שליחה, עם "Preparando…". טקסט הכפתור הוא הפעולה: "Pedir presupuesto", לא "Enviar".

## 6.6 Navigation (מחשב)

```
[CB]  Productos  Colecciones  Para quién  Técnicas  Cómo comprar      Buscar  Mi pedido (2)
```

- גובה 72, רקע לבן, נצמד למעלה.
- **Productos** פותח פאנל ברוחב מלא: טור קבוצות (Ropa, Accesorios, Empresas y eventos), המוצרים של הקבוצה, ותמונה אחת.
- מוצגים בתפריט רק מוצרי `disponible`, ותחתם קישור "Ideas y conceptos". כך התפריט לא מבטיח מה שלא קיים.
- נפתח בלחיצה וב-Enter. נסגר ב-Escape, בלחיצה בחוץ וביציאת מיקוד. מבנה `details` הקיים באתר כבר עושה זאת ואפשר להמשיך איתו.

## 6.7 Product Cards

```
┌──────────────────┐
│ Concepto         │   תווית: רקע צהוב, טקסט שחור, פינה עליונה
│                  │
│     [4:5]        │   רקע #F2F2F2, המוצר תופס 80% מהגובה
│                  │
└──────────────────┘
Buzo canguro           600, 16px, עד 2 שורות
● ● ● ● +3             דוגמיות צבע, רק אם אומתו
Mínimo habitual: 25    14px אפור. רק ב-disponible שאומת
```

- כל הכרטיס הוא קישור אחד. אין מסגרת, צל או כפתור בתוכו.
- אין מחיר. לא כותבים "Consultar precio" על כל כרטיס.
- ב-`a-confirmar` וב-`concepto` השורה האחרונה היא "Consultanos si se puede hacer".

## 6.8 Product Gallery

- **מחשב:** תמונות בטור, 2 בשורה, הראשונה ברוחב מלא. הפרטים נצמדים מימין.
- **נייד:** החלקה עם מונה "2 de 6" וחלק מהתמונה הבאה גלוי. גם כפתורים, לא רק החלקה.
- סדר: frente, en modelo, espalda, detalle de técnica, detalle de tela, lado.
- שינוי צבע מחליף רק תמונות שקיימות באותו צבע. אם אין, נשארים בתמונה וכותבים "Foto en otro color".
- לחיצה פותחת תצוגה גדולה. Escape סוגר ומחזיר מיקוד.

## 6.9 Collection Layouts

| פריסה | מתי |
|---|---|
| **Fila** | תמונה אופקית מלאה, שם מתחתיה. לקולקציה מובילה |
| **Paño** | חצי צהוב עם שם ענק, חצי תמונה. לקולקציה שנייה |
| **Detalle** | תקריב גדול ומוצר קטן לידו. לקולקציה עם חפצים |

בדף אחד לא חוזרים על אותה פריסה פעמיים ברצף.

## 6.10 Forms

- תווית קבועה מעל השדה. placeholder רק לדוגמה.
- שדה: גובה 52, מסגרת `#767676`, רקע לבן. מיקוד: מסגרת שחורה 2px.
- שגיאה מתחת לשדה, עם טקסט ולא רק צבע: "Falta tu nombre para poder responderte."
- בשליחה עוברים לשדה הראשון עם שגיאה. מה שהוקלד לא נמחק.
- סוגי שדה נכונים: `tel`, `email`, `inputmode="numeric"`, `autocomplete`.
- שואלים רק מה שצריך להצעה. שדה לא חובה מסומן "(opcional)".

## 6.11 Mobile Navigation

ראה פרק 10.3.

## 6.12 Animations

| מה | משך | הערה |
|---|---|---|
| hover, לחיצה | 150ms | צבע ו-`transform` בלבד |
| פתיחת תפריט, אקורדיון | 220ms | `opacity` ותזוזה של 8px |
| החלפת תמונה | 200ms | מעבר שקיפות |
| פתיחת דף הבית | 600ms, פעם אחת | המשפט מופיע כשתי שורות שעולות. הטקסט קיים מהרגע הראשון ב-HTML |

עקומה: `cubic-bezier(0.22, 1, 0.36, 1)`. אין אפקט כניסה בכל חלק, parallax, נעילת גלילה, סרט נע או מונה מספרים. ב-`prefers-reduced-motion` הכול מיידי.

## 6.13 Hover States

רק ב-`@media (hover: hover)`. כל מידע שמופיע ב-hover זמין גם בלי.

| רכיב | hover |
|---|---|
| כרטיס מוצר | מעבר לתמונה על דוגמן, אם קיימת. השם מקבל קו תחתון |
| כפתור שחור | רקע צהוב, טקסט שחור |
| כפתור צהוב | `--amarillo-hover` |
| קישור | קו תחתון 2px |
| קולקציה | התמונה גדלה עד 1.02 בתוך מסגרת קבועה |

## 6.14 Accessibility

יעד: WCAG 2.2 רמה AA.

- **מיקוד:** קו חיצוני שחור 3px עם רווח לבן 2px. על שחור: צהוב.
- **מגע:** 44×44 לפחות. 8px בין יעדים.
- **צבע:** תמיד עם שם. "Negro", לא רק עיגול.
- **תוויות מצב:** טקסט, לא רק צבע.
- **מבנה:** H1 אחד, סדר כותרות, `nav`, `main`, קישור דילוג "Ir al contenido".
- **עדכונים:** "Se agregó al pedido" ב-`aria-live="polite"`.
- **טקסט חלופי:** מתאר מוצר, צבע וזווית. תמונת AI מתוארת כ-"Imagen conceptual: …".
- **שפה:** `lang="es-AR"`.

---

# 7. Sitemap

כתובות קיימות **נשמרות**, כי הן נבנו לפי חיפושים. **[מאומת מול LEEME.md]**

```
/                                          Inicio
├── /productos/                            Todos, con filtros                 (existe)
│   ├── /camperas-personalizadas/          (existe)
│   ├── /buzos-personalizados/             (existe)
│   ├── /remeras-personalizadas/           (existe)
│   ├── /gorras-y-pilusos-personalizados/  (existe)
│   ├── /camperas-para-chicos/             (existe)
│   ├── /ropa-deportiva-personalizada/     nueva
│   ├── /ropa-de-trabajo-personalizada/    nueva
│   ├── /medias-personalizadas/            nueva
│   ├── /mochilas-y-bolsos-personalizados/ nueva
│   ├── /banderas-bufandas-y-pins/         nueva
│   ├── /merchandising-para-empresas/      nueva
│   ├── /kits-de-bienvenida/               nueva
│   └── /merchandising-para-eventos/       nueva
├── [ficha de producto]                    se mantiene la URL actual
├── /colecciones/                          nueva
│   └── /colecciones/[la-lista …]/         8 páginas
├── Para quién
│   ├── /indumentaria-para-empresas/       (existe)
│   ├── /camperas-para-clubes/             (existe)
│   ├── /ropa-para-colegios/               (existe)
│   └── /merchandising-para-eventos/       la misma página de la categoría
├── /tecnicas-de-estampado/                (existe) se amplía a Técnicas de personalización
├── /como-comprar/                         (existe)
├── /probador/                             (existe)
├── /pedido/                               (existe) pasa a ser el pedido de presupuesto
├── /nosotros/                             (existe)
├── /preguntas-frecuentes/                 (existe)
├── /contacto/                             (existe)
├── /privacidad/                           nueva, texto a revisar por el negocio
└── 404                                    (existe)
```

**כלל פרסום:** קטגוריה חדשה נכנסת לאינדקס רק כשיש בה לפחות מוצר `disponible` אחד. עד אז היא `noindex`, מופיעה תחת "Ideas y conceptos", ולא ב-sitemap.xml.

ביקשת עמוד משותף "Para clubes y colegios". **ההמלצה היא להשאיר שני עמודים נפרדים**, כי הם כבר קיימים ועונים על חיפושים שונים. בתפריט הם מופיעים זה ליד זה. **[הצעה]**

### תוכן עמודים נוספים

| עמוד | חלקים לפי סדר | כלל |
|---|---|---|
| Sobre nosotros | מי אנחנו, איך עובדים, איפה, צור קשר | רק עובדות שהעסק מספק. בלי צוות או סדנה מ-AI |
| Técnicas | תקריב גדול לכל טכניקה, למה מתאימה, מה המגבלה, על אילו מוצרים | טכניקה לא מאומתת לא מופיעה |
| Para empresas | שימושים, מוצרים מתאימים, Primer Día, איך מבקשים | בלי לוגואים של לקוחות |
| Clubes / Colegios | צבעים וסמל, מוצרים, קולקציה, מידות | בלי סמלים אמיתיים |
| Preguntas frecuentes | הזמנה, מינימום, עיצוב, מידות, תשלום, משלוח | תשובה במשפט הראשון |
| Contacto | WhatsApp, מייל, שעות, Instagram | בלי מפה או כתובת עד אישור |

---

# 8. Homepage Structure

**יעד:** בחמש שניות להבין מה זה, למי, ומה עושים. **אורך יעד במחשב:** כ-5–6 מסכים.

| # | חלק | תוכן | פריסה |
|---|---|---|---|
| 1 | **Hero** | תמונת קבוצה מ-La Lista, משפט מותג, H1, שני כפתורים | תמונה מלאה, משפט על אזור ריק או על פס צהוב מתחת |
| 2 | **Categorías** | Camperas, Buzos, Remeras, Gorras y pilusos, Chicos, ו-"Ideas y conceptos" | רשימת שמות ענקיים. תמונה אחת מתחלפת במחשב |
| 3 | **Colecciones** | שלוש הקולקציות הראשונות | Fila, Paño, Detalle |
| 4 | **Productos elegidos** | 4 מוצרי `disponible` | שורה אחת |
| 5 | **El Taller** | תקריב אחד גדול וארבע טכניקות מאומתות | תמונה 7 עמודות, רשימה 5 |
| 6 | **Para quién** | Empresas, Clubes, Colegios, Eventos | ארבעה קישורים גדולים בשורה, בלי כרטיסים |
| 7 | **Presupuesto** | "Contanos qué tienen en mente" וכפתור | El Paño |
| 8 | **Pie** | ניווט, קשר, שעות | שחור |

**טקסטים [הצעה]:**

- משפט: **Hecho para ir juntos.**
- H1: "Ropa y merchandising personalizado para equipos, empresas y eventos"
- כפתור ראשי: "Pedir presupuesto". קישור: "Ver La Lista"
- שורה מתחת: "El mínimo habitual es de 25 unidades por modelo. Trabajamos solo por mayor."
- חלק 5: "Se nota de cerca"
- חלק 7: "Contanos qué tienen en mente"

**תווית:** אם תמונת הפתיחה מציגה קונספט, "Concepto. Imagen conceptual" מופיע בתוך החלק, קריא.

```
DESKTOP 1440
┌────────────────────────────────────────────────────────────┐
│ CB  Productos  Colecciones  Para quién …      Buscar  Pedido│
├────────────────────────────────────────────────────────────┤
│                                                            │
│   [ FOTO DE GRUPO DE BORDE A BORDE, 16:9, máx. 78vh ]      │
│                                        Concepto            │
├────────────────────────────────────────────────────────────┤
│ AMARILLO                                                   │
│ Hecho para            Ropa y merchandising personalizado…  │
│ ir juntos.            [Pedir presupuesto]  Ver La Lista    │
├────────────────────────────────────────────────────────────┤
│ Camperas                                                   │
│ Buzos                              ┌──────────────┐        │
│ Remeras                            │ foto cambia  │        │
│ Gorras y pilusos                   └──────────────┘        │
└────────────────────────────────────────────────────────────┘
```

הפס הצהוב מתחת לתמונה הוא הפתרון המועדף. הוא מבטיח קריאות בכל צילום ומאפשר להחליף קמפיין בלי לעצב מחדש. ב-1440×900 המשפט והכפתור חייבים להיות גלויים בלי גלילה.

**עד שיש צילום מאושר:** הפתיחה משתמשת בבגדים האמיתיים הקיימים, בשורה (La Fila), על צהוב. לא בתמונה זמנית גנרית.

---

# 9. Category and Product Page Specifications

## 9.1 עמוד קטגוריה

1. נתיב: Inicio / Productos / Buzos
2. H1 ומשפט אחד
3. תתי-קטגוריות כקישורים (לדוגמה: Con capucha, Sin capucha, Con cierre)
4. פילטרים ומספר תוצאות
5. רשת מוצרים. `disponible` תמיד ראשונים
6. אחרי 8 מוצרים: תמונת קמפיין אחת ברוחב מלא עם קישור לקולקציה
7. "Ideas y conceptos": מוצרי V ו-C, בחלק נפרד עם הסבר
8. מדריך בחירה קצר (הטקסטים כבר קיימים ב-`contenido.mjs`)
9. El Paño: בקשת הצעה

**פילטרים:** Uso (empresa, club, colegio, evento), Color, Técnica, Estado. נשמרים בכתובת. נבחרים מוצגים עם אפשרות להסרה. מציגים רק ערך שיש לו תוצאה.

**מצבים:** אין תוצאות: "No encontramos nada con esos filtros. Sacá alguno o contanos qué buscás." עם שני קישורים. בלי טעינה אינסופית. עד 24 מוצרים ואז "Ver más".

| תת-קטגוריות | |
|---|---|
| Camperas | Livianas, De abrigo, Rompevientos, Varsity y coach |
| Buzos | Con capucha, Sin capucha, Con cierre |
| Remeras | Manga corta, Manga larga, Chombas y camisas |
| Deporte | Fútbol, Entrenamiento, Básquet |
| Bolsos | Mochilas, Bolsos, Totes, Chicos y neceseres |
| Escritorio y mesa | Botellas y vasos, Tazas y mate, Papelería, Textiles |

תת-קטגוריה מוצגת רק כשיש בה לפחות שני מוצרים.

## 9.2 עמוד מוצר `disponible`

```
DESKTOP
┌─────────────────────────────────┬──────────────────────────┐
│ [ frente, ancho completo ]      │ Buzo canguro             │
│                                 │ con capucha              │
│ [ en modelo ] [ espalda ]       │ El clásico de curso…     │
│ [ técnica ]   [ tela ]          │ 1 Color      ● ● ● ●     │
│                                 │ 2 Técnica    ○ ○ ○       │
│                                 │ 3 Dónde va   ○ Pecho …   │
│                                 │ 4 Cantidad   25 50 100 + │
│                                 │ [Agregar al pedido]      │
│                                 │ Tabla de medidas         │
└─────────────────────────────────┴──────────────────────────┘
```

| רכיב | התנהגות |
|---|---|
| **Color** | דוגמיות עם שם. כמה צבעים מותרים, כי מותר לערבב |
| **Técnica** | רק מאומתות למוצר. ברירת מחדל: "No sé, recomendame" |
| **Dónde va** | בחירה מרובה: Pecho, Espalda, Manga. איור חזית-גב מסומן |
| **Cantidad** | קפיצות 25, 50, 100 ו-"Otra cantidad". אלה קיצורי דרך, **לא מדרגות מחיר** |
| **מתחת למינימום** | לא חוסם: "El mínimo habitual es de 25. Consultanos por menos." |
| **Talles** | לא חובה בשלב זה. "Después coordinamos los talles" או חלוקה לפי מידה |
| **Probar mi logo** | קישור ל-`/probador/` במוצרים שנתמכים |
| **Agregar al pedido** | מוסיף, מכריז, ומציג "Ver mi pedido" |

**אחרי הבחירה, לפי סדר:** Detalles (הנתונים הקיימים), Tabla de medidas, Cómo se personaliza עם תקריב, En qué colecciones aparece, Combina con (עד 4), Preguntas sobre esta prenda (עד 3).

**טבלת מידות:** רק מידות אמיתיות, בס"מ, עם איור היכן מודדים. עד שיתקבלו: "Te enviamos la tabla de medidas de esta prenda cuando nos escribís." לא טבלה כללית מהאינטרנט.

**מפרט:** הרכב, משקל בד, חומר, מידות. כל שורה מוצגת רק אם אומתה.

## 9.3 עמוד `a-confirmar` ו-`concepto`

גלריה, תווית, שם, תיאור, "Qué se podría personalizar", ההודעה מפרק 1.5 וכפתור לפי המצב. **אין** בורר טכניקה, כמות, צבע, מינימום או מפרט.

## 9.4 עמוד קולקציה

1. תמונת קמפיין ושם ענק
2. הסיפור: עד 80 מילים
3. "Esta colección es un concepto. Las prendas disponibles se pueden pedir hoy con tu logo."
4. **Combinaciones:** שתיים-שלוש תמונות שמציגות פריטים ביחד, עם קישור לכל פריט
5. המוצרים: זמינים, ואז קונספטים
6. תקריב הגרפיקה והסבר קצר
7. "Hacela con los colores de tu grupo" וכפתור הצעה עם שם הקולקציה
8. קולקציה הבאה

## 9.5 תהליך בקשת הצעה

`/pedido/`, שלושה שלבים קצרים בעמוד אחד:

| שלב | שדות |
|---|---|
| **1. Qué quieren hacer** | פריטים שנוספו, עם צבע, כמות, טכניקה ומיקום. ניתן לערוך ולמחוק |
| **2. Para quién** | Nombre, Para qué es (empresa, club, colegio, evento, otro), Fecha en que lo necesitan (opcional), Comentarios (opcional) |
| **3. Revisar y enviar** | סיכום וכפתור "Enviar por WhatsApp" |

- אפשר להתחיל בלי מוצרים: "Todavía no sé qué quiero. Contanos la idea."
- שורת קונספט מסומנת בסיכום ובהודעה: `[CONCEPTO, a confirmar]`.
- **מגבלה טכנית:** קישור WhatsApp מעביר טקסט בלבד. לוגו לא יצורף אוטומטית. הטקסט: "Cuando se abra WhatsApp, adjuntá tu logo en el chat."
- לא כותבים "Pedido enviado", כי האתר לא יודע אם ההודעה נשלחה. כותבים: "Abrimos WhatsApp con tu pedido. Falta que toques Enviar."
- גיבוי: "Copiar el pedido" ושליחה למייל.
- הבקשה נשמרת בדפדפן בלבד. העלאת קבצים ושמירה בשרת שייכות ל-`ARCHITECTURE.md`, מודול Requests.

---

# 10. Mobile and Desktop Specifications

## 10.1 סדר העבודה

מעצבים קודם 375, אחר כך 320, ואז 768, 1120, 1440 ו-1920. בודקים על iPhone Safari ו-Android Chrome אמיתיים לפני אישור.

## 10.2 Mobile Homepage

```
375
┌───────────────────────┐
│ CB        Pedido  Menú│ 60px
├───────────────────────┤
│                       │
│  [ FOTO 4:5 propia,   │
│    no recorte de la   │
│    versión desktop ]  │
│              Concepto │
├───────────────────────┤
│ AMARILLO              │
│ Hecho para            │ Expanded 40
│ ir juntos.            │
│ Ropa y merchandising… │ 18
│ [ Pedir presupuesto ] │ 52px, ancho completo
│ Ver La Lista          │
├───────────────────────┤
│ Camperas              │ Condensed 40, cada fila ≥ 56px
│ Buzos                 │
│ Remeras               │
└───────────────────────┘
```

- תמונת הפתיחה עד 58svh, כדי שתחילת הפס הצהוב תיראה מיד גם במסך נמוך.
- קולקציות זו מתחת לזו, 4:5. לא קרוסלה.
- מוצרים נבחרים: 2×2.
- קטגוריות: רשימת טקסט בלי תמונה מתחלפת.

## 10.3 Mobile Navigation

- כפתור "Menú" עם טקסט. פותח מסך מלא, רקע לבן, הרקע ננעל.
- רמה ראשונה: Productos, Colecciones, Para quién, Técnicas, Cómo comprar, Contacto. Condensed 38, שורה 56.
- Productos נפתח באותו מקום כאקורדיון: קטגוריות ואז מוצרים בשתי עמודות.
- למטה, קבוע: "Pedir presupuesto" ו-WhatsApp.
- סגירה: כפתור "Cerrar" באותו מקום, Escape, כפתור "אחורה" של המכשיר.

## 10.4 Mobile Product Cards

- 2 בשורה, רווח 8. בין 320 ל-339 עדיין 2, עם שם עד 3 שורות.
- תמונה 4:5, שם 15–16px, תווית מצב 14px.
- עד 4 דוגמיות צבע לתצוגה בלבד. הן לא לחיצות, כי הן קטנות מ-44px.
- אין החלקה בתוך כרטיס.

## 10.5 Mobile Product Gallery

- תמונה ראשונה ברוחב מלא 4:5. קצה התמונה הבאה גלוי ב-24px.
- `scroll-snap` טבעי, מונה, וכפתורי קודם/הבא 44px.
- זום בצביטה בתצוגה המלאה. לא חוסמים זום בדפדפן.
- **סרגל קבוע למטה** אחרי שהכפתור הראשי יוצא מהמסך: שם קצר, כמות, "Agregar". מכבד `safe-area-inset-bottom` ולא מסתיר מיקוד.

## 10.6 Mobile Quote Flow

- שלב אחד בכל פעם, עם "Paso 2 de 3".
- מקלדת מתאימה לכל שדה. הכפתור נשאר גלוי מעל המקלדת כשאפשר.
- חזרה לא מוחקת נתונים.
- כמות: שדה מספר עם כפתורי − ו-+ של 48px.
- לפני פתיחת WhatsApp רואים את הטקסט המלא.

## 10.7 Desktop

- פריסה א-סימטרית: 7/5 או 8/4. לא 50/50 חוזר.
- מ-1200: 4 מוצרים בשורה. בין 600 ל-1199: 3.
- מעל 1600 השוליים גדלים, לא הטקסט.
- פרטי מוצר נצמדים בגלילה רק אם הם נכנסים בגובה המסך.

## 10.8 תמונות וביצועים

| תמונה | נייד | מחשב | תקציב לקובץ |
|---|---|---|---|
| Hero | 4:5, רוחב 800 ו-1200 | 16:9, רוחב 1600 ו-2400 | 180KB / 350KB |
| קולקציה | 4:5, 800 | 3:2, 1600 | 140KB / 250KB |
| מוצר | 4:5, 400 ו-800 | 800 ו-1200 | 60KB / 120KB |
| תקריב | 1:1, 800 | 1200 | 160KB |

- AVIF עם WebP כגיבוי. `width` ו-`height` תמיד. `picture` עם חיתוך נפרד.
- Hero בטעינה מיידית, כל השאר ב-`loading="lazy"`.
- **יעדים:** LCP עד 2.5 שניות, INP עד 200ms, CLS עד 0.1.
- שלושה קבצי פונט לכל היותר בדף, מתארחים באתר, `font-display: swap`.
- הדף קריא וניתן לניווט גם בלי JavaScript.

---

# 11. Content Strategy

## 11.1 עקרונות

- כל טקסט בספרדית ארגנטינאית, voseo, sentence case.
- קודם עובדה, אחר כך הסבר.
- מונחים מקומיים: buzo, campera, remera, piluso, chomba, conjunto. לא sudadera, chaqueta, camiseta (מלבד camiseta de fútbol).
- מושגים באנגלית רק אם משתמשים בהם בארגנטינה: puffer, bomber, oversize, tote bag.

## 11.2 מילון ממשק

| מצב | טקסט |
|---|---|
| פעולה ראשית | Pedir presupuesto |
| הוספה | Agregar al pedido |
| אחרי הוספה | Se agregó al pedido |
| לבדיקה | Consultar si se puede |
| קונספט | Quiero algo así |
| בקשה ריקה | Todavía no agregaste nada. Mirá los productos o contanos tu idea. |
| שגיאת שדה | Falta tu nombre para poder responderte. |
| 404 | Esta página no existe. Probá desde Productos. |
| תמונת AI | Imagen conceptual |

## 11.3 SEO

| עמוד | חיפוש מרכזי | מצב |
|---|---|---|
| `/camperas-personalizadas/` | camperas personalizadas | קיים |
| `/buzos-personalizados/` | buzos personalizados | קיים |
| `/remeras-personalizadas/` | remeras personalizadas por mayor | קיים |
| `/gorras-y-pilusos-personalizados/` | gorras personalizadas, pilusos personalizados | קיים |
| `/indumentaria-para-empresas/` | camperas para empresas con logo | קיים |
| `/camperas-para-clubes/` | camperas para clubes deportivos | קיים |
| `/ropa-para-colegios/` | buzos para colegios | קיים |
| עמודים חדשים | מחקר מילות מפתח לפני כתיבה | לביצוע |
| egresados | חיפוש נפוץ. עמוד רק אם העסק מציע זאת | **[פתוח]** |

- כותרת ותיאור ייחודיים לכל דף. `Product` בלי `Offer` עד שיש מחיר.
- `BreadcrumbList` לכל הדפים הפנימיים. `Organization` עם פרטים מאומתים בלבד.
- שינוי כתובת קיימת מחייב הפניה 301.

## 11.4 הוכחות אמון, לפי סדר עדיפות

1. צילומים אמיתיים של עבודות, גם מטלפון.
2. תקריבים אמיתיים של רקמה והדפס.
3. טבלאות מידות אמיתיות.
4. הסבר כן על מגבלות: "Los textos muy chicos no se leen bien bordados."
5. המלצות, רק עם שם ואישור.

מקום שאין לו הוכחה אמיתית **לא מוצג**. לא משאירים אזור ריק ולא ממלאים.

## 11.5 מקור התוכן

מקור אחד לכל נתון. היום זה `sitio/contenido.mjs`. עובדה עסקית (מינימום, שעות, טלפון) נכתבת פעם אחת ונשלפת לכל דף.

---

# 12. Implementation Roadmap

כל שלב מתחיל רק אחרי אישור של הקודם. כל שלב קטן ומלמד נושא אחד.

| שלב | מה עושים | מה לומדים | תנאי סיום |
|---|---|---|---|
| **0. אישור** | אישור המסמך ומענה לשאלות החוסמות | איך קוראים מפרט | המסמך אושר, ול-Q1 ו-Q12 יש תשובה או פתרון זמני מוסכם |
| **1. יסודות** | צבעים, פונטים, ריווח, כפתורים בדף דוגמאות פנימי | Design tokens | ניגודיות וגדלים כמו בפרק 6, תקין ב-320–1920 |
| **2. ניווט ושלד** | כותרת, תפריט, תחתית | ניווט נגיש | מקלדת, Escape, מגע ובלי JavaScript |
| **3. נתונים** | הוספת `estado`, `zonas`, `tecnicas` לתוכן הקיים | מבנה נתונים | 22 המוצרים עוברים בדיקה. קונספט לא יכול להציג מינימום |
| **4. קטגוריה וכרטיס** | רשת, פילטרים, תוויות | תצוגה מנתונים | מצב ריק, סינון בכתובת |
| **5. עמוד מוצר** | גלריה, בחירות, סרגל נייד | טפסים ומצב | שלושת מצבי המוצר |
| **6. בקשת הצעה** | שלושה שלבים, WhatsApp, העתקה | זרימת משתמש | הודעה נכונה, כולל תווית קונספט |
| **7. פיילוט תמונות** | 6 תמונות | בקרת איכות | אישור שלך בזום 100% |
| **8. דף בית וקולקציות** | דף בית ושלוש קולקציות ראשונות | פריסה וסיפור | מבחן שלוש השאלות |
| **9. עמודים נוספים ו-SEO** | טכניקות, קהלים, נתונים מובנים | SEO | בדיקת קישורים, כותרות ו-Schema |
| **10. בדיקות** | טלפונים אמיתיים, נגישות, ביצועים | בדיקות איכות | יעדי 10.8 |
| **11. השקה** | דומיין, אירוח, הפניות | פרסום | אישור מפורש שלך |

שלב 7 יכול לרוץ במקביל לשלבים 3–6. אם הפיילוט נכשל, דף הבית נבנה עם הבגדים האמיתיים (פרק 8) והפיתוח לא נעצר.

**טכנולוגיה [הצעה, דורשת אישור]:** להמשיך עם המחולל הסטטי הקיים ב-`sitio/` לשלב הזה. הוא עובד, מהיר ולא דורש שרת. לעבור ל-Next.js לפי `ARCHITECTURE.md` כשמתחילים לנהל בקשות, לקוחות והזמנות. שמות השדות בפרק 3.16 נבחרו כך שאפשר להעביר אותם.

**Skills [הצעה, לא הותקנו]:** Impeccable בלי הפקודות האוטומטיות, `animate` של Emil Kowalski, ו-web-design-guidelines שכבר מותקן.

### הגדרת "גמור" לכל עמוד

- [ ] תקין ב-320, 375, 768, 1120, 1440, 1920
- [ ] מקלדת, מיקוד גלוי, קורא מסך, זום 200%
- [ ] תוויות מצב נכונות בכל מקום
- [ ] אין עובדה בלי מקור
- [ ] טקסט נקרא על ידי דובר ספרדית ארגנטינאית
- [ ] אין שגיאות Console, אין קישורים שבורים
- [ ] עומד בתקציב התמונות

---

# 13. Open Business Questions

## 13.1 שאלות

| # | שאלה | חוסם את | אם אין תשובה |
|---|---|---|---|
| Q1 | האם כל 22 המוצרים הקיימים עדיין מיוצרים? | שלב 3 | נשארים `disponible` כפי שהם באתר, ולא מתפרסמים לפני אישור |
| Q2 | אילו מוצרים חדשים אפשר לייצר, ואצל מי? | פרסום V | נשארים "A confirmar" |
| Q3 | באילו מוצרים המינימום אינו 25? | שלב 5 | כותבים "mínimo habitual" |
| Q4 | האם "hasta 20 días hábiles" עדיין נכון, ולכל מוצר? | שלב 5 | לא מציגים זמן |
| Q5 | אילו טכניקות נעשות על איזה מוצר? | שלב 5 | רק "No sé, recomendame" |
| Q6 | טבלאות מידות, הרכב ומשקלי בד | שלב 5 | לא מציגים |
| Q7 | מה מקור הצילומים הקיימים, ויש לכם זכויות? | שלב 7 | לא משמשים בסיס ל-AI |
| Q8 | יש צילומים אמיתיים של עבודות או של הייצור? | שלבים 7–9 | חלק El Taller מציג מוצר בלבד |
| Q9 | האם מציעים ביגוד ל-egresados? | SEO | La Lista נשארת קונספט, בלי עמוד ייעודי |
| Q10 | מה חשבון ה-Instagram הנכון? | שלב 2 | לא מוצג |
| Q11 | הדומיין הרצוי | שלב 11 | האתר נשאר מקומי |
| Q12 | יש קובץ וקטורי ללוגו וגוון צהוב מדויק? | שלב 1 | `#FFD400` זמני |
| Q13 | תקציב לתמונות AI ואיזה כלי | שלב 7 | לא מפיקים |
| Q14 | האם תשלום, seña ומשלוח באתר הקיים עדיין נכונים? | שלב 9 | לא מתפרסמים לפני אישור |
| Q15 | האם מותר לציין שהעסק ב-Buenos Aires ואיסוף עם תור? | שלב 9 | לא מוצג |

**חוסמות את תחילת הפיתוח:** Q1 ו-Q12 בלבד, וגם להן יש פתרון זמני.

## 13.2 טופס אימות מוצר

מוצר עובר ל-`disponible` רק כשהכול מלא:

```
Producto / ID:
¿Lo podemos hacer?          sí / no
Proveedor o taller:         (uso interno, no se publica)
Mínimo real:
Colores confirmados:
Talles o medidas:
Material y gramaje:
Técnicas confirmadas y zonas:
Muestra física vista:       sí / no
Foto real disponible:       sí / no
Confirmado por / fecha:
```

---

# 14. Asset Production Checklist

## מותג
- [ ] לוגו וקטורי (שחור, לבן, על צהוב)
- [ ] גוון צהוב מאושר
- [ ] Favicon ותמונת שיתוף
- [ ] קובץ Special Gothic Expanded One עם רישיון

## נתונים
- [ ] אישור 22 המוצרים
- [ ] טפסי אימות למוצרים חדשים
- [ ] טבלאות מידות
- [ ] טבלת טכניקה × מוצר

## צילום אמיתי (בטלפון זה מספיק)
- [ ] 5 עבודות גמורות, עם אישור הלקוח
- [ ] תקריב רקמה, תקריב סריגרפיה, תקריב DTF
- [ ] GO02 ו-GO03 בלי מותגים זרים, להחלפת הצילומים הקיימים
- [ ] ידיים בעבודה או ציוד, אם יש
- [ ] בגד בסיס חלק: BU01 ו-CA09, חזית וגב

## פיילוט AI (6)
- [ ] F5 קבוצה
- [ ] F3 דוגמנית
- [ ] F3 דוגמן
- [ ] F1 מוצר BU01
- [ ] F1 מוצר CA09
- [ ] F2 תקריב

## קולקציות (לכל אחת מ-8)
- [ ] בדיקת שם
- [ ] גרפיקה וקטורית מקורית
- [ ] Hero למחשב ו-Hero נפרד לנייד
- [ ] 3 דוגמנים, 4 מוצר, 2 תקריב
- [ ] סיפור עד 80 מילים, נבדק בידי דובר מקומי

## אתר
- [ ] תמונת קמפיין לכל קטגוריה פעילה
- [ ] איורי מיקום הדפס: חזית, גב, שרוול, כובע, תיק
- [ ] איור מדידת בגד
- [ ] טקסט חלופי לכל תמונה
- [ ] גיליון רישום תמונות

---

# נספח: סיכום מספרי

| | |
|---|---|
| מוצרים בסך הכול | 116 |
| `disponible` | 22 |
| `a-confirmar` | 75 |
| `concepto` | 19 |
| קולקציות | 8 |
| דמויות | 10 |

*סוף המסמך. השלב הבא: אישור, ומענה לשאלות בפרק 13.*

/* Transcriptions of every real document shown on the page, with English and Hebrew translations.
   TR[docId] = {l: language of the original, o: original text, en: English, he: Hebrew, n: {he,en} note on doubtful readings}
   Each new line is a new paragraph; **…** = highlighted. (?) = uncertain reading; […] = illegible, cut off or left out;
   words in [square brackets] are ours. In the handwritten Romanian acts abbreviations are opened and accents normalised; names are as written. */
/* our own notes inside the originals, in Hebrew (shown when the page is in Hebrew) */
window.TR_NOTES = {
 "Sex:": "מין:", "Marital status:": "מצב משפחתי:", "Place of birth:": "מקום לידה:", "Date of birth:": "תאריך לידה:", "Religion:": "דת:", "Persons in family:": "נפשות במשפחה:", "Location:": "מקום:", "Citizenship:": "אזרחות:", "Languages:": "שפות:", "Trade:": "מקצוע:", "Eligible:": "זכאי מתאריך:", "Entered Austria:": "נכנס לאוסטריה:", "Admitted:": "התקבל:",
 "Margin:": "בשוליים:",
 "continues on page 2": "המשך בעמוד 2",
 "signature": "חתימה",
 "signature illegible": "חתימה לא קריאה",
 "left out": "הושמט",
 "initials": "ראשי תיבות",
 "Above – act 383, 3 October 1909:": "למעלה – רישום 383, 3 באוקטובר 1909:",
 "Below – act 284, 23 July 1909:": "למטה – רישום 284, 23 ביולי 1909:",
 "Bottom of the page, another hand:": "בתחתית הדף, ביד אחרת:",
 "Bottom of the page:": "בתחתית הדף:",
 "Margin, a later hand:": "בשוליים, ביד מאוחרת:",
 "Margin, a later note:": "בשוליים, הערה מאוחרת:",
 "Margin, blue ink, a later hand:": "בשוליים, בדיו כחולה, ביד מאוחרת:",
 "profession and marriage struck out": "המילים על מקצוע ונישואים נמחקו",
 "The last line of the weavers' list:": "השורה האחרונה ברשימת האורגים:",
 "The second column; its beginning is outside the close-up:": "הטור השני; תחילתו מחוץ להגדלה:",
 "The second column:": "הטור השני:",
 "the list goes on as in the close-up, down to": "הרשימה נמשכת כמו בהגדלה, עד",
 "On the tab at the edge of the page:": "על הלשונית בשולי הדף:",
 "The end of the tailors' list, continued from the page before – left out here": "סוף רשימת החייטים, מהעמוד הקודם – הושמט כאן",
 
 "in Hebrew letters": "באותיות עבריות",
 "The heading of the list, page 5768:": "כותרת הרשימה, עמוד 5768:",
 "The entry, page 5777, under Covurlui county, men:": "הרישום, עמוד 5777, תחת מחוז קוברלוי, גברים:",
 "1909, act 284:": "1909, רישום 284:",
 "1910, act 715:": "1910, רישום 715:",
 "1911, act 2025:": "1911, רישום 2025:",
 "1913, act 2041:": "1913, רישום 2041:",
 "1913, marriage act 524:": "1913, רישום נישואים 524:",
 "1914, death act 1222:": "1914, רישום פטירה 1222:",
 "1914, birth act 1511:": "1914, רישום לידה 1511:",
 "1915, birth act 1757:": "1915, רישום לידה 1757:",
 "Row | name | occupation | age | street | house no. | certificate": "שורה | שם | מקצוע | גיל | רחוב | מס׳ בית | תעודה",
 "The act continues on the next page, which we do not have.": "התעודה נמשכת בעמוד הבא, שאינו בידינו.",
 "Round stamp:": "חותמת עגולה:",
 "Red stamp:": "חותמת אדומה:",
 "Stamp:": "חותמת:",
 "in pencil:": "בעיפרון:",
 "In pencil:": "בעיפרון:",
 "Handwritten:": "בכתב יד:",
 "handwritten:": "בכתב יד:",
 "widowed": "אלמן",
 "The back of the card is blank.": "גב הכרטיס ריק.",
 "Printed below, Isaiah 56:5:": "מודפס למטה, ישעיהו נ״ו, ה׳:",
 "one child, her son; left out of the transcription": "ילד אחד, בנה; הושמט מהתעתוק",
 "beside it, the clerk's words: \"and the witness …\"": "לידו מילות הפקיד: „והעד …”"
};
(() => {
const T = window.TR = {};

/* ───────── Refael and Rachel ───────── */
T.act1909_383_p1 = {l:'ro',
o:`[Margin:] 383. **Rafail Itic și D-șoara Rasela I. Leibu**
Registru Stării Civile pentru Căsătoriți
Din anul una mie nouă sute nouă luna Octombre în trei zile ora unsprezece ante meridian. Act de căsătorie a Domnului **Rafail Itic** de profesie tinichigiu în etate de două zeci și șase ani, născut în comuna Cudalbi din Județul Covurlui în anul una mie opt sute optzeci și șease și domiciliat în comuna Galați, fiu major al **defunctului Iancu Itic și al Domnei Malca I. Itic** de profesie casnică domiciliată în comuna Galați;
cu D-șoara **Rasela I. Leibu** de profesie casnică în etate de două zeci și patru ani născută în comuna **Podu Turcului** din Județul Tecuci în anul una mie opt sute opt zeci și cinci și domiciliată în comuna Galați, fiică majoră a **defunctului Itic Leibu și al Domnei Ita Leibu** de profesie casnică domiciliată în comuna Galați;
cei de față contractanți ne-au declarat ca s'a facut între D-lor un contract de căsătorie autentificat de Judecătoria Ocolului I Galați sub N° 240 din 29 August anul curent. Actele preliminare sînt: a) Publicațiunile făcute fără opoziție în această comună la ușa casei comunale și a Templului Meseriașilor în ziua de două zeci și una August anul curent; b) Extractul de naștere al viitorului soț înscris în registrele de stare civilă a comunei Cudalbi din Județul Covurlui N° 173 din anul una mie opt sute opt zeci și trei; c) Actul de dovedirea etății viitoarei soții făcut după declarația a doi martori și atestat de acest oficiu la N° 4174 din două zeci și unu August anul curent.
Tuturor acestor acte parafate de Noi și oprite la acest oficiu spre a rămânea alăturate la registrul respectiv precum și articolelor 194, 195 și 196 de sub capitolul șease titlul cinci din codicele civil s'au dat cetire de noi în auzul tuturor celor de față mai înainte arătați. După care contractanții au declarat că voesc a lua în căsătorie unul pe D-șoara [continues on page 2]`,
en:`[Margin:] 383. **Rafail Itic and Miss Rasela I. Leibu**
Civil-status register for marriages
Of the year one thousand nine hundred nine, the month October, on the third day, at eleven o'clock in the morning. Marriage act of Mr. **Rafail Itic**, by profession tinsmith, aged twenty-six, born in the commune of Cudalbi, Covurlui county, in the year one thousand eight hundred eighty-six, and living in the commune of Galați, adult son of **the late Iancu Itic and of Mrs. Malca I. Itic**, housewife, living in the commune of Galați;
with Miss **Rasela I. Leibu**, housewife, aged twenty-four, born in the commune of **Podu Turcului**, Tecuci county, in the year one thousand eight hundred eighty-five, and living in the commune of Galați, adult daughter of **the late Itic Leibu and of Mrs. Ita Leibu**, housewife, living in the commune of Galați.
The contracting parties here present declared to us that a marriage contract was made between them, authenticated by the Court of District I, Galați, under no. 240 of 29 August of this year. The preliminary acts are: a) the banns, published without opposition in this commune at the door of the town hall and of the Craftsmen's Temple [synagogue] on the twenty-first of August of this year; b) the birth extract of the future husband, entered in the civil-status registers of the commune of Cudalbi, Covurlui county, no. 173 of the year one thousand eight hundred eighty-three; c) the act proving the age of the future wife, made on the declaration of two witnesses and attested by this office under no. 4174 of the twenty-first of August of this year.
All these acts, initialled by us and kept at this office to remain attached to the register, as well as articles 194, 195 and 196 of chapter six, title five of the civil code, were read out by us in the hearing of all those present, named above. After which the contracting parties declared that they wish to take in marriage, the one Miss [continues on page 2]`,
he:`[בשוליים:] 383. **רפאיל איטיק והעלמה רסלה י. לייבו**
ספר המרשם האזרחי לנישואים
בשנת אלף תשע מאות ותשע, בחודש אוקטובר, ביום השלישי, בשעה אחת עשרה לפני הצהריים. תעודת נישואים של מר **רפאיל איטיק**, פחח במקצועו, בן עשרים ושש, שנולד בכפר קודלבי שבמחוז קוברלוי בשנת אלף שמונה מאות שמונים ושש ומתגורר בגאלאץ, בן בגיר של **המנוח יאנקו איטיק ושל גברת מלכה י. איטיק**, עקרת בית, המתגוררת בגאלאץ;
עם העלמה **רסלה י. לייבו**, עקרת בית, בת עשרים וארבע, שנולדה ב**פודו טורקולוי** שבמחוז טקוץ׳ בשנת אלף שמונה מאות שמונים וחמש ומתגוררת בגאלאץ, בת בגירה של **המנוח איטיק לייבו ושל גברת איטה לייבו**, עקרת בית, המתגוררת בגאלאץ.
הצדדים הנוכחים הצהירו לפנינו שנערך ביניהם חוזה נישואים, שאושר בבית המשפט של רובע א׳ בגאלאץ, מס׳ 240 מ-29 באוגוסט השנה. המסמכים המוקדמים הם: א) הודעת הנישואים, שפורסמה בלא התנגדות בעיר זו על דלת בית העירייה ועל דלת בית הכנסת של בעלי המלאכה ב-21 באוגוסט השנה; ב) תמצית הלידה של החתן, הרשומה בספרי המרשם של קודלבי, מחוז קוברלוי, מס׳ 173 משנת אלף שמונה מאות שמונים ושלוש; ג) תעודה המוכיחה את גיל הכלה, שנערכה לפי הצהרת שני עדים ואושרה במשרד זה במס׳ 4174 מ-21 באוגוסט השנה.
כל המסמכים האלה, שנחתמו בידינו בראשי תיבות ונשמרו במשרד זה כדי שיצורפו לספר, וכן סעיפים 194, 195 ו-196 מפרק ו׳, כותר ה׳ של החוק האזרחי, נקראו על ידינו בקול באוזני כל הנוכחים שנזכרו לעיל. לאחר מכן הצהירו הצדדים שהם רוצים לשאת זה את זה: האחד את העלמה [המשך בעמוד 2]`,
n:{he:'בגוף התעודה כתוב שרפאל נולד ב-1886, אבל הגיל (26) ותמצית הלידה שהיא מצטטת (מס׳ 173 מ-1883) מראים שזו טעות של הפקיד: הוא נולד ב-1883.', en:'The act says that Refael was born in 1886, but the age it gives (26) and the birth extract it cites (no. 173 of 1883) show that this is the clerk\'s slip: he was born in 1883.'}};

T.act1909_383_p2 = {l:'ro',
o:`**Rasela I. Leibu și alta pe D-lu Rafail Itic** și noi Gheorghe Codreanu ofițerul stării civile comunei Galați am pronunțat în numele legei că contractanții sînt uniți prin căsătorie. Toate cele de mai înainte s'au făcut în public în casa Primăriei în ființa ceruților doi martori și anume: 1) D-l Pagu Florea de profesie liberă în etate de 64 ani domiciliat în strada Călărași N° 10 și 2) D-l Andone Pandele fără profesie în etate de 75 ani domiciliat în strada Română N° 80, și după ce am dat cetire acestui act în auzul tuturor celor de față, soții și martorii am subscris împreună cu toți aceștia.
Soțul: **Itic Rafail**
Soția: **Rasela I. Leibu**
Martori: I. P. Florea; II. A. Pandele
Oficer: G. Codreanu`,
en:`**Rasela I. Leibu, and the other Mr. Rafail Itic**; and we, Gheorghe Codreanu, civil-status officer of the commune of Galați, pronounced in the name of the law that the contracting parties are united by marriage. All the above was done in public in the town hall, in the presence of the two required witnesses, namely: 1) Mr. Pagu Florea, of free profession, aged 64, living at Călărași street 10, and 2) Mr. Andone Pandele, without profession, aged 75, living at Română street 80; and after we read this act out in the hearing of all those present, the spouses and the witnesses, we signed it together with all of them.
Husband: [signed] **Itic Rafail**
Wife: [signed] **Rasela I. Leibu**
Witnesses: [signed] I. P. Florea; II. A. Pandele
Officer: [signed] G. Codreanu`,
he:`**רסלה י. לייבו, והאחרת את מר רפאיל איטיק**; ואנו, גאורגה קודריאנו, פקיד המרשם האזרחי של גאלאץ, הכרזנו בשם החוק שהצדדים מאוחדים בנישואים. כל האמור לעיל נעשה בפומבי בבית העירייה, בנוכחות שני העדים הנדרשים: 1) מר פאגו פלוריה, בעל מקצוע חופשי, בן 64, המתגורר ברחוב קלרשי 10, ו-2) מר אנדונה פנדלה, ללא מקצוע, בן 75, המתגורר ברחוב רומנה 80; ולאחר שקראנו את התעודה הזו באוזני כל הנוכחים, בני הזוג והעדים, חתמנו עליה יחד עם כולם.
הבעל: [חתום] **איטיק רפאיל**
האישה: [חתומה] **רסלה י. לייבו**
העדים: [חתומים] 1. פ. פלוריה; 2. א. פנדלה
הפקיד: [חתום] ג. קודריאנו`};

T.z_m383_margin = {l:'ro', o:`383
Rafail Itic și D-șoara Rasela I. Leibu`, en:`383
Rafail Itic and Miss Rasela I. Leibu
[Nothing else is written in the margin.]`, he:`383
רפאיל איטיק והעלמה רסלה י. לייבו
[שום דבר אחר לא כתוב בשוליים.]`};

T.z_m385_divorce = {l:'ro',
o:`[…] A. Christianovici.
Căsătoria dintre Dl Anastase H. Stavru și Dna Varvara Stavru născută Alecu Cristianovici înscrisă în actul de față sub No. 385 din 4 Octombrie 1909 s'a desfăcut prin sentința de divorț a Trib. Covurlui Secția II No. 5 din 6 Fbrie 1912, trecută în registrele respective ale oficiului stărei civile comunei Galați la No. 26 în ziua de 19 Mai anul 1912. Mențiunea s'a făcut de noi Haralamb Dimitrescu Consilier Comunal și oficer al stărei civile, astăzi […] anul 1912`,
en:`[…] A. Christianovici.
The marriage between Mr. Anastase H. Stavru and Mrs. Varvara Stavru, née Alecu Cristianovici, entered in the present act under no. 385 of 4 October 1909, was dissolved by the divorce judgment of the Covurlui court, section II, no. 5 of 6 February 1912, entered in the registers of the civil-status office of the commune of Galați under no. 26 on 19 May 1912. This note was made by us, Haralamb Dimitrescu, communal councillor and civil-status officer, today […] 1912`,
he:`[…] א. כריסטיאנוביץ׳.
הנישואים בין מר אנסטסה ה. סטברו לגברת ורורה סטברו לבית אלקו כריסטיאנוביץ׳, הרשומים בתעודה זו במס׳ 385 מ-4 באוקטובר 1909, הותרו בפסק הגירושין של בית הדין בקוברלוי, מחלקה ב׳, מס׳ 5 מ-6 בפברואר 1912, שנרשם בספרי המרשם האזרחי של גאלאץ במס׳ 26 ביום 19 במאי 1912. ההערה נרשמה על ידינו, הראלמב דימיטרסקו, חבר מועצת העיר ופקיד המרשם האזרחי, היום […] 1912`};

T.z_brothers1909 = {l:'ro',
o:`[Above – act 383, 3 October 1909:] … Act de căsătorie a Domnului **Rafail Itic** de profesie tinichigiu în etate de două zeci și șase ani născut în comuna Cudalbi din Județul Covurlui în anul una mie opt sute optzeci și șease și domiciliat în comuna Galați **fiu major al defunctului Iancu Itic și al Domnei Malca I. Itic** de profesie casnică domiciliată în comuna Galați; cu D-șoara …
[Below – act 284, 23 July 1909:] … Act de căsătorie a Domnului **Meer-Leib Iticovici** de profesie tinichigiu în etate de două zeci și trei ani născut în comuna Puțeni din Județul Tecuci în anul una mie opt sute optzeci și șease și domiciliat în comuna Galați **fiu major a Defunctului Iancu Iticovici și al Doamnei Malca Iticovici** de profesie casnică domiciliată în Galați; cu Domnișoara Hava-Feighe Moise Brener …`,
en:`[Above – act 383, 3 October 1909:] … Marriage act of Mr. **Rafail Itic**, tinsmith, aged twenty-six, born in the commune of Cudalbi, Covurlui county, in 1886, living in Galați, **adult son of the late Iancu Itic and of Mrs. Malca I. Itic**, housewife, living in Galați; with Miss …
[Below – act 284, 23 July 1909:] … Marriage act of Mr. **Meer-Leib Iticovici**, tinsmith, aged twenty-three, born in the commune of Puțeni, Tecuci county, in 1886, living in Galați, **adult son of the late Iancu Iticovici and of Mrs. Malca Iticovici**, housewife, living in Galați; with Miss Hava-Feighe Moise Brener …`,
he:`[למעלה – רישום 383, 3 באוקטובר 1909:] … תעודת נישואים של מר **רפאיל איטיק**, פחח, בן עשרים ושש, שנולד בכפר קודלבי שבמחוז קוברלוי ב-1886 ומתגורר בגאלאץ, **בן בגיר של המנוח יאנקו איטיק ושל גברת מלכה י. איטיק**, עקרת בית, המתגוררת בגאלאץ; עם העלמה …
[למטה – רישום 284, 23 ביולי 1909:] … תעודת נישואים של מר **מאיר-לייב איטיקוביץ׳**, פחח, בן עשרים ושלוש, שנולד בכפר פוצני שבמחוז טקוץ׳ ב-1886 ומתגורר בגאלאץ, **בן בגיר של המנוח יאנקו איטיקוביץ׳ ושל גברת מלכה איטיקוביץ׳**, עקרת בית, המתגוררת בגאלאץ; עם העלמה חוה-פייגה משה ברנר …`};

T.act1910_1217 = {l:'ro',
o:`[Margin:] **Isac Rafael Itcovici**
Registru Stării Civile pentru Născuți
No. 1217. Din anul una mie nouă sute zece, luna August ziua patrusprezece, la orele opt ante meridiane. Act de nașterea copilului: **Isac**, de sex masculin, născut la douăsprezece ale curentei luni, la orele nouă post meridiane, în orașul Galatz, la casa părinților săi din strada Cojocară No. 55, fiul al D-lui **Rafael Itcovici**, de ani 27, de profesie tinichigiu și al D-nei **Rasela Itcovici**, de ani 26, de profesie casnică, după declarațiunea făcută de către tatăl, care ne-a prezentat copilul.
Martori au fost: D-l Strul Glickman, de ani 39, de profesie tinichigiu, din strada Portului No. 121, și D-l Pagu Florea, de ani 66, de profesie liberă, din strada Poșta Veche No. 77, cunoscuți cu declarantele, cari au subscris acest act, după ce li s'au cetit, împreună cu Noi și cu declarantele.
Constatat după lege de Noi Gheorghe Codreanu Consilier al Comunei Galatz și Ofițer al Stării Civile.
Declarant: **Itcovici Rafail**. Martori: S. Glikman; P. Florea. Ofițer al Stării Civile: G. Codreanu`,
en:`[Margin:] **Isac Rafael Itcovici**
Civil-status register for births
No. 1217. Of the year one thousand nine hundred ten, the month August, the fourteenth day, at eight o'clock in the morning. Birth act of the child **Isac**, of male sex, born on the twelfth of this month, at nine o'clock in the evening, in the town of Galați, in his parents' house in Cojocari street no. 55, son of Mr. **Rafael Itcovici**, aged 27, tinsmith, and of Mrs. **Rasela Itcovici**, aged 26, housewife, on the declaration of the father, who presented the child to us.
The witnesses were: Mr. Strul Glickman, aged 39, tinsmith, of Portului street no. 121, and Mr. Pagu Florea, aged 66, of free profession, of Poșta Veche street no. 77, acquainted with the declarant, who signed this act, after it was read to them, together with us and with the declarant.
Ascertained according to law by us, Gheorghe Codreanu, councillor of the commune of Galați and civil-status officer.
Declarant: [signed] **Itcovici Rafail**. Witnesses: S. Glikman; P. Florea. Civil-status officer: G. Codreanu`,
he:`[בשוליים:] **איסאק רפאל איצקוביץ׳**
ספר המרשם האזרחי ללידות
מס׳ 1217. בשנת אלף תשע מאות ועשר, בחודש אוגוסט, ביום הארבעה עשר, בשעה שמונה בבוקר. תעודת לידה של הילד **איסאק**, ממין זכר, שנולד בשנים עשר בחודש זה, בשעה תשע בערב, בעיר גאלאץ, בבית הוריו ברחוב קוז׳וקארי מס׳ 55, בנם של מר **רפאל איצקוביץ׳**, בן 27, פחח, ושל גברת **רסלה איצקוביץ׳**, בת 26, עקרת בית, לפי הצהרת האב, שהציג לפנינו את הילד.
העדים היו: מר שטרול גליקמן, בן 39, פחח, מרחוב פורטולוי מס׳ 121, ומר פאגו פלוריה, בן 66, בעל מקצוע חופשי, מרחוב פושטה ויקה מס׳ 77, מכריו של המצהיר, שחתמו על תעודה זו, אחרי שנקראה באוזניהם, יחד איתנו ועם המצהיר.
אושר כחוק על ידינו, גאורגה קודריאנו, חבר מועצת העיר גאלאץ ופקיד המרשם האזרחי.
המצהיר: [חתום] **איצקוביץ׳ רפאיל**. העדים: ש. גליקמן; פ. פלוריה. פקיד המרשם: ג. קודריאנו`};

T.act1910_1603 = {l:'ro',
o:`[Margin:] **Isac Rafael Ițcovici**
Registru Stării Civile pentru Morți
No. 1603. Din anul una mie nouă sute zece, luna Decembre ziua douăsprezece, la orele zece jumătate ante meridiane. Act de moarte a copilului **Isac în etate de patru luni fiul legitim al lui Rafael Ițcovici** de profesie tinichigiu și al soției sale **Rașela Ițcovici** de profesie casnică, mort la zece ale curentei luni, la orele zece ante meridiane, în casa din strada Cojocari No. 55.
Martori au fost: D-l Rafael Ițcovici, de ani 27, de profesie tinichigiu, din strada Cojocari No. 55, tatăl copilului defunct, și D-l Costache Eșanu, de ani 67, de profesie funcționar, din strada Română No. 2, din Galatz, cari au subscris împreună cu Noi acest act după ce li s'au cetit.
Cazul morții s'a constatat de Noi prin D-l Medic-verificator Galin care a și liberat certificatul cu No. 1603/1910.
Făcut de Noi, Gheorghe Codreanu consilier al Comunei Galatz și Ofițer al Stării Civile.
Martori: **Rafail Itcovic**; C. Eșanu. Ofițer al Stării Civile: G. Codreanu
[Bottom of the page, another hand:] Pneumonie`,
en:`[Margin:] **Isac Rafael Ițcovici**
Civil-status register for deaths
No. 1603. Of the year one thousand nine hundred ten, the month December, the twelfth day, at half past ten in the morning. Death act of the child **Isac, aged four months, legitimate son of Rafael Ițcovici**, tinsmith, and of his wife **Rașela Ițcovici**, housewife, who died on the tenth of this month, at ten o'clock in the morning, in the house in Cojocari street no. 55.
The witnesses were: Mr. Rafael Ițcovici, aged 27, tinsmith, of Cojocari street no. 55, father of the dead child, and Mr. Costache Eșanu, aged 67, clerk, of Română street no. 2, of Galați, who signed this act together with us after it was read to them.
The death was ascertained by us through the verifying physician, Dr. Galin, who also issued certificate no. 1603/1910.
Done by us, Gheorghe Codreanu, councillor of the commune of Galați and civil-status officer.
Witnesses: [signed] **Rafail Itcovic**; C. Eșanu. Civil-status officer: G. Codreanu
[Bottom of the page, another hand:] Pneumonia`,
he:`[בשוליים:] **איסאק רפאל איצקוביץ׳**
ספר המרשם האזרחי לפטירות
מס׳ 1603. בשנת אלף תשע מאות ועשר, בחודש דצמבר, ביום השנים עשר, בשעה עשר וחצי בבוקר. תעודת פטירה של הילד **איסאק, בן ארבעה חודשים, בנם החוקי של רפאל איצקוביץ׳**, פחח, ושל אשתו **רשלה איצקוביץ׳**, עקרת בית, שמת בעשירי בחודש זה, בשעה עשר בבוקר, בבית ברחוב קוז׳וקארי מס׳ 55.
העדים היו: מר רפאל איצקוביץ׳, בן 27, פחח, מרחוב קוז׳וקארי מס׳ 55, אבי הילד המנוח, ומר קוסטאקה אשאנו, בן 67, פקיד, מרחוב רומנה מס׳ 2 בגאלאץ, שחתמו איתנו על תעודה זו אחרי שנקראה באוזניהם.
המוות נקבע על ידינו באמצעות הרופא המאמת, ד״ר גאלין, שגם הוציא את האישור מס׳ 1603/1910.
נעשה על ידינו, גאורגה קודריאנו, חבר מועצת העיר גאלאץ ופקיד המרשם האזרחי.
העדים: [חתומים] **רפאיל איצקוביץ׳**; ק. אשאנו. פקיד המרשם: ג. קודריאנו
[בתחתית הדף, ביד אחרת:] דלקת ריאות`};

T.act1911_1745 = {l:'ro',
o:`[Margin:] **Iancu Rafael Ițcovici**
Registru Stării Civile pentru Născuți
No. 1745. Din anul una mie nouă sute unsprezece, luna Noembre ziua trei, la orele nouă ante meridiane. Act de nașterea copilului: **Iancu**, de sex masculin, născut la **una ale curentei luni, la orele două ante meridiane**, în orașul Galatz, la casa părinților săi din strada Cojocară No. 55, fiul al D-lui **Rafael Ițcovici**, de ani 28, de profesie tinichigiu și al D-nei **Rasela Ițcovici**, de ani 27, de profesie casnică, după declarațiunea făcută de către tatăl, care ne-a prezentat copilul.
Martori au fost: D-l Andone Pandele, de ani 76, de profesie liberă, din strada Română No. 70, și D-l Pagu Florea, de ani 67, de profesie liberă, din strada Eternitatei No. 13, cunoscuți cu declarantele, cari au subscris acest act, după ce li s'au cetit, împreună cu Noi și cu declarantele.
Constatat după lege de Noi Haralamb Dimitrescu Consilier al Comunei Galatz și Ofițer al Stării Civile.
Declarante: **Rafail Itcovic**. Martori: A. Pandele; P. Florea. Ofițer al Stării Civile: [signature]`,
en:`[Margin:] **Iancu Rafael Ițcovici**
Civil-status register for births
No. 1745. Of the year one thousand nine hundred eleven, the month November, the third day, at nine o'clock in the morning. Birth act of the child **Iancu**, of male sex, born on **the first of this month, at two o'clock in the morning**, in the town of Galați, in his parents' house in Cojocari street no. 55, son of Mr. **Rafael Ițcovici**, aged 28, tinsmith, and of Mrs. **Rasela Ițcovici**, aged 27, housewife, on the declaration of the father, who presented the child to us.
The witnesses were: Mr. Andone Pandele, aged 76, of free profession, of Română street no. 70, and Mr. Pagu Florea, aged 67, of free profession, of Eternității street no. 13, acquainted with the declarant, who signed this act, after it was read to them, together with us and with the declarant.
Ascertained according to law by us, Haralamb Dimitrescu, councillor of the commune of Galați and civil-status officer.
Declarant: [signed] **Rafail Itcovic**. Witnesses: A. Pandele; P. Florea. Civil-status officer: [signature]`,
he:`[בשוליים:] **יאנקו רפאל איצקוביץ׳**
ספר המרשם האזרחי ללידות
מס׳ 1745. בשנת אלף תשע מאות ואחת עשרה, בחודש נובמבר, ביום השלישי, בשעה תשע בבוקר. תעודת לידה של הילד **יאנקו**, ממין זכר, שנולד ב**אחד בחודש זה, בשעה שתיים לפנות בוקר**, בעיר גאלאץ, בבית הוריו ברחוב קוז׳וקארי מס׳ 55, בנם של מר **רפאל איצקוביץ׳**, בן 28, פחח, ושל גברת **רסלה איצקוביץ׳**, בת 27, עקרת בית, לפי הצהרת האב, שהציג לפנינו את הילד.
העדים היו: מר אנדונה פנדלה, בן 76, בעל מקצוע חופשי, מרחוב רומנה מס׳ 70, ומר פאגו פלוריה, בן 67, בעל מקצוע חופשי, מרחוב אטרניטציי מס׳ 13, מכריו של המצהיר, שחתמו על תעודה זו, אחרי שנקראה באוזניהם, יחד איתנו ועם המצהיר.
אושר כחוק על ידינו, הראלמב דימיטרסקו, חבר מועצת העיר גאלאץ ופקיד המרשם האזרחי.
המצהיר: [חתום] **רפאיל איצקוביץ׳**. העדים: א. פנדלה; פ. פלוריה. פקיד המרשם: [חתימה]`};

T.act1913_204 = {l:'ro',
o:`[Margin:] **Avram Rafael Iscovici**
[Margin, a later hand:] Căsătorit cu **Rozica I. Krill** în Municipiul Galați Jud. Covurlui la data de 11 Iunie 1940 act N° 662. 5 Septembrie 1940. Ofițer al St. civile [signature]. Șef serviciu [signature]
Registrul Stării Civile pentru Născuți
ACT DE NAȘTERE No. 204. Noi, Constantin Calmuschi, Consilier al comunei Galați, județul Covurlui, și Ofițer al stării civile, constatăm că înaintea Noastră s'a prezentat D-l **Rafael Iscovici**, în vârstă de 29 ani, de profesiune tinichigiu, domiciliat în județul Covurlui, comuna Galați, strada Cojocară No. 55, care a declarat, în calitate de tată, că, în ziua de **treizeci Ianuarie**, anul una mie nouă sute treisprezece, la orele nouă înainte de amiază, s'a născut un copil de sex masculin, la casa părinților săi, fiu legitim al D-lui Rafael Iscovici, de ani 29, de profesie tinichigiu, și al soției sale **D-na Rașela Iscovici născută Isac Ș. Segal**, de ani 28, de profesie casnică, domiciliați în Galați strada Cojocară N° 55. Copilul fiind înfățișat, i s'a dat prenumele de **Avram**.
Această declarațiune a fost făcută față de martorii: D-l Teodor Dimitriu, de ani 42, de profesiune funcționar, domiciliat în județul Covurlui, comuna Galați, strada Muzicei No. 37, și D-l Costache Eșanu, de ani 70, de profesiune liberă, domiciliat în județul Covurlui, comuna Galați, strada Română No. 2, cari au atestat identitatea declarantului și sinceritatea declarațiunii lui.
După ce i s'a dat cetire, acest act a fost iscălit de Noi, de declarant și de martori. Făcut astăzi, la una Februarie anul una mie nouă sute treisprezece, ora șase după amiază.
Declarant: **Rafail Itcovic**. Martori: T. Dimitriu; C. Eșanu. Ofițer al stării civile: Const. Calmuschi`,
en:`[Margin:] **Avram Rafael Iscovici**
[Margin, a later hand:] Married to **Rozica I. Krill** in the Municipality of Galați, Covurlui county, on 11 June 1940, act no. 662. 5 September 1940. Civil-status officer [signature]. Head of service [signature]
Civil-status register for births
BIRTH ACT no. 204. We, Constantin Calmuschi, councillor of the commune of Galați, Covurlui county, and civil-status officer, certify that before us appeared Mr. **Rafael Iscovici**, aged 29, tinsmith, living in Covurlui county, commune of Galați, Cojocari street no. 55, who declared, as the father, that on **the thirtieth of January** of the year one thousand nine hundred thirteen, at nine o'clock in the morning, a child of male sex was born in his parents' house, legitimate son of Mr. Rafael Iscovici, aged 29, tinsmith, and of his wife **Mrs. Rașela Iscovici, née Isac Ș. Segal**, aged 28, housewife, living in Galați, Cojocari street no. 55. The child was presented and was given the first name **Avram**.
This declaration was made before the witnesses: Mr. Teodor Dimitriu, aged 42, clerk, living in Covurlui county, commune of Galați, Muzicii street no. 37, and Mr. Costache Eșanu, aged 70, of free profession, living in Covurlui county, commune of Galați, Română street no. 2, who attested the declarant's identity and the sincerity of the declaration.
After it was read out, this act was signed by us, by the declarant and by the witnesses. Done today, the first of February of the year one thousand nine hundred thirteen, at six o'clock in the afternoon.
Declarant: [signed] **Rafail Itcovic**. Witnesses: T. Dimitriu; C. Eșanu. Civil-status officer: Const. Calmuschi`,
he:`[בשוליים:] **אברם רפאל איסקוביץ׳**
[בשוליים, ביד מאוחרת:] נישא ל**רוזיקה י. קריל** בעיריית גאלאץ, מחוז קוברלוי, ב-11 ביוני 1940, רישום מס׳ 662. 5 בספטמבר 1940. פקיד המרשם האזרחי [חתימה]. ראש השירות [חתימה]
ספר המרשם האזרחי ללידות
תעודת לידה מס׳ 204. אנו, קונסטנטין קלמוסקי, חבר מועצת העיר גאלאץ, מחוז קוברלוי, ופקיד המרשם האזרחי, מאשרים שהתייצב לפנינו מר **רפאל איסקוביץ׳**, בן 29, פחח, המתגורר במחוז קוברלוי, גאלאץ, רחוב קוז׳וקארי מס׳ 55, והצהיר, כאב, שביום **שלושים בינואר** שנת אלף תשע מאות ושלוש עשרה, בשעה תשע לפני הצהריים, נולד ילד ממין זכר בבית הוריו, בנם החוקי של מר רפאל איסקוביץ׳, בן 29, פחח, ושל אשתו **גברת רשלה איסקוביץ׳ לבית איסאק ש. סגל**, בת 28, עקרת בית, המתגוררים בגאלאץ, רחוב קוז׳וקארי מס׳ 55. הילד הוצג לפנינו וניתן לו השם הפרטי **אברם**.
ההצהרה נמסרה בפני העדים: מר תאודור דימיטריו, בן 42, פקיד, המתגורר במחוז קוברלוי, גאלאץ, רחוב מוזיצ׳יי מס׳ 37, ומר קוסטאקה אשאנו, בן 70, בעל מקצוע חופשי, המתגורר במחוז קוברלוי, גאלאץ, רחוב רומנה מס׳ 2, שאישרו את זהות המצהיר ואת כנות הצהרתו.
לאחר שנקראה בקול, נחתמה תעודה זו בידינו, בידי המצהיר ובידי העדים. נעשה היום, אחד בפברואר שנת אלף תשע מאות ושלוש עשרה, בשעה שש אחרי הצהריים.
המצהיר: [חתום] **רפאיל איצקוביץ׳**. העדים: ת. דימיטריו; ק. אשאנו. פקיד המרשם: קונסט׳ קלמוסקי`};
T.z_avram_margin = {l:'ro',
o:`Căsătorit cu **Rozica I. Krill** în Municipiul Galați Jud. Covurlui la data de 11 Iunie 1940 act N° 662. 5 Septembrie 1940. Ofițer al St. civile [signature]`,
en:`Married to **Rozica I. Krill** in the Municipality of Galați, Covurlui county, on 11 June 1940, act no. 662. 5 September 1940. Civil-status officer [signature]`,
he:`נישא ל**רוזיקה י. קריל** בעיריית גאלאץ, מחוז קוברלוי, ב-11 ביוני 1940, רישום מס׳ 662. 5 בספטמבר 1940. פקיד המרשם האזרחי [חתימה]`};
T.z_avram_mother = {l:'ro',
o:`… fiu legitim al D-lui Rafael Iscovici, de ani 29, de profesie tinichigiu, și al soției sale **D-na Rașela Iscovici născută Isac Ș. Segal**, de ani 28, de profesie casnică, domiciliați …`,
en:`… legitimate son of Mr. Rafael Iscovici, aged 29, tinsmith, and of his wife **Mrs. Rașela Iscovici, née Isac Ș. Segal**, aged 28, housewife, living …`,
he:`… בנם החוקי של מר רפאל איסקוביץ׳, בן 29, פחח, ושל אשתו **גברת רשלה איסקוביץ׳ לבית איסאק ש. סגל**, בת 28, עקרת בית, המתגוררים …`};

T.act1915_186 = {l:'ro',
o:`[Margin:] 186. **Pascu Rafael Ițcovici**
[Margin, a later note:] Persoana a cărei naștere este înscrisă în actul de față, a încetat din viață în ziua de **20 Februarie** a.c. după cum se constată din actul de moarte înscris în registrele stărei civile Comunei Galați N° 289 din 21 Februarie 1916. Făcut această mențiune de noi Grigore Guțu Consilier Comunal și ofițer stărei civile Comunei Galați, azi 22 Februarie 1916. Ofițer: Gr. Guțu
Registrul Stării Civile pentru Nașteri
ACT DE NAȘTERE. Din anul una mie nouă sute cinci-spre-zece, luna Februarie în trei zile, orele trei jumătate post m. În ziua de **una ale curentei luni**, orele opt ante meridiane s'a născut la casa părinților săi, un copil de sex masculin căruia i s'a dat prenumele de **Pascu** numele de familie fiind Ițcovici, fiul leg. al D-lui **Rafael Ițcovici** de 32 ani, de profesie tinichigiu și a D-nei **Rasela Ițcovici născută Șloim Ițic** de 32 ani, de profesie casnică, ambii domiciliați în Galați, strada **Principesa Maria N° 55**, nașterea ne-a fost declarată de tatăl care ne-a înfățoșat copilul.
Această declarațiune a fost făcută în prezența martorilor: D-l **Leib Ițcovici** de 30 ani, de profesie tinichigiu domiciliat în Galați, strada Traian No. 42 și D-l Teodor Dimitriu de 44 ani, de profesie funcționar domiciliat în Galați, strada Muzicei No. 37, cari după ce li s'au cetit actul, l'au subscris împreună cu declarantele și cu noi D. A. Țaranu Consilier Comunal și Ofițer al stărei civile comunei Galați, Județul Covurlui.
Declarant: **Rafail Itcovici**. Martori: **Leip Itcovici**; T. Dimitriu. Ofițer al stărei civile: [signature]`,
en:`[Margin:] 186. **Pascu Rafael Ițcovici**
[Margin, a later note:] The person whose birth is entered in this act died on **20 February** of this year, as shown by the death act entered in the civil-status registers of the commune of Galați, no. 289 of 21 February 1916. This note was made by us, Grigore Guțu, communal councillor and civil-status officer of the commune of Galați, today 22 February 1916. Officer: Gr. Guțu
Civil-status register for births
BIRTH ACT. Of the year one thousand nine hundred fifteen, the month February, on the third day, at half past three in the afternoon. On **the first of this month**, at eight o'clock in the morning, there was born in his parents' house a child of male sex, who was given the first name **Pascu**, the family name being Ițcovici, legitimate son of Mr. **Rafael Ițcovici**, aged 32, tinsmith, and of Mrs. **Rasela Ițcovici, née Șloim Ițic**, aged 32, housewife, both living in Galați, **Principesa Maria street no. 55**; the birth was declared to us by the father, who presented the child to us.
This declaration was made in the presence of the witnesses: Mr. **Leib Ițcovici**, aged 30, tinsmith, living in Galați, Traian street no. 42, and Mr. Teodor Dimitriu, aged 44, clerk, living in Galați, Muzicii street no. 37, who, after the act was read to them, signed it together with the declarant and with us, D. A. Țaranu, communal councillor and civil-status officer of the commune of Galați, Covurlui county.
Declarant: [signed] **Rafail Itcovici**. Witnesses: [signed] **Leip Itcovici**; T. Dimitriu. Civil-status officer: [signature]`,
he:`[בשוליים:] 186. **פסקו רפאל איצקוביץ׳**
[בשוליים, הערה מאוחרת:] האדם שלידתו רשומה בתעודה זו הלך לעולמו ביום **20 בפברואר** השנה, כפי שעולה מתעודת הפטירה הרשומה בספרי המרשם האזרחי של גאלאץ, מס׳ 289 מ-21 בפברואר 1916. ההערה נרשמה על ידינו, גריגורה גוצו, חבר מועצת העיר ופקיד המרשם האזרחי של גאלאץ, היום 22 בפברואר 1916. הפקיד: גר׳ גוצו
ספר המרשם האזרחי ללידות
תעודת לידה. בשנת אלף תשע מאות וחמש עשרה, בחודש פברואר, ביום השלישי, בשעה שלוש וחצי אחרי הצהריים. ב**אחד בחודש זה**, בשעה שמונה בבוקר, נולד בבית הוריו ילד ממין זכר, שניתן לו השם הפרטי **פסקו**, ושם משפחתו איצקוביץ׳, בנם החוקי של מר **רפאל איצקוביץ׳**, בן 32, פחח, ושל גברת **רסלה איצקוביץ׳ לבית שלוים איציק**, בת 32, עקרת בית, המתגוררים שניהם בגאלאץ, **רחוב פרינצ׳יפסה מריה מס׳ 55**; על הלידה הצהיר לפנינו האב, שהציג לפנינו את הילד.
ההצהרה נמסרה בנוכחות העדים: מר **לייב איצקוביץ׳**, בן 30, פחח, המתגורר בגאלאץ, רחוב טראיאן מס׳ 42, ומר תאודור דימיטריו, בן 44, פקיד, המתגורר בגאלאץ, רחוב מוזיצ׳יי מס׳ 37, שחתמו על התעודה, אחרי שנקראה באוזניהם, יחד עם המצהיר ואיתנו, ד. א. צראנו, חבר מועצת העיר ופקיד המרשם האזרחי של גאלאץ, מחוז קוברלוי.
המצהיר: [חתום] **רפאיל איצקוביץ׳**. העדים: [חתומים] **לייפ איצקוביץ׳**; ת. דימיטריו. פקיד המרשם: [חתימה]`};
T.z_pascu_parents = {l:'ro',
o:`… orele opt ante meridiane s'a născut la casa părinților săi, un copil de sex masculin căruia i s'a dat prenumele de Pascu numele de familie fiind Ițcovici, fiul leg. al D-lui **Rafael Ițcovici** de 32 ani, de profesie tinichigiu și a D-nei **Rasela Ițcovici născută Șloim Ițic** de 32 ani, de profesie casnică, ambii domiciliați în Galați, strada Principesa Maria N° 55 …`,
en:`… at eight o'clock in the morning there was born in his parents' house a child of male sex, who was given the first name Pascu, the family name being Ițcovici, legitimate son of Mr. **Rafael Ițcovici**, aged 32, tinsmith, and of Mrs. **Rasela Ițcovici, née Șloim Ițic**, aged 32, housewife, both living in Galați, Principesa Maria street no. 55 …`,
he:`… בשעה שמונה בבוקר נולד בבית הוריו ילד ממין זכר, שניתן לו השם הפרטי פסקו, ושם משפחתו איצקוביץ׳, בנם החוקי של מר **רפאל איצקוביץ׳**, בן 32, פחח, ושל גברת **רסלה איצקוביץ׳ לבית שלוים איציק**, בת 32, עקרת בית, המתגוררים שניהם בגאלאץ, רחוב פרינצ׳יפסה מריה מס׳ 55 …`};
T.z_pascu_witness = {l:'ro',
o:`… ambii domiciliați în Galați, strada Principesa Maria N° 55, nașterea ne-a fost declarată de tatăl care ne-a înfățoșat copilul. Această declarațiune a fost făcută în prezența martorilor: D-l **Leib Ițcovici** de 30 ani, de profesie tini[chigiu] …`,
en:`… both living in Galați, Principesa Maria street no. 55; the birth was declared to us by the father, who presented the child to us. This declaration was made in the presence of the witnesses: Mr. **Leib Ițcovici**, aged 30, tin[smith] …`,
he:`… המתגוררים שניהם בגאלאץ, רחוב פרינצ׳יפסה מריה מס׳ 55; על הלידה הצהיר לפנינו האב, שהציג לפנינו את הילד. ההצהרה נמסרה בנוכחות העדים: מר **לייב איצקוביץ׳**, בן 30, פח[ח] …`};
T.z_pascu_death = {l:'ro',
o:`Persoana a cărei naștere este înscrisă în actul de față, a încetat din viață în ziua de **20 Februarie** a.c. după cum se constată din actul de moarte înscris în registrele stărei civile Comunei Galați N° 289 din 21 Februarie 1916. Făcut această mențiune de noi Grigore Guțu Consilier Comunal și ofițer stărei civile Comunei Galați, azi 22 Februarie 1916. Ofițer: Gr. Guțu`,
en:`The person whose birth is entered in this act died on **20 February** of this year, as shown by the death act entered in the civil-status registers of the commune of Galați, no. 289 of 21 February 1916. This note was made by us, Grigore Guțu, communal councillor and civil-status officer of the commune of Galați, today 22 February 1916. Officer: Gr. Guțu`,
he:`האדם שלידתו רשומה בתעודה זו הלך לעולמו ביום **20 בפברואר** השנה, כפי שעולה מתעודת הפטירה הרשומה בספרי המרשם האזרחי של גאלאץ, מס׳ 289 מ-21 בפברואר 1916. ההערה נרשמה על ידינו, גריגורה גוצו, חבר מועצת העיר ופקיד המרשם האזרחי של גאלאץ, היום 22 בפברואר 1916. הפקיד: גר׳ גוצו`};

T.act1916_289 = {l:'ro',
o:`[Margin:] 289. **Pascal Rafael Ițcovici**
Registrul Stării Civile pentru Morți
ACT DE MOARTE. Din anul una mie nouă sute șease-spre-zece, luna Februarie în două zeci una zile, ora zece înainte amiazi. În ziua de **două zeci Februarie** anul curent la orele șease înainte amiazi, a încetat din viață la casa din strada Principesa Maria No. 55, D-l **Pascal R. Ițcovici** în vârstă de un an [profession and marriage struck out], domiciliat în comuna Galați județul Covurlui strada Principesa Maria No. 55, născut în comuna Galați județul Covurlui **din părinți Rafael și Rașela Ițcovici**.
Moartea a fost verificată de noi și de Domnul Medic verificator A. Romanescu care a și liberat certificatul No. 289 din două zeci una Februarie anul curent.
Această declarațiune ne-a fost făcută de următorii martori: D-l Rafael Ițcovici de ani 33 de profesie tinichigiu domiciliat în comuna Galați județul Covurlui strada Principesa Maria No. 55; și D-l Andone Pandeli de ani 82 de profesie liberă domiciliat în comuna Galați județul Covurlui strada Română No. 70, care după ce li l'am cetit acest act l'au subscris împreună cu noi Grigore Guțu Consilier Comunal și Ofițer, Stărei Civile, Comunei Galați, Județul Covurlui.
Martori: **Rafail Itcovici**; A. Pandele. Ofițer al stărei civile: Gr. Guțu
[Bottom of the page:] Broncho Pneumonie`,
en:`[Margin:] 289. **Pascal Rafael Ițcovici**
Civil-status register for deaths
DEATH ACT. Of the year one thousand nine hundred sixteen, the month February, on the twenty-first day, at ten o'clock in the morning. On **the twentieth of February** of this year, at six o'clock in the morning, there died in the house in Principesa Maria street no. 55 Mr. **Pascal R. Ițcovici**, aged one year [profession and marriage struck out], living in the commune of Galați, Covurlui county, Principesa Maria street no. 55, born in the commune of Galați, Covurlui county, **of the parents Rafael and Rașela Ițcovici**.
The death was verified by us and by the verifying physician A. Romanescu, who also issued certificate no. 289 of the twenty-first of February of this year.
This declaration was made to us by the following witnesses: Mr. Rafael Ițcovici, aged 33, tinsmith, living in the commune of Galați, Covurlui county, Principesa Maria street no. 55; and Mr. Andone Pandeli, aged 82, of free profession, living in the commune of Galați, Covurlui county, Română street no. 70, who, after we read this act to them, signed it together with us, Grigore Guțu, communal councillor and civil-status officer of the commune of Galați, Covurlui county.
Witnesses: [signed] **Rafail Itcovici**; A. Pandele. Civil-status officer: Gr. Guțu
[Bottom of the page:] Bronchopneumonia`,
he:`[בשוליים:] 289. **פסקל רפאל איצקוביץ׳**
ספר המרשם האזרחי לפטירות
תעודת פטירה. בשנת אלף תשע מאות ושש עשרה, בחודש פברואר, ביום העשרים ואחד, בשעה עשר לפני הצהריים. ביום **עשרים בפברואר** השנה, בשעה שש בבוקר, הלך לעולמו בבית ברחוב פרינצ׳יפסה מריה מס׳ 55 מר **פסקל ר. איצקוביץ׳**, בן שנה אחת [המילים על מקצוע ונישואים נמחקו], המתגורר בגאלאץ, מחוז קוברלוי, רחוב פרינצ׳יפסה מריה מס׳ 55, שנולד בגאלאץ, מחוז קוברלוי, **להורים רפאל ורשלה איצקוביץ׳**.
המוות אומת על ידינו ועל ידי הרופא המאמת א. רומנסקו, שגם הוציא את האישור מס׳ 289 מעשרים ואחד בפברואר השנה.
ההצהרה נמסרה לנו על ידי העדים האלה: מר רפאל איצקוביץ׳, בן 33, פחח, המתגורר בגאלאץ, מחוז קוברלוי, רחוב פרינצ׳יפסה מריה מס׳ 55; ומר אנדונה פנדלי, בן 82, בעל מקצוע חופשי, המתגורר בגאלאץ, מחוז קוברלוי, רחוב רומנה מס׳ 70, שחתמו על תעודה זו, אחרי שקראנו אותה באוזניהם, יחד איתנו, גריגורה גוצו, חבר מועצת העיר ופקיד המרשם האזרחי של גאלאץ, מחוז קוברלוי.
העדים: [חתומים] **רפאיל איצקוביץ׳**; א. פנדלה. פקיד המרשם: גר׳ גוצו
[בתחתית הדף:] דלקת סימפונות וריאות`};
T.z_pascu1916_parents = {l:'ro',
o:`[Margin:] 289. Pascal Rafael Ițcovici
ACT DE MOARTE. Din anul una mie nouă sute șease-spre-zece, luna Februarie în două zeci una zile, ora zece înainte amiazi. În ziua de două zeci Februarie anul curent la orele șease înainte amiazi, a încetat din viață la casa din strada Principesa Maria No. 55, D-l Pascal R. Ițcovici în vârstă de un an, domiciliat în comuna Galați județul Covurlui strada Principesa Maria No. 55, născut în comuna Galați județul Covurlui **din părinți Rafael și Rașela Ițcovici**.`,
en:`[Margin:] 289. Pascal Rafael Ițcovici
DEATH ACT. Of the year one thousand nine hundred sixteen, the month February, on the twenty-first day, at ten o'clock in the morning. On the twentieth of February of this year, at six o'clock in the morning, there died in the house in Principesa Maria street no. 55 Mr. Pascal R. Ițcovici, aged one year, living in the commune of Galați, Covurlui county, Principesa Maria street no. 55, born in the commune of Galați, Covurlui county, **of the parents Rafael and Rașela Ițcovici**.`,
he:`[בשוליים:] 289. פסקל רפאל איצקוביץ׳
תעודת פטירה. בשנת אלף תשע מאות ושש עשרה, בחודש פברואר, ביום העשרים ואחד, בשעה עשר לפני הצהריים. ביום עשרים בפברואר השנה, בשעה שש בבוקר, הלך לעולמו בבית ברחוב פרינצ׳יפסה מריה מס׳ 55 מר פסקל ר. איצקוביץ׳, בן שנה אחת, המתגורר בגאלאץ, מחוז קוברלוי, רחוב פרינצ׳יפסה מריה מס׳ 55, שנולד בגאלאץ, מחוז קוברלוי, **להורים רפאל ורשלה איצקוביץ׳**.`};

/* ───────── the Galați directory, 1936–1938 ───────── */
T.dir1936_refael = {l:'ro', op:1,
o:`[The last line of the weavers' list:] Zabianu Avram, Frumoasă 29
**TINICHIGII**
Abramovici Strul, Columb 3
Abramovici Smil, Tecuci
Aizig Avram, Tecuci 51
Aizercovici Ozias, Minervei 57
Angheluță Ion, Sf. Sofia
Aristide Gh., Brâncoveanu 1
Arnas Iancu, Traian 79
Bachman Alex, Macedon 8
Blaunstein Hiller, Pcip. Maria 92
Boldoiu Beniamin, Traian 27
Bren Iosef, Lascăr-Catargiu 1
Buhoci Avram, Știrbei Vodă 26
Camil Ferentz, Română 13
Camil Iosef, Română 13
Caner Iosef, Română 13
Caranga Ioan, Mazepa 41
Kesler David, Pcip. Maria 64
Kesler Adolf, Căzărmii 152
[The second column; its beginning is outside the close-up:]
Licman Pincu, Brașoveni 1
Goldenberg L., Macedon
Goldenberg Moise, Pas. Lirei 5
Goldenberg Solomon, P. Maria
Goldenmacher M., Traian 64
Goldrifrie Aron, Brașoveni 46
Gresoiu Dumitru, Militară 90
Grinberg Saul, Traian 52
Grinberg Strul, Movilei
Grunberg Osias, Pastramă
Gustin Solomon, Th. Thenea 32
Hasnag Iancu Traian 68
Helman Aron,
Hristea Ioan, Eminescu 35
Husaru Aurel, Zorilor 8
Hugomanu Vasile, Zorilor 8
Ion Ghiță, Berheci 11
Ionescu Nicu, Traian 75
**Ițicovici Rafael, Pr. Maria 55**
Lazarovici Iancu
Lazăr Gh., Eroilor 2
Leopold L. Independeniei 16
[On the tab at the edge of the page:] JUDEȚUL`,
en:`**TINSMITHS**
[A list of names, each with a street and house number. The family's line:]
**Ițicovici Rafael, Pr[incipesa] Maria [street] 55**
[On the tab at the edge of the page:] THE COUNTY [an index tab: that is where the part about the county begins]`,
he:`**פחחים**
[רשימת שמות, ולצד כל שם הרחוב ומספר הבית. השורה של המשפחה:]
**איציקוביץ׳ רפאל, [רחוב] פרינצ׳יפסה מריה 55**
[על הלשונית בשולי הדף:] המחוז [לשונית אינדקס: שם מתחיל החלק של הספר על המחוז]`,
n:{he:'השמות מועתקים כפי שהודפסו, כולל טעויות הדפוס שבמקור.', en:'The names are copied as printed, including the misprints of the original.'}};

T.dir1936_page23 = {l:'ro',
o:`23
[The end of the tailors' list, continued from the page before – left out here]
TECH. DENTARI: Ladislau Benedek, Brașoveni 75; Zilberman Michel, Independ. 5
ȚESĂTORI: Apostolide M., V. Poenaru 18; Diman M. Meer Onik, Dom. 139; Zabianu Avram, Frumoasă 29
**TINICHIGII:** Abramovici Strul, Columb 3 … [the list goes on as in the close-up, down to] Kesler Adolf, Căzărmii 152
[The second column:]
Kesler Helman, Traian 67
Kiriac Atanasiu, Columb
Kivu Marovici, Instrucției 3
Costache Dumitru, Căzărmii 20
Cohn Davi, Brăilei 80
Cozig Solomon, Română 32
Coreni David, Balaban 31
Crisov Ionel, Apolon 20
Dumitru Costache, Căzărmii 20
Dolinger Moise, Tecuci 101
Dumitru Costică, Viitorului 6
Dumitru Costică, Garibaldi 2
Dumitru Ștefan, Pcip. Maria
Elias Marcu, Muzicei
Hebstein Haim, Independen. 19
Ferfel Maier, Serei 34
Florea Vultur, Sf. Spiridon
Frantz Zeiden, Gr. Veche 72
Frantz Frieden, Gr. Veche
Geiger Ozias, Română 7
Garifald Ștefan, Ariei 16
Gagel Sia, Română 3
George H., Trompetei
Gelendoff Iancu, Brăilei 153(?)
Gilfeld Solomon, Th. Thenea 46
Ghiță Ioan, Berheci
Licman Pincu, Brașoveni 1 … [the list goes on as in the close-up, down to] Ionescu Nicu, Traian 75
**Ițicovici Rafael, Pr. Maria 55**
Lazarovici Iancu
Lazăr Gh., Eroilor 2
Leopold L. Independeniei 16`,
en:`[Page] 23
[The end of the list continued from the page before – left out here]
DENTAL TECHNICIANS: Ladislau Benedek, Brașoveni 75; Zilberman Michel, Independ[enței] 5
WEAVERS: Apostolide M., V. Poenaru 18; Diman M. Meer Onik, Dom[nească] 139; Zabianu Avram, Frumoasă 29
**TINSMITHS:** [66 names, each with a street and house number, from Abramovici Strul to Leopold L.; among them, fourth from the end:]
**Ițicovici Rafael, Pr[incipesa] Maria [street] 55**`,
he:`[עמוד] 23
[סוף הרשימה מהעמוד הקודם – הושמט כאן]
טכנאי שיניים: לדיסלאו בנדק, ברשובן 75; זילברמן מישל, אינדפנדנציי 5
אורגים: אפוסטולידה מ., ו. פוינארו 18; דימן מ. מאיר אוניק, דומניאסקה 139; זביאנו אברם, פרומואסה 29
**פחחים:** [66 שמות, ולצד כל שם הרחוב ומספר הבית, מאברמוביץ׳ שטרול עד לאופולד ל.; ביניהם, רביעי מהסוף:]
**איציקוביץ׳ רפאל, [רחוב] פרינצ׳יפסה מריה 55**`,
n:{he:'השורות שדילגנו עליהן כאן מועתקות במלואן ליד ההגדלה.', en:'The lines skipped here are copied in full beside the close-up.'}};

T.dir1936_title = {l:'ro',
o:`**ANUARUL GENERAL AL ORAȘULUI GALAȚI ȘI AL JUDEȚULUI COVURLUI**
EDIȚIA 1936-1938
Alcătuit și redactat de RADU VOLBURA, Directorul ziarului „Ecoul” Galați
cu o prefață de d-nul Dr. DRAGANESCU-BRATEȘ, Directorul Băncii Naționale Galați
Reproducerea textelor cât și a fotografiilor rezervate autorului.
Anuarul executat în atelierele ziarului „Ecoul” Galați, Col. Boyle 11`,
en:`**GENERAL YEARBOOK OF THE CITY OF GALAȚI AND OF COVURLUI COUNTY**
EDITION 1936-1938
Compiled and edited by RADU VOLBURA, director of the newspaper "Ecoul", Galați
with a preface by Dr. DRAGANESCU-BRATEȘ, director of the National Bank, Galați
Reproduction of the texts and photographs is reserved to the author.
The yearbook was printed in the workshops of the newspaper "Ecoul", Galați, Col. Boyle [street] 11`,
he:`**השנתון הכללי של העיר גאלאץ ושל מחוז קוברלוי**
מהדורת 1936-1938
חיבר וערך ראדו וולבורה, מנהל העיתון „אקואול”, גאלאץ
עם הקדמה מאת ד״ר דרגנסקו-ברטש, מנהל הבנק הלאומי בגאלאץ
זכויות ההעתקה של הטקסטים והתצלומים שמורות למחבר.
השנתון הודפס בבית המלאכה של העיתון „אקואול”, גאלאץ, רחוב קולונל בויל 11`};

/* ───────── Iancu Ițcovici, 1893 ───────── */
T.act1893_1543 = {l:'ro',
o:`[Margin:] 1543. **Iancu Ițcovici**
Registru Stărei Civile pentru Morți
Din anul Una mie opt sute noue ḑeci și trei luna octomvrie în opt ora Unsprezece dimineața, act de moartea Domnului **Iancu Ițcovici** de religie Israelită de patru ḑeci ani de profesie Comersant, fiu a D-lui Ițcovici, **căsătorit cu Domna Malca**, a murit ieri la ora **două spre ḑece ḑiua** în casa din strada **Traian No 178**, cuartalul al patrulea.
Marturi au fost D-lu Moisi Con Israilit de 35 ani de profesie Rotar domiciliat la Un loc, și D-lu Meerŭ Țaitler Israilit de 69 ani de profesie Croitor domiciliat Strada Roșiori, carii au subsemnat presentul act după ce li s'au cetit și după ce am Constatat moartea noi însine Primarul Comunii Galați însoțit de Domnulu Verificator morților care au Constatat cazul morții, marturii neștiin carte au pus degitile.
Martur I: a Moisi Con — II: a Meerŭ Țaitler. Primar [signature]
[Bottom of the page, another hand:] A murit d. **Tubercul. Pulmon.** Dr. Galin(?)`,
en:`[Margin:] 1543. **Iancu Ițcovici**
Civil-status register for deaths
Of the year one thousand eight hundred ninety-three, the month October, on the eighth, at eleven o'clock in the morning, act of the death of Mr. **Iancu Ițcovici**, of the Israelite religion, aged forty, a merchant, son of Mr. Ițcovici, **married to Mrs. Malca**; he died yesterday at **twelve o'clock noon** in the house in **Traian street no. 178**, fourth quarter.
The witnesses were Mr. Moisi Con, Israelite, aged 35, wheelwright, living at the same place, and Mr. Meer Țaitler, Israelite, aged 69, tailor, living in Roșiori street, who signed this act after it was read to them and after we ourselves, the mayor of the commune of Galați, ascertained the death, accompanied by the verifier of deaths, who established the case; the witnesses, not knowing how to write, put their fingers.
Witness I: Moisi Con [his mark] — II: Meer Țaitler [his mark]. Mayor [signature]
[Bottom of the page, another hand:] Died of **pulmonary tubercul[osis]**. Dr. Galin(?)`,
he:`[בשוליים:] 1543. **יאנקו איצקוביץ׳**
ספר המרשם האזרחי לפטירות
בשנת אלף שמונה מאות תשעים ושלוש, בחודש אוקטובר, בשמיני בו, בשעה אחת עשרה בבוקר, תעודת פטירתו של מר **יאנקו איצקוביץ׳**, בן דת ישראל, בן ארבעים, סוחר, בנו של מר איצקוביץ׳, **נשוי לגברת מלכה**; הוא מת אתמול בשעה **שתים עשרה בצהרי היום** בבית ב**רחוב טראיאן מס׳ 178**, הרובע הרביעי.
העדים היו מר משה כהן, יהודי, בן 35, גלגלן, המתגורר באותו מקום, ומר מאיר טייטלר, יהודי, בן 69, חייט, המתגורר ברחוב רושיורי, שחתמו על תעודה זו אחרי שנקראה באוזניהם ואחרי שקבענו את המוות אנו עצמנו, ראש העיר גאלאץ, בליווי מאמת הפטירות, שאישר את מקרה המוות; העדים, שאינם יודעים קרוא וכתוב, הטביעו את אצבעותיהם.
עד א׳: משה כהן [סימנו] — ב׳: מאיר טייטלר [סימנו]. ראש העיר [חתימה]
[בתחתית הדף, ביד אחרת:] מת מ**שחפת הריאות**. ד״ר גאלין(?)`,
n:{he:'„două spre ḑece ḑiua” פירושו „שתים עשרה ביום”. בגרסה קודמת של הדף כתבנו בטעות „שתיים לפנות בוקר”.', en:'"două spre ḑece ḑiua" means "twelve in the daytime". An earlier version of this page wrongly said "two in the morning".'}};

T.act1896_904 = {l:'ro',
o:`[Margin:] 904. **Isac Ițcovici**
Registru Stărei Civile pentru Morți
Din anul Una mie opt sute noue ḑeci și șase luna Iulie în Una ora nouă și jumătate dimineața, act de moartea D-lui **Isac Ițcovici** de religie mosaică de 80 optḑeci ani de profesie Casap, **căsătorit cu D-na Ghitla**, au murit ieri la ora Unspreḑece dimineața în casa din strada Râpii(?) N° fără, quartalul al doilea.
Marturi au fost D-l Moisi Buruhovici de religie mosaică de 56 ani de profesie Birjar domiciliat strada Israilită N° 8(?) quartalul al patrulea, și D-l Mihel Hehteru de religie mosaică de 73 ani de profesie Cismar domiciliat strada piața cerealilor quartalul al patrulea, carii au subsemnat presentul act după ce li s'au cetitu și după ce am Constatat moartea noi însine Costin Vârlan oficierul stării Civile a Comunii Galaț însoțit de Domnu medicul Verificator morților care au constatat cazul morții, marturii au pusu degitile nu știu carte.
Marturu I: Moisi Buruhovici — II: Mihel Hehteru. Oficier: C. Vârlan
[Bottom of the page, another hand:] A murit d'Atheromatosa(?) arter. Dr. [signature]`,
en:`[Margin:] 904. **Isac Ițcovici**
Civil-status register for deaths
Of the year one thousand eight hundred ninety-six, the month July, on the first, at half past nine in the morning, act of the death of Mr. **Isac Ițcovici**, of the Mosaic religion, aged eighty, butcher, **married to Mrs. Ghitla**; he died yesterday at eleven o'clock in the morning in the house in Râpii(?) street, no number, second quarter.
The witnesses were Mr. Moisi Buruhovici, of the Mosaic religion, aged 56, coachman, living in Israilită street no. 8(?), fourth quarter, and Mr. Mihel Hehteru, of the Mosaic religion, aged 73, bootmaker, living in Piața Cerealilor street, fourth quarter, who signed this act after it was read to them and after we ourselves, Costin Vârlan, civil-status officer of the commune of Galați, ascertained the death, accompanied by the physician who verifies deaths, who established the case; the witnesses put their fingers, not knowing how to write.
Witness I: Moisi Buruhovici — II: Mihel Hehteru [their marks]. Officer: C. Vârlan
[Bottom of the page, another hand:] Died of atheromatosis(?) of the arter[ies]. Dr. [signature]`,
he:`[בשוליים:] 904. **איסאק איצקוביץ׳**
ספר המרשם האזרחי לפטירות
בשנת אלף שמונה מאות תשעים ושש, בחודש יולי, באחד בו, בשעה תשע וחצי בבוקר, תעודת פטירתו של מר **איסאק איצקוביץ׳**, בן דת משה, בן שמונים, קצב, **נשוי לגברת גיטלה**; הוא מת אתמול בשעה אחת עשרה בבוקר בבית ברחוב רפיי(?), ללא מספר, הרובע השני.
העדים היו מר משה בורוכוביץ׳, בן דת משה, בן 56, עגלון, המתגורר ברחוב ישראליטה מס׳ 8(?), הרובע הרביעי, ומר מיכל הכטר, בן דת משה, בן 73, סנדלר, המתגורר ברחוב פיאצה צ׳ריאלילור, הרובע הרביעי, שחתמו על תעודה זו אחרי שנקראה באוזניהם ואחרי שקבענו את המוות אנו עצמנו, קוסטין וירלן, פקיד המרשם האזרחי של גאלאץ, בליווי הרופא מאמת הפטירות, שאישר את מקרה המוות; העדים הטביעו את אצבעותיהם, כי אינם יודעים קרוא וכתוב.
עד א׳: משה בורוכוביץ׳ — ב׳: מיכל הכטר [סימניהם]. הפקיד: ק. וירלן
[בתחתית הדף, ביד אחרת:] מת מטרשת(?) העורקים. ד״ר [חתימה]`};

/* ───────── Leib, Fani and their sons ───────── */
T.act1889_938 = {l:'ro',
o:`[Margin:] 938. **Hava Feighe Moise Brener**
Registru Starei Civile pentru Născuți
Din anul una mie opt sute opt deci și noue, luna Iulie în dece, ora cinci post meridiane, ziua luni. Act de nascerea copilei **Hava Feighe** de secsul femenin născută în Galatz la **opt Iulie** ora două spre dece meridiane, în casa din strada Cojocara N° 65 quartalul al patrulea, fiica legitimă a D-lui **Moise Brener** de religie mosaică în etate de trei deci și cinci ani, de profesie comersant, și a D-nei **Sura Malca născută Cosman(?)** de religie mosaică, în etate de trei deci și doi ani, după declarația făcută de tatăl care ne a înfățișat copila.
Marturi sunt D-lu Simha Herșcovici de religie mosaică, în etate de 67 ani, de profesie croitor, domiciliat în strada Serei N° 22 quartalul al patrulea, și D-lu Burăh sin Herșcu, de religie mosaică, în etate de 90 ani de profesie muncitor domiciliat în strada Tecuciu N° fără quartalul al treilea, cunoscuți cu declarantele, carii au subsemnat presentul act după ce li s'au cetit împreună cu noi și cu declarantele, constatat după lege de noi Primarul Comunei Galatz.
Declarante: **משה ברענער**. Martor I: x Simha Herșcovici; II: x Burăh sin Herșcu. Primar [signature]`,
en:`[Margin:] 938. **Hava Feighe Moise Brener**
Civil-status register for births
Of the year one thousand eight hundred eighty-nine, the month July, on the tenth, at five o'clock in the afternoon, Monday. Birth act of the child **Hava Feighe**, of female sex, born in Galați on **the eighth of July** at twelve noon, in the house in Cojocari street no. 65, fourth quarter, legitimate daughter of Mr. **Moise Brener**, of the Mosaic religion, aged thirty-five, merchant, and of Mrs. **Sura Malca, née Cosman(?)**, of the Mosaic religion, aged thirty-two, on the declaration of the father, who presented the child to us.
The witnesses are Mr. Simha Herșcovici, of the Mosaic religion, aged 67, tailor, living in Serei street no. 22, fourth quarter, and Mr. Burăh son of Herșcu, of the Mosaic religion, aged 90, labourer, living in Tecuci street, no number, third quarter, acquainted with the declarant, who signed this act, after it was read to them, together with us and with the declarant; ascertained according to law by us, the mayor of the commune of Galați.
Declarant: [signed in Hebrew letters] **Moshe Brener**. Witness I: x Simha Herșcovici; II: x Burăh son of Herșcu [their marks]. Mayor [signature]`,
he:`[בשוליים:] 938. **חוה פייגה משה ברנר**
ספר המרשם האזרחי ללידות
בשנת אלף שמונה מאות שמונים ותשע, בחודש יולי, בעשירי בו, בשעה חמש אחרי הצהריים, יום שני. תעודת לידה של הילדה **חוה פייגה**, ממין נקבה, שנולדה בגאלאץ ב**שמונה ביולי** בשעה שתים עשרה בצהריים, בבית ברחוב קוז׳וקארי מס׳ 65, הרובע הרביעי, בתם החוקית של מר **משה ברנר**, בן דת משה, בן שלושים וחמש, סוחר, ושל גברת **שרה מלכה לבית קוסמן(?)**, בת דת משה, בת שלושים ושתיים, לפי הצהרת האב, שהציג לפנינו את הילדה.
העדים הם מר שמחה הרשקוביץ׳, בן דת משה, בן 67, חייט, המתגורר ברחוב סריי מס׳ 22, הרובע הרביעי, ומר בורך בן הרשקו, בן דת משה, בן 90, פועל, המתגורר ברחוב טקוץ׳, ללא מספר, הרובע השלישי, מכריו של המצהיר, שחתמו על תעודה זו, אחרי שנקראה באוזניהם, יחד איתנו ועם המצהיר; אושר כחוק על ידינו, ראש העיר גאלאץ.
המצהיר: [חתום באותיות עבריות] **משה ברענער**. עד א׳: x שמחה הרשקוביץ׳; ב׳: x בורך בן הרשקו [סימניהם]. ראש העיר [חתימה]`};
T.z_brener_sig = {l:'ro', o:`Declarante: **משה ברענער**
Martor I: x Simha Herșcovici`, en:`Declarant: [signed in Hebrew letters] **Moshe Brener**
Witness I: x Simha Herșcovici [his mark]`, he:`המצהיר: **משה ברענער**
עד א׳: x שמחה הרשקוביץ׳ [סימנו]`};

T.act1909_284_p1 = {l:'ro',
o:`[Margin:] 284. **Meer-Leib Iticovici și D-șoara Hava-Feighe Moise Brener**
Registru Stării Civile pentru Căsătoriți
Din anul una mie nouă sute nouă luna Iulie în două deci și trei ora unsprezece și jumătate ante meridiane. Act de căsătorie a Domnului **Meer-Leib Iticovici** de profesie tinichigiu în etate de două deci și trei ani născut în comuna **Puțeni** din Județul Tecuci în anul una mie opt sute optzeci și șease și domiciliat în comuna Galați fiu major a **Defunctului Iancu Iticovici și al Doamnei Malca Iticovici** de profesie casnică domiciliată în Galați;
cu Domnișoara **Hava-Feighe Moise Brener** de profesie casnică în etate de două deci ani născută în comuna Galați în anul una mie opt sute optzeci și nouă și domiciliată în Galați fiică minoră a Domnului **Moise Brener** de profesie căruțaș și a Doamnei **Sura-Malca Brener** de profesie casnică ambii domiciliați în Galați și care fiind față au consimțit la trecerea în căsătorie a fiicei lor Hava-Feighe cu numitul Meer-Leib Iticovici.
Cei de față contractanți împreună cu părinții viitoarei soții ne-au declarat că s'au făcut între D-lor un contract de căsătorie autentificat de Judecătoria Ocolului II din Galați sub N° 194 din 20 Mai anul curent. Actele preliminare sînt: a) Publicațiunile făcute fără opoziție în această comună la ușa casei comunale și a **Templului Birjarilor** în ziua de șapte Iunie anul curent; b) Extractul de naștere a viitorului soț înscris în registrele de stare civilă a comunei Puțeni din Județul Tecuci la N° 11 din anul una mie opt sute optzeci și șease; c) Extractul de naștere a viitoarei soții înscris în registrele de stare civilă a comunei Galați la N° 938 din anul una mie opt sute optzeci și nouă.
Tuturor acestor acte parafate de noi și oprite la acest oficiu spre a rămânea alăturate la registrul respectiv precum și articolelor 194, 195 și 196 de sub capitolul șease titlul cinci din codicele civil s'au dat cetire de noi în auzul tuturor celor de față mai înainte arătați. După care contractanții au declarat că voesc a lua în căsătorie unul pe Domnișoara Hava- [continues on page 2]`,
en:`[Margin:] 284. **Meer-Leib Iticovici and Miss Hava-Feighe Moise Brener**
Civil-status register for marriages
Of the year one thousand nine hundred nine, the month July, on the twenty-third, at half past eleven in the morning. Marriage act of Mr. **Meer-Leib Iticovici**, tinsmith, aged twenty-three, born in the commune of **Puțeni**, Tecuci county, in the year one thousand eight hundred eighty-six, and living in the commune of Galați, adult son of **the late Iancu Iticovici and of Mrs. Malca Iticovici**, housewife, living in Galați;
with Miss **Hava-Feighe Moise Brener**, housewife, aged twenty, born in the commune of Galați in the year one thousand eight hundred eighty-nine, and living in Galați, minor daughter of Mr. **Moise Brener**, carter, and of Mrs. **Sura-Malca Brener**, housewife, both living in Galați, who, being present, consented to the marriage of their daughter Hava-Feighe with the said Meer-Leib Iticovici.
The contracting parties here present, together with the parents of the future wife, declared to us that a marriage contract was made between them, authenticated by the Court of District II of Galați under no. 194 of 20 May of this year. The preliminary acts are: a) the banns, published without opposition in this commune at the door of the town hall and of the **Coachmen's Temple** [synagogue] on the seventh of June of this year; b) the birth extract of the future husband, entered in the civil-status registers of the commune of Puțeni, Tecuci county, under no. 11 of the year one thousand eight hundred eighty-six; c) the birth extract of the future wife, entered in the civil-status registers of the commune of Galați under no. 938 of the year one thousand eight hundred eighty-nine.
All these acts, initialled by us and kept at this office to remain attached to the register, as well as articles 194, 195 and 196 of chapter six, title five of the civil code, were read out by us in the hearing of all those present, named above. After which the contracting parties declared that they wish to take in marriage, the one Miss Hava- [continues on page 2]`,
he:`[בשוליים:] 284. **מאיר-לייב איטיקוביץ׳ והעלמה חוה-פייגה משה ברנר**
ספר המרשם האזרחי לנישואים
בשנת אלף תשע מאות ותשע, בחודש יולי, בעשרים ושלושה בו, בשעה אחת עשרה וחצי לפני הצהריים. תעודת נישואים של מר **מאיר-לייב איטיקוביץ׳**, פחח, בן עשרים ושלוש, שנולד בכפר **פוצני** שבמחוז טקוץ׳ בשנת אלף שמונה מאות שמונים ושש ומתגורר בגאלאץ, בן בגיר של **המנוח יאנקו איטיקוביץ׳ ושל גברת מלכה איטיקוביץ׳**, עקרת בית, המתגוררת בגאלאץ;
עם העלמה **חוה-פייגה משה ברנר**, עקרת בית, בת עשרים, שנולדה בגאלאץ בשנת אלף שמונה מאות שמונים ותשע ומתגוררת בגאלאץ, בת קטינה של מר **משה ברנר**, עגלון, ושל גברת **שרה-מלכה ברנר**, עקרת בית, המתגוררים שניהם בגאלאץ, שהיו נוכחים והסכימו לנישואי בתם חוה-פייגה עם מאיר-לייב איטיקוביץ׳ הנ״ל.
הצדדים הנוכחים, יחד עם הורי הכלה, הצהירו לפנינו שנערך ביניהם חוזה נישואים, שאושר בבית המשפט של רובע ב׳ בגאלאץ, מס׳ 194 מ-20 במאי השנה. המסמכים המוקדמים הם: א) הודעת הנישואים, שפורסמה בלא התנגדות בעיר זו על דלת בית העירייה ועל דלת **בית הכנסת של העגלונים** בשבעה ביוני השנה; ב) תמצית הלידה של החתן, הרשומה בספרי המרשם של פוצני, מחוז טקוץ׳, מס׳ 11 משנת אלף שמונה מאות שמונים ושש; ג) תמצית הלידה של הכלה, הרשומה בספרי המרשם של גאלאץ, מס׳ 938 משנת אלף שמונה מאות שמונים ותשע.
כל המסמכים האלה, שנחתמו בידינו בראשי תיבות ונשמרו במשרד זה כדי שיצורפו לספר, וכן סעיפים 194, 195 ו-196 מפרק ו׳, כותר ה׳ של החוק האזרחי, נקראו על ידינו בקול באוזני כל הנוכחים שנזכרו לעיל. לאחר מכן הצהירו הצדדים שהם רוצים לשאת זה את זה: האחד את העלמה חוה- [המשך בעמוד 2]`};
T.act1909_284_p2 = {l:'ro',
o:`Feighe Moise Brener și alta pe Domnul Meer-Leib Iticovici și noi Nicu C. Iacovachi ofițer delegat al stării civile comunei Galați am pronunțat în numele legii că contractanții sânt uniți prin căsătorie. Toate cele de mai înainte s'au făcut în public în casa primăriei în ființa ceruților doi martori și anume: 1) D-l Pagu Florea în etate de 64 ani fără profesie domiciliat în strada Călărași N° 10 și 2) Domnul Andoni Pandeli în etate de 76 ani fără profesie din strada Română N° 70, și după ce am dat cetire acestui act în auzul tuturor celor de față, soți, părinți ai soției și martori am subscris împreună cu toți aceștia iar mama soției a pus degetul neștiind carte.
Soțul: **Meir Leip Itcovici**
Soția: **Hava Feighi Brener**
Tatăl soției: **[in Hebrew letters]**
Mama soției: x Sura-Malca Brener
Martori: I. P. Florea; II. A. Pandele
Oficer: N. C. Iacovachi`,
en:`Feighe Moise Brener, and the other Mr. Meer-Leib Iticovici; and we, Nicu C. Iacovachi, delegated civil-status officer of the commune of Galați, pronounced in the name of the law that the contracting parties are united by marriage. All the above was done in public in the town hall, in the presence of the two required witnesses, namely: 1) Mr. Pagu Florea, aged 64, without profession, living at Călărași street 10, and 2) Mr. Andoni Pandeli, aged 76, without profession, of Română street 70; and after we read this act out in the hearing of all those present, the spouses, the wife's parents and the witnesses, we signed it together with all of them; the wife's mother put her finger, not knowing how to write.
Husband: [signed] **Meir Leip Itcovici**
Wife: [signed] **Hava Feighi Brener**
Wife's father: **[signed in Hebrew letters]**
Wife's mother: x Sura-Malca Brener [her mark]
Witnesses: I. P. Florea; II. A. Pandele
Officer: N. C. Iacovachi`,
he:`פייגה משה ברנר, והאחרת את מר מאיר-לייב איטיקוביץ׳; ואנו, ניקו ק. יאקובאקי, פקיד מורשה של המרשם האזרחי בגאלאץ, הכרזנו בשם החוק שהצדדים מאוחדים בנישואים. כל האמור לעיל נעשה בפומבי בבית העירייה, בנוכחות שני העדים הנדרשים: 1) מר פאגו פלוריה, בן 64, ללא מקצוע, המתגורר ברחוב קלרשי 10, ו-2) מר אנדוני פנדלי, בן 76, ללא מקצוע, מרחוב רומנה 70; ולאחר שקראנו תעודה זו באוזני כל הנוכחים, בני הזוג, הורי האישה והעדים, חתמנו עליה יחד עם כולם; ואם האישה הטביעה את אצבעה, כי אינה יודעת קרוא וכתוב.
הבעל: [חתום] **מאיר לייפ איצקוביץ׳**
האישה: [חתומה] **חוה פייגי ברנר**
אבי האישה: **[חתום באותיות עבריות]**
אם האישה: x שרה-מלכה ברנר [סימנה]
העדים: 1. פ. פלוריה; 2. א. פנדלה
הפקיד: נ. ק. יאקובאקי`};
T.z_leib_sigs = {l:'ro',
o:`[1909, act 284:] Soțul **Meir Leip Itcovici**
[1910, act 715:] Declarant **Leon Itcovici**
[1911, act 2025:] Declarante: **Leon Itcovici**
[1913, act 2041:] Declarant, **Leip Itcovici**`,
en:`[1909, act 284:] The husband: **Meir Leip Itcovici**
[1910, act 715:] Declarant: **Leon Itcovici**
[1911, act 2025:] Declarant: **Leon Itcovici**
[1913, act 2041:] Declarant: **Leip Itcovici**`,
he:`[1909, רישום 284:] הבעל: **מאיר לייפ איצקוביץ׳**
[1910, רישום 715:] המצהיר: **לאון איצקוביץ׳**
[1911, רישום 2025:] המצהיר: **לאון איצקוביץ׳**
[1913, רישום 2041:] המצהיר: **לייפ איצקוביץ׳**`};

T.act1910_715 = {l:'ro',
o:`[Margin:] **Iancu Șulem Leon Ițcovici**
[Margin, blue ink, a later hand:] Căsătorit cu actul № 1463 din 9 D[ecem]br[ie](?) 1939 [signature]
Registru Stării Civile pentru Născuți
No. 715. Din anul una mie nouă sute zece, luna Mai ziua opt, la orele zece ante meridiane. Act de nașterea copilului: **Iancu Șulem**, de sex masculin, născut la **șapte ale curentei luni**, la orele patru ante meridiane, în orașul Galatz, la casa părinților săi din strada Cojocară No. 40, fiul D-lui **Leon Ițcovici**, de ani 25, de profesie tinichigiu și al D-nei **Fani Ițcovici**, de ani 20, de profesie casnică, după declarațiunea făcută de către tatăl, care ne-a prezentat copilul.
Martori au fost: D-l **Moise Brener**, de ani 48, de profesie camionar, din strada Cojocară No. 63, **socrul declarantelui**, și D-l Moritz Veinberg, de ani 25, de profesie cismar, din strada Dogăriei No. 112, cunoscut cu declarantele, cari au subscris acest act, după ce li s'au cetit, împreună cu Noi și cu declarantele.
Constatat după lege de Noi Gheorghe Codreanu Consilier al Comunei Galatz și Ofițer al Stării Civile, iar marturul întâi a pus degetul neștiind carte.
Declarant: **Leon Itcovici**. Martori: x Moise Brener; Moriț Vainberg. Ofițer al Stării Civile: G. Codreanu`,
en:`[Margin:] **Iancu Șulem Leon Ițcovici**
[Margin, blue ink, a later hand:] Married by act no. 1463 of 9 D[ecember](?) 1939 [signature]
Civil-status register for births
No. 715. Of the year one thousand nine hundred ten, the month May, the eighth day, at ten o'clock in the morning. Birth act of the child **Iancu Șulem**, of male sex, born on **the seventh of this month**, at four o'clock in the morning, in the town of Galați, in his parents' house in Cojocari street no. 40, son of Mr. **Leon Ițcovici**, aged 25, tinsmith, and of Mrs. **Fani Ițcovici**, aged 20, housewife, on the declaration of the father, who presented the child to us.
The witnesses were: Mr. **Moise Brener**, aged 48, carter, of Cojocari street no. 63, **the declarant's father-in-law**, and Mr. Moritz Veinberg, aged 25, bootmaker, of Dogăriei street no. 112, acquainted with the declarant, who signed this act, after it was read to them, together with us and with the declarant.
Ascertained according to law by us, Gheorghe Codreanu, councillor of the commune of Galați and civil-status officer; the first witness put his finger, not knowing how to write.
Declarant: [signed] **Leon Itcovici**. Witnesses: x Moise Brener [his mark]; Moriț Vainberg. Civil-status officer: G. Codreanu`,
he:`[בשוליים:] **יאנקו שולם לאון איצקוביץ׳**
[בשוליים, בדיו כחולה, ביד מאוחרת:] נישא ברישום מס׳ 1463 מ-9 בד[צמבר](?) 1939 [חתימה]
ספר המרשם האזרחי ללידות
מס׳ 715. בשנת אלף תשע מאות ועשר, בחודש מאי, ביום השמיני, בשעה עשר בבוקר. תעודת לידה של הילד **יאנקו שולם**, ממין זכר, שנולד ב**שבעה בחודש זה**, בשעה ארבע לפנות בוקר, בעיר גאלאץ, בבית הוריו ברחוב קוז׳וקארי מס׳ 40, בנם של מר **לאון איצקוביץ׳**, בן 25, פחח, ושל גברת **פאני איצקוביץ׳**, בת 20, עקרת בית, לפי הצהרת האב, שהציג לפנינו את הילד.
העדים היו: מר **משה ברנר**, בן 48, עגלון, מרחוב קוז׳וקארי מס׳ 63, **חותנו של המצהיר**, ומר מוריץ ויינברג, בן 25, סנדלר, מרחוב דוגריי מס׳ 112, מכרו של המצהיר, שחתמו על תעודה זו, אחרי שנקראה באוזניהם, יחד איתנו ועם המצהיר.
אושר כחוק על ידינו, גאורגה קודריאנו, חבר מועצת העיר גאלאץ ופקיד המרשם האזרחי; העד הראשון הטביע את אצבעו, כי אינו יודע קרוא וכתוב.
המצהיר: [חתום] **לאון איצקוביץ׳**. העדים: x משה ברנר [סימנו]; מוריץ ויינברג. פקיד המרשם: ג. קודריאנו`,
n:{he:'שם החודש בהערת השוליים מקוצר וקשה לקריאה. „דצמבר” מתאים גם למספר הרישום: משה, האח, נרשם במס׳ 1314 ב-28 באוקטובר 1939.', en:'The month in the margin note is abbreviated and hard to read. "December" also fits the act number: his brother Moise\'s marriage was no. 1314, on 28 October 1939.'}};
T.z_socrul = {l:'ro',
o:`Martori au fost: D-l **Moise Brener**, de ani 48, de profesie camionar, din strada Cojocară No. 63, **socrul declarantelui**, și D-l Moritz Veinberg, de ani 25, de profesie cismar, din strada Dogăriei No. 112, cunoscut cu declarantele, cari au subscris acest act, după ce li s'au cetit, împreună cu Noi și cu declarantele. Constatat după lege de Noi Gheorghe Codreanu Consilier al Comunei Galatz și Ofițer al Stării Civile, iar marturul întâi a pus degetul neștiind carte.`,
en:`The witnesses were: Mr. **Moise Brener**, aged 48, carter, of Cojocari street no. 63, **the declarant's father-in-law**, and Mr. Moritz Veinberg, aged 25, bootmaker, of Dogăriei street no. 112, acquainted with the declarant, who signed this act, after it was read to them, together with us and with the declarant. Ascertained according to law by us, Gheorghe Codreanu, councillor of the commune of Galați and civil-status officer; the first witness put his finger, not knowing how to write.`,
he:`העדים היו: מר **משה ברנר**, בן 48, עגלון, מרחוב קוז׳וקארי מס׳ 63, **חותנו של המצהיר**, ומר מוריץ ויינברג, בן 25, סנדלר, מרחוב דוגריי מס׳ 112, מכרו של המצהיר, שחתמו על תעודה זו, אחרי שנקראה באוזניהם, יחד איתנו ועם המצהיר. אושר כחוק על ידינו, גאורגה קודריאנו, חבר מועצת העיר גאלאץ ופקיד המרשם האזרחי; העד הראשון הטביע את אצבעו, כי אינו יודע קרוא וכתוב.`};
T.z_iancu1910_margin = {l:'ro',
o:`Căsătorit cu actul № 1463 din 9 D[ecem]br[ie](?) 1939 [signature]`,
en:`Married by act no. 1463 of 9 D[ecember](?) 1939 [signature]`,
he:`נישא ברישום מס׳ 1463 מ-9 בד[צמבר](?) 1939 [חתימה]`};

T.act1911_2025 = {l:'ro',
o:`[Margin:] **Moise Leon Ițcovici**
[Margin, blue ink, a later hand:] Primăria Galați. Căsătorit actul № 1314 din 28 Oct 1939 [signature]
Registru Stării Civile pentru Născuți
No. 2025. Din anul una mie nouă sute unsprezece, luna Decembre ziua două zeci și nouă, la orele patru post meridiane. Act de nașterea copilului: **Moise**, de sex masculin, născut la **două zeci și opt ale curentei luni**, la orele două post meridiane, în orașul Galatz, la casa părinților săi din strada Traian No. 58, fiul D-lui **Leon Ițcovici**, de ani 27, de profesie tinichigiu și al D-nei **Fani Ițcovici**, de ani 24, de profesie casnică, după declarațiunea făcută de către tatăl, care ne-a prezentat copilul.
Martori au fost: D-l Naftule Stenghel, de ani 39, de profesie zugrav, din strada Movilei No. 21, și D-l David Vais, de ani 36, de profesie bărbier, din strada Traian No. 60, cunoscuți cu declarantele, cari au subscris acest act, după ce li s'au cetit, împreună cu Noi și cu declarantele.
Constatat după lege de Noi Haralamb Dimitrescu Consilier al Comunei Galatz și Ofițer al Stării Civile.
Declarante: **Leon Itcovici**. Martori: Naftuli Stenghel; David Vaiss. Ofițer al Stării Civile: [signature]`,
en:`[Margin:] **Moise Leon Ițcovici**
[Margin, blue ink, a later hand:] Galați town hall. Married, act no. 1314 of 28 Oct. 1939 [signature]
Civil-status register for births
No. 2025. Of the year one thousand nine hundred eleven, the month December, the twenty-ninth day, at four o'clock in the afternoon. Birth act of the child **Moise**, of male sex, born on **the twenty-eighth of this month**, at two o'clock in the afternoon, in the town of Galați, in his parents' house in Traian street no. 58, son of Mr. **Leon Ițcovici**, aged 27, tinsmith, and of Mrs. **Fani Ițcovici**, aged 24, housewife, on the declaration of the father, who presented the child to us.
The witnesses were: Mr. Naftule Stenghel, aged 39, house-painter, of Movilei street no. 21, and Mr. David Vais, aged 36, barber, of Traian street no. 60, acquainted with the declarant, who signed this act, after it was read to them, together with us and with the declarant.
Ascertained according to law by us, Haralamb Dimitrescu, councillor of the commune of Galați and civil-status officer.
Declarant: [signed] **Leon Itcovici**. Witnesses: Naftuli Stenghel; David Vaiss. Civil-status officer: [signature]`,
he:`[בשוליים:] **משה לאון איצקוביץ׳**
[בשוליים, בדיו כחולה, ביד מאוחרת:] עיריית גאלאץ. נישא, רישום מס׳ 1314 מ-28 באוק׳ 1939 [חתימה]
ספר המרשם האזרחי ללידות
מס׳ 2025. בשנת אלף תשע מאות ואחת עשרה, בחודש דצמבר, ביום העשרים ותשעה, בשעה ארבע אחרי הצהריים. תעודת לידה של הילד **משה**, ממין זכר, שנולד ב**עשרים ושמונה בחודש זה**, בשעה שתיים אחרי הצהריים, בעיר גאלאץ, בבית הוריו ברחוב טראיאן מס׳ 58, בנם של מר **לאון איצקוביץ׳**, בן 27, פחח, ושל גברת **פאני איצקוביץ׳**, בת 24, עקרת בית, לפי הצהרת האב, שהציג לפנינו את הילד.
העדים היו: מר נפתולה שטנגל, בן 39, צבע בתים, מרחוב מוביליי מס׳ 21, ומר דוד וייס, בן 36, ספר, מרחוב טראיאן מס׳ 60, מכריו של המצהיר, שחתמו על תעודה זו, אחרי שנקראה באוזניהם, יחד איתנו ועם המצהיר.
אושר כחוק על ידינו, הראלמב דימיטרסקו, חבר מועצת העיר גאלאץ ופקיד המרשם האזרחי.
המצהיר: [חתום] **לאון איצקוביץ׳**. העדים: נפתולי שטנגל; דוד וייס. פקיד המרשם: [חתימה]`};
T.z_moise1911_margin = {l:'ro',
o:`Primăria Galați. Căsătorit actul № 1314 din 28 Oct 1939 [signature]`,
en:`Galați town hall. Married, act no. 1314 of 28 Oct. 1939 [signature]`,
he:`עיריית גאלאץ. נישא, רישום מס׳ 1314 מ-28 באוק׳ 1939 [חתימה]`};

T.act1911_brener = {l:'ro',
o:`[Margin:] № 2871. **Moise Brener** de 47 ani. Căruțaș. Căsătorit.
În anul una mie nouă sute unsprezece luna Aprilie în două zeci și nouă, primind adresa Oficiului Stărei Civile comunei București sub N° 6937 din 27 Aprilie a.c. în anexe cu extractul N° 2871/911 de pe actul de moarte al lui Moise Brener înaintat acestui oficiu spre transcriere al cărui cuprins este următorul:
Din anul una mie nouă sute unsprezece luna Aprilie ziua două zeci și șease la orele zece ante meridiane. Act de moartea D-lui **Moise Brener** de patru zeci și șapte ani, căruțaș, **căsătorit cu Malca**, născut și domiciliat în Galați; **fiul decedaților Itic și Eva**, mort la **două zeci și cinci ale curentei luni**, la orele necunoscute, în casa din strada Bd. Maria N° 54.
Martori au fost: D-l Herman Bercovici de ani 60 de profesie croitor din strada Nerva Traian N° 93 cunoscut cu mortul și D-l Adolf Steiner de ani 48 de profesie funcționar comercial din strada Dudești N° 33 cunoscut cu mortul, care au subscris împreună cu Noi acest act după ce li s'au cetit. Cazul morței s'a constatat de Noi prin D-l Medic verificator Minovici care a și liberat certificatul cu N° 153/1911. Făcut de Noi Ulpiu Hodoș Consilier al Comunei București și ofițer al Stărei Civile. Un martor n'a știut subscrie. Martori: H. Bercovici, Adolf Steiner; oficer al stărei civile Ulpiu Hodoș.
Dat conform registrului la 27 ale lunei Aprilie 1911. Ofițer al stărei civile prin delegație: Condurat(?). p. Șeful serviciului: N. Varjoghie(?). Transcris de Noi Haralamb Dimitrescu Consilier al Comunei Galați și oficer al stărei civile, conform art. 66 cod. civil.
Oficier: H. Dimitrescu`,
en:`[Margin:] No. 2871. **Moise Brener**, aged 47. Carter. Married.
In the year one thousand nine hundred eleven, the month April, on the twenty-ninth, having received the letter of the civil-status office of the commune of Bucharest no. 6937 of 27 April of this year, with the annexed extract no. 2871/911 of the death act of Moise Brener, sent to this office for transcription, which reads as follows:
Of the year one thousand nine hundred eleven, the month April, the twenty-sixth day, at ten o'clock in the morning. Act of the death of Mr. **Moise Brener**, aged forty-seven, carter, **married to Malca**, born and living in Galați; **son of the deceased Itic and Eva**, who died on **the twenty-fifth of this month**, at an unknown hour, in the house at Bd. Maria street no. 54.
The witnesses were: Mr. Herman Bercovici, aged 60, tailor, of Nerva Traian street no. 93, acquainted with the deceased, and Mr. Adolf Steiner, aged 48, commercial clerk, of Dudești street no. 33, acquainted with the deceased, who signed this act together with us after it was read to them. The death was ascertained by us through the verifying physician Minovici, who also issued certificate no. 153/1911. Done by us, Ulpiu Hodoș, councillor of the commune of Bucharest and civil-status officer. One witness could not sign. Witnesses: H. Bercovici, Adolf Steiner; civil-status officer Ulpiu Hodoș.
Issued in accordance with the register on 27 April 1911. Civil-status officer by delegation: Condurat(?). For the head of service: N. Varjoghie(?). Transcribed by us, Haralamb Dimitrescu, councillor of the commune of Galați and civil-status officer, according to art. 66 of the civil code.
Officer: H. Dimitrescu`,
he:`[בשוליים:] מס׳ 2871. **משה ברנר**, בן 47. עגלון. נשוי.
בשנת אלף תשע מאות ואחת עשרה, בחודש אפריל, בעשרים ותשעה בו, לאחר שקיבלנו את מכתב משרד המרשם האזרחי של בוקרשט מס׳ 6937 מ-27 באפריל השנה, ובו תמצית מס׳ 2871/911 של תעודת הפטירה של משה ברנר, שנשלחה למשרד זה לשם העתקה, וזה תוכנה:
בשנת אלף תשע מאות ואחת עשרה, בחודש אפריל, ביום העשרים ושישה, בשעה עשר בבוקר. תעודת פטירתו של מר **משה ברנר**, בן ארבעים ושבע, עגלון, **נשוי למלכה**, שנולד והתגורר בגאלאץ; **בנם של המנוחים איטיק וחוה**, שמת ב**עשרים וחמישה בחודש זה**, בשעה לא ידועה, בבית ברחוב בד׳ מריה מס׳ 54.
העדים היו: מר הרמן ברקוביץ׳, בן 60, חייט, מרחוב נרבה טראיאן מס׳ 93, מכרו של המנוח, ומר אדולף שטיינר, בן 48, פקיד מסחרי, מרחוב דודשט מס׳ 33, מכרו של המנוח, שחתמו איתנו על תעודה זו אחרי שנקראה באוזניהם. המוות נקבע על ידינו באמצעות הרופא המאמת מינוביץ׳, שגם הוציא את האישור מס׳ 153/1911. נעשה על ידינו, אולפיו הודוש, חבר מועצת העיר בוקרשט ופקיד המרשם האזרחי. עד אחד לא ידע לחתום. העדים: ה. ברקוביץ׳, אדולף שטיינר; פקיד המרשם אולפיו הודוש.
נמסר בהתאם לספר ב-27 באפריל 1911. פקיד המרשם בסמכות מואצלת: קונדורט(?). בשם ראש השירות: נ. ורז׳וגיה(?). הועתק על ידינו, הראלמב דימיטרסקו, חבר מועצת העיר גאלאץ ופקיד המרשם האזרחי, לפי סעיף 66 של החוק האזרחי.
הפקיד: ה. דימיטרסקו`};

T.act1913_2041 = {l:'ro',
o:`[Margin:] **Haim-Strul Leib Iscovici**
Registrul Stării Civile pentru Născuți
ACT DE NAȘTERE No. 2041. Noi, Urbain Chausserie, Consilier al comunei Galați, județul Covurlui, și Ofițer al stării civile, constatăm că înaintea Noastră s'a prezentat D-l **Leib Iscovici**, în vârstă de 30 ani, de profesiune tinichigiu, domiciliat în județul Covurlui, comuna Galați, strada Cojocară No. 55, care a declarat, în calitate de tată, că, în ziua de **două zeci două Decembrie**, anul una mie nouă sute treisprezece, la orele nouă după amiază, s'a născut un copil de sex masculin, la casa părinților săi, fiu legitim al D-lui Leib Iscovici de ani 30 de profesie tinichigiu și al soției sale **D-na Fani Iscovici născută Moise Brener** de ani 25 de profesie casnică, domiciliați în Galați strada Cojocară N° 55. Copilul fiind înfățișat, i s'a dat prenumele de **Haim-Strul**.
Această declarațiune a fost făcută față de martorii: D-l Solomon Ravitzca, de ani 34, de profesiune lăcătuș, domiciliat în județul Covurlui, comuna Galați, strada Movilei No. 3, și D-l Teodor Dimitriu, de ani 42, de profesiune funcționar, domiciliat în județul Covurlui, comuna Galați, strada Muzicei No. 37, cari au atestat identitatea declarantului și sinceritatea declarațiunii lui.
După ce i s'a dat cetire, acest act a fost iscălit de Noi, de declarant și de martorul al doilea, iar martorul întâi nu știe carte. Făcut astăzi, la două zeci și trei Decembrie anul una mie nouă sute treisprezece, ora zece ante meridiane.
Declarant: **Leip Itcovici**. Martori: x Solomon Ravitzca; T. Dimitriu. Ofițer al stării civile: U. Chausserie`,
en:`[Margin:] **Haim-Strul Leib Iscovici**
Civil-status register for births
BIRTH ACT no. 2041. We, Urbain Chausserie, councillor of the commune of Galați, Covurlui county, and civil-status officer, certify that before us appeared Mr. **Leib Iscovici**, aged 30, tinsmith, living in Covurlui county, commune of Galați, Cojocari street no. 55, who declared, as the father, that on **the twenty-second of December** of the year one thousand nine hundred thirteen, at nine o'clock in the evening, a child of male sex was born in his parents' house, legitimate son of Mr. Leib Iscovici, aged 30, tinsmith, and of his wife **Mrs. Fani Iscovici, née Moise Brener**, aged 25, housewife, living in Galați, Cojocari street no. 55. The child was presented and was given the first name **Haim-Strul**.
This declaration was made before the witnesses: Mr. Solomon Ravitzca, aged 34, locksmith, living in Covurlui county, commune of Galați, Movilei street no. 3, and Mr. Teodor Dimitriu, aged 42, clerk, living in Covurlui county, commune of Galați, Muzicii street no. 37, who attested the declarant's identity and the sincerity of the declaration.
After it was read out, this act was signed by us, by the declarant and by the second witness; the first witness does not know how to write. Done today, the twenty-third of December of the year one thousand nine hundred thirteen, at ten o'clock in the morning.
Declarant: [signed] **Leip Itcovici**. Witnesses: x Solomon Ravitzca [his mark]; T. Dimitriu. Civil-status officer: U. Chausserie`,
he:`[בשוליים:] **חיים-שטרול לייב איסקוביץ׳**
ספר המרשם האזרחי ללידות
תעודת לידה מס׳ 2041. אנו, אורבן שוסרי, חבר מועצת העיר גאלאץ, מחוז קוברלוי, ופקיד המרשם האזרחי, מאשרים שהתייצב לפנינו מר **לייב איסקוביץ׳**, בן 30, פחח, המתגורר במחוז קוברלוי, גאלאץ, רחוב קוז׳וקארי מס׳ 55, והצהיר, כאב, שביום **עשרים ושניים בדצמבר** שנת אלף תשע מאות ושלוש עשרה, בשעה תשע בערב, נולד ילד ממין זכר בבית הוריו, בנם החוקי של מר לייב איסקוביץ׳, בן 30, פחח, ושל אשתו **גברת פאני איסקוביץ׳ לבית משה ברנר**, בת 25, עקרת בית, המתגוררים בגאלאץ, רחוב קוז׳וקארי מס׳ 55. הילד הוצג לפנינו וניתן לו השם הפרטי **חיים-שטרול**.
ההצהרה נמסרה בפני העדים: מר סולומון רביצקה, בן 34, מסגר, המתגורר במחוז קוברלוי, גאלאץ, רחוב מוביליי מס׳ 3, ומר תאודור דימיטריו, בן 42, פקיד, המתגורר במחוז קוברלוי, גאלאץ, רחוב מוזיצ׳יי מס׳ 37, שאישרו את זהות המצהיר ואת כנות הצהרתו.
לאחר שנקראה בקול, נחתמה תעודה זו בידינו, בידי המצהיר ובידי העד השני; העד הראשון אינו יודע קרוא וכתוב. נעשה היום, עשרים ושלושה בדצמבר שנת אלף תשע מאות ושלוש עשרה, בשעה עשר בבוקר.
המצהיר: [חתום] **לייפ איצקוביץ׳**. העדים: x סולומון רביצקה [סימנו]; ת. דימיטריו. פקיד המרשם: א. שוסרי`};
T.z_haimstrul_mother = {l:'ro',
o:`… tinichigiu și al soției sale **D-na Fani Iscovici născută Moise Brener** de ani 25 de profesie casnică, domiciliați în Galați strada Cojocară N° 55.`,
en:`… tinsmith, and of his wife **Mrs. Fani Iscovici, née Moise Brener**, aged 25, housewife, living in Galați, Cojocari street no. 55.`,
he:`… פחח, ושל אשתו **גברת פאני איסקוביץ׳ לבית משה ברנר**, בת 25, עקרת בית, המתגוררים בגאלאץ, רחוב קוז׳וקארי מס׳ 55.`};

T.pol1942_strul = {l:'ro',
o:`6.149. — 8.015/40.454 J. — **ITCOVICI STRUL, tinichigiu, fost cu domiciliul în Galați, str. Cazărmei Nr. 74**, se urmărește de Judecătoria II urbană Galați cu mandatul de arestare Nr. 8.645 din 1941, fiind condamnat la 200 lei amendă, conf. art. 38 și 43 din legea bir. populației.`,
en:`6,149. — 8,015/40,454 J. — **ITCOVICI STRUL, tinsmith, formerly living in Galați, Cazărmei street no. 74**, is wanted by the Second Urban Court of Galați under arrest warrant no. 8,645 of 1941, having been sentenced to a fine of 200 lei under articles 38 and 43 of the law on population-registration offices.`,
he:`6,149. — 8,015/40,454 J. — **איצקוביץ׳ שטרול, פחח, לשעבר תושב גאלאץ, רחוב קזרמיי מס׳ 74**, מבוקש על ידי בית המשפט העירוני השני בגאלאץ לפי צו מעצר מס׳ 8,645 משנת 1941, לאחר שנדון לקנס של 200 ליי לפי סעיפים 38 ו-43 של חוק לשכות מרשם התושבים.`};
T.mo1943_strul = {l:'ro',
o:`[The heading of the list, page 5768:]
MINISTERUL JUSTIȚIEI. TABLOU întocmit de Serviciul central de cazier judiciar, în conformitate cu art. 10 din legea împotriva unor condamnați la legile interesând ordinea, siguranța, morala publică și economia națională (Monitorul Oficial, partea I, Nr. 52 din 3 Martie 1943), de toți infractorii de obiceiu condamnați prin hotărîri definitive în ultimii 10 ani, pentru vreuna din infracțiunile prevăzute de art. 1 al citatei legi, cu excepția celor care în ultimii 5 ani nu vor mai fi suferit nicio condamnațiune
[The entry, page 5777, under Covurlui county, men:]
**Ițcovici Strul, născut 1913 în Gal[ați], fiul lui Leon și Fany.**`,
en:`[The heading of the list, page 5768:]
MINISTRY OF JUSTICE. TABLE drawn up by the central criminal-records service, under article 10 of the law against certain persons convicted under the laws concerning public order, safety, public morals and the national economy (Monitorul Oficial, part I, no. 52 of 3 March 1943), of all habitual offenders convicted by final judgments in the last 10 years of any of the offences listed in article 1 of that law, except those who have had no further conviction in the last 5 years
[The entry, page 5777, under Covurlui county, men:]
**Ițcovici Strul, born 1913 in Gal[ați], son of Leon and Fany.**`,
he:`[כותרת הרשימה, עמוד 5768:]
משרד המשפטים. טבלה שערך השירות המרכזי של המרשם הפלילי, לפי סעיף 10 לחוק נגד מורשעים מסוימים לפי החוקים הנוגעים לסדר, לביטחון, למוסר הציבורי ולכלכלה הלאומית (מוניטורול אופיצ׳אל, חלק א׳, מס׳ 52 מ-3 במרץ 1943), של כל העבריינים המועדים שהורשעו בפסקי דין סופיים ב-10 השנים האחרונות באחת העבירות שבסעיף 1 לחוק הנזכר, חוץ ממי שלא הורשעו שוב ב-5 השנים האחרונות
[הרישום, עמוד 5777, תחת מחוז קוברלוי, גברים:]
**איצקוביץ׳ שטרול, יליד 1913 בגאל[אץ], בנם של לאון ופאני.**`,
n:{he:'הקצה הימני של התמונה חתוך; האותיות בסוגריים הושלמו מהדף המלא.', en:'The right edge of the picture is cut; the letters in brackets were completed from the full page.'}};
T.mo1947_strul = {l:'ro',
o:`[In numele legii și al M. S. Regelui Mihai I, Noi, președintele Tribunalului Mi]litar al Reg. I Militară, Timișoa[ra;]
Mandăm și ordonăm tuturor ag[en]ților forței publice să aducă la ac[est] tribunal de îndată pe **Ițcovici Ha[im,] născut 1913, evreu, de profesiune [ti]nichigiu, cu ultimul domiciliu cu[nos]cut în Galați, str. Poșta Veche [Nr.] 30**, spre a fi audiat ca inculpat p[en]tru delictul de trecere clandestin[ă a] frontieri[i].
Dat la 5 Decemvrie 1947.
Nr. 2.180`,
en:`[In the name of the law and of H. M. King Mihai I, we, the president of the Mi]litary [Tribunal] of the First Military Region, Timișoara,
call on and order all agents of the public force to bring at once before this tribunal **Ițcovici Haim, born 1913, a Jew, tinsmith by trade, last known address Galați, Poșta Veche street no. 30**, to be heard as the accused in the offence of illegally crossing the border.
Given on 5 December 1947.
No. 2,180`,
he:`[בשם החוק ובשם הוד מלכותו המלך מיהאי הראשון, אנו, נשיא בית הדין הצ]באי של האזור הצבאי הראשון, טימישוארה,
פונים ומורים לכל סוכני הכוח הציבורי להביא מיד לפני בית דין זה את **איצקוביץ׳ חיים, יליד 1913, יהודי, פחח במקצועו, שכתובתו האחרונה הידועה היא גאלאץ, רחוב פושטה ויקה מס׳ 30**, כדי שיישמע כנאשם בעבירה של מעבר גבול בלתי חוקי.
ניתן ב-5 בדצמבר 1947.
מס׳ 2,180`,
n:{he:'הקצה הימני והשורות הראשונות אינם בתמונה; מה שבסוגריים הושלם מהדף המלא.', en:'The right edge and the first lines are outside the picture; what stands in brackets was completed from the full page.'}};

/* ───────── the Goldsteins and the Rabinovicis ───────── */
T.act1913_524_p1 = {l:'ro',
o:`[Margin:] **Nahman Goldstein și D-ra Ita Rabinovici**
Registrul Stării Civile pentru Căsătoriți
ACT DE CĂSĂTORIE No. 524. Noi, Urbain Chausserie, Consilier al comunei Galați, plasa Siret, județul Covurlui, și Ofițer al stării civile, constatăm că înaintea noastră astăzi două zeci și cinci Noembrie, anul una mie nouă sute treisprezece, la orele zece înainte amiază, — zi hotărîtă de părțile ce voiesc a se însoți — s'au înfățișat, spre a li se celebra căsătoria:
D-l **Nahman Goldstein**, în vârstă de două zeci și opt ani, născut în comuna Galați, județul Covurlui, la anul una mie opt sute opt zeci și cinci **luna Februarie în 8**, de profesiune magaziner, domiciliat în comuna Galați, județul Covurlui, strada Vasile Lupu, fiu al D-lui **Avram I. Goldstein defunct** și al D-nei **Rebeca**, de profesiune casnică, domiciliată în comuna Galați, județul Covurlui, strada Vasile Lupu,
și D-ra **Ita Rabinovici**, în vârstă de două zeci și trei ani, născută în comuna **Ivănești**, județul Vaslui, la anul una mie opt sute nouă zeci, de profesiune casnică, domiciliată în comuna Ivănești, județul Vaslui, fiică a D-lui **Ilie Rabinovici, defunct**, și a D-nei **Măricasa(?) defunctă**.
Văzând că termenul de publicațiunea căsătoriei a expirat, după cum se constată din actul de publicațiune făcut în ziua de 2 ale lunei Noembrie, anul 1913, și depus la dosarul căsătoriei, și că nu s'a făcut opozițiune la această căsătorie și Certificatul din 22(?) Noembrie 1913;
Având în vedere că vârsta viitorilor soți a fost constatată conform legii, și anume: a bărbatului prin Actul de dovedire N° 5822(?)/913 și a femeei prin Actul de dovedire N° 6032(?)/913, acte depuse la dosarul căsătoriei;
Având în vedere că martorii mai jos arătați declară că viitorii soți nu sunt rude în gradul pentru care legea oprește căsătoria și că se căsătoresc pentru prima dată.`,
en:`[Margin:] **Nahman Goldstein and Miss Ita Rabinovici**
Civil-status register for marriages
MARRIAGE ACT no. 524. We, Urbain Chausserie, councillor of the commune of Galați, Siret district, Covurlui county, and civil-status officer, certify that before us today, the twenty-fifth of November of the year one thousand nine hundred thirteen, at ten o'clock in the morning – a day fixed by the parties who wish to marry – there appeared, to have their marriage celebrated:
Mr. **Nahman Goldstein**, aged twenty-eight, born in the commune of Galați, Covurlui county, in the year one thousand eight hundred eighty-five, **the month February, on the 8th**, storekeeper, living in the commune of Galați, Covurlui county, Vasile Lupu street, son of Mr. **Avram I. Goldstein, deceased**, and of Mrs. **Rebeca**, housewife, living in the commune of Galați, Covurlui county, Vasile Lupu street,
and Miss **Ita Rabinovici**, aged twenty-three, born in the commune of **Ivănești**, Vaslui county, in the year one thousand eight hundred ninety, housewife, living in the commune of Ivănești, Vaslui county, daughter of Mr. **Ilie Rabinovici, deceased**, and of Mrs. **Măricasa(?), deceased**.
Seeing that the term of the banns has expired, as shown by the act of publication made on the 2nd of November 1913 and placed in the marriage file, and that no opposition was made to this marriage, and the certificate of 22(?) November 1913;
Considering that the age of the future spouses was established according to law, namely: the man's by act of proof no. 5822(?)/913 and the woman's by act of proof no. 6032(?)/913, placed in the marriage file;
Considering that the witnesses named below declare that the future spouses are not related in the degree for which the law forbids marriage, and that they are marrying for the first time.`,
he:`[בשוליים:] **נחמן גולדשטיין והעלמה איטה רבינוביץ׳**
ספר המרשם האזרחי לנישואים
תעודת נישואים מס׳ 524. אנו, אורבן שוסרי, חבר מועצת העיר גאלאץ, נפת סירט, מחוז קוברלוי, ופקיד המרשם האזרחי, מאשרים שהיום, עשרים וחמישה בנובמבר שנת אלף תשע מאות ושלוש עשרה, בשעה עשר לפני הצהריים – יום שנקבע על ידי הצדדים הרוצים להינשא – התייצבו לפנינו, כדי שייערכו נישואיהם:
מר **נחמן גולדשטיין**, בן עשרים ושמונה, שנולד בגאלאץ, מחוז קוברלוי, בשנת אלף שמונה מאות שמונים וחמש, **ב-8 בחודש פברואר**, מחסנאי, המתגורר בגאלאץ, מחוז קוברלוי, רחוב ואסילה לופו, בנם של מר **אברם י. גולדשטיין המנוח** ושל גברת **רבקה**, עקרת בית, המתגוררת בגאלאץ, מחוז קוברלוי, רחוב ואסילה לופו,
והעלמה **איטה רבינוביץ׳**, בת עשרים ושלוש, שנולדה ב**איבנשט**, מחוז ואסלוי, בשנת אלף שמונה מאות ותשעים, עקרת בית, המתגוררת באיבנשט, מחוז ואסלוי, בתם של מר **איליה רבינוביץ׳ המנוח** ושל גברת **מריקאסה(?) המנוחה**.
לאחר שראינו שמועד הודעת הנישואים חלף, כפי שעולה מהודעה שפורסמה ב-2 בנובמבר 1913 והופקדה בתיק הנישואים, ושלא הוגשה התנגדות לנישואים אלה, ואת האישור מ-22(?) בנובמבר 1913;
ובהתחשב בכך שגיל בני הזוג נקבע כחוק: גיל הגבר לפי תעודת ההוכחה מס׳ 5822(?)/913 וגיל האישה לפי תעודת ההוכחה מס׳ 6032(?)/913, שהופקדו בתיק הנישואים;
ובהתחשב בכך שהעדים הנזכרים להלן מצהירים שבני הזוג אינם קרובים בדרגה שבה אוסר החוק נישואים, ושהם נישאים בפעם הראשונה.`,
n:{he:'המילים המודפסות שהפקיד מחק הושמטו. שם אם הכלה כתוב כאן „Măricasa”; במסמכים אחרים – מריאשה.', en:'The printed words that the clerk struck out are left out. The bride\'s mother is written "Măricasa" here; other records call her Măriasa.'}};
T.act1913_524_p2 = {l:'ro',
o:`Având în vedere că viitorii soți la întrebările ce le-am făcut, au declarat că între ei s'a făcut contract de căsătorie autentif. Jud. Ocol I Galați N° 426/913.
Având în vedere că, din actele depuse la dosar în număr de șase se constată că cerințele legii au fost îndeplinite și că nu este nici o piedică la săvârșirea căsătoriei; noi ofițer st. civ. am dat, în auzul celor de față, cetire tuturor actelor cerute de lege, parafate și oprite la dosarul căsătoriei, precum și art. 194, 195 și 196 de la capitolul VI „Despre drepturile și datoriile respective ale soților”, al titlului „Despre căsătorie”, din codul civil;
Apoi noi am întrebat pe fiecare din viitorii soți, unul după altul, dacă voiesc a se lua în căsătorie, și la întrebarea făcută, fiecare dintr'înșii a răspuns separat: **da**. În urma acestora noi am pronunțat în numele legii că părțile sunt unite prin căsătorie.
Toate cele de mai sus s'au făcut în casa comunală, în public, cu ușile deschise, în ființa următorilor doi martori: Domnul Ghiță Vasiliu, de ani 62, de profesie proprietar, domiciliat în județul Covurlui, comuna Galați, strada Răzvan Vodă No. 11, din partea soțului, și Domnul Andoni Pandele, de ani 79, de profesie liberă, domiciliat în județul Covurlui, comuna Galați, strada Română No. 70, din partea soției.
După ce am dat cetire acestui act în auzul tuturor celor de față soți și martori am subscris cu toți aceștia.
Soți: **Nachman Goldstein**; **Ita I. Rabinovici**
Martori: Gh. M. Vasiliu(?); A. Pandele
Ofițer al stării civile: U. Chausserie`,
en:`Considering that the future spouses, asked by us, declared that a marriage contract was made between them, authenticated by the District I Court of Galați, no. 426/913;
Considering that the papers placed in the file, six in number, show that the requirements of the law have been fulfilled and that there is no obstacle to the marriage; we, the civil-status officer, read out in the hearing of those present all the papers required by law, initialled and kept in the marriage file, as well as articles 194, 195 and 196 of chapter VI, "On the respective rights and duties of the spouses", of the title "On marriage" of the civil code;
Then we asked each of the future spouses, one after the other, whether they wish to take each other in marriage, and to that question each of them answered separately: **yes**. Following this we pronounced in the name of the law that the parties are united by marriage.
All the above was done in the town hall, in public, with open doors, in the presence of the following two witnesses: Mr. Ghiță Vasiliu, aged 62, property-owner, living in Covurlui county, commune of Galați, Răzvan Vodă street no. 11, on the husband's side, and Mr. Andoni Pandele, aged 79, of free profession, living in Covurlui county, commune of Galați, Română street no. 70, on the wife's side.
After we read this act out in the hearing of all those present, spouses and witnesses, we signed it with all of them.
Spouses: [signed] **Nachman Goldstein**; **Ita I. Rabinovici**
Witnesses: [signed] Gh. M. Vasiliu(?); A. Pandele
Civil-status officer: [signed] U. Chausserie`,
he:`בהתחשב בכך שבני הזוג, לשאלתנו, הצהירו שנערך ביניהם חוזה נישואים, שאושר בבית המשפט של רובע א׳ בגאלאץ, מס׳ 426/913;
ובהתחשב בכך שמהמסמכים שהופקדו בתיק, שישה במספר, עולה שדרישות החוק מולאו ושאין שום מניעה לנישואים; אנו, פקיד המרשם האזרחי, קראנו באוזני הנוכחים את כל המסמכים שהחוק דורש, שנחתמו בראשי תיבות ונשמרו בתיק הנישואים, וכן את סעיפים 194, 195 ו-196 מפרק ו׳, „על הזכויות והחובות ההדדיות של בני הזוג”, מן הכותר „על הנישואים” של החוק האזרחי;
אחר כך שאלנו כל אחד מבני הזוג, זה אחר זה, אם הם רוצים להינשא זה לזה, ולשאלה זו ענה כל אחד מהם בנפרד: **כן**. לאחר מכן הכרזנו בשם החוק שהצדדים מאוחדים בנישואים.
כל האמור לעיל נעשה בבית העירייה, בפומבי, בדלתיים פתוחות, בנוכחות שני העדים האלה: מר גיצה וסיליו, בן 62, בעל נכסים, המתגורר במחוז קוברלוי, גאלאץ, רחוב רזבן וודה מס׳ 11, מצד הבעל, ומר אנדוני פנדלה, בן 79, בעל מקצוע חופשי, המתגורר במחוז קוברלוי, גאלאץ, רחוב רומנה מס׳ 70, מצד האישה.
לאחר שקראנו תעודה זו באוזני כל הנוכחים, בני הזוג והעדים, חתמנו עליה עם כולם.
בני הזוג: [חתומים] **נחמן גולדשטיין**; **איטה י. רבינוביץ׳**
העדים: [חתומים] ג׳. מ. וסיליו(?); א. פנדלה
פקיד המרשם: [חתום] א. שוסרי`};
T.z_m1913_groom = {l:'ro',
o:`… D-l **Nahman Goldstein**, în vârstă de două zeci și opt ani, născut în comuna Galați, județul Covurlui, la anul una mie opt sute opt zeci și cinci **luna Februarie în 8**, de profesiune magaziner, domiciliat în comuna Galați, județul Covurlui, strada Vasile Lupu, fiu al D-lui **Avram I. Goldstein defunct** și al D-nei **Rebeca**, de profesiune casnică, domiciliată în comuna Galați, județul Covurlui, strada Vasile Lupu, și D-ra Ita Rabinovici …`,
en:`… Mr. **Nahman Goldstein**, aged twenty-eight, born in the commune of Galați, Covurlui county, in the year one thousand eight hundred eighty-five, **the month February, on the 8th**, storekeeper, living in the commune of Galați, Covurlui county, Vasile Lupu street, son of Mr. **Avram I. Goldstein, deceased**, and of Mrs. **Rebeca**, housewife, living in the commune of Galați, Covurlui county, Vasile Lupu street, and Miss Ita Rabinovici …`,
he:`… מר **נחמן גולדשטיין**, בן עשרים ושמונה, שנולד בגאלאץ, מחוז קוברלוי, בשנת אלף שמונה מאות שמונים וחמש, **ב-8 בחודש פברואר**, מחסנאי, המתגורר בגאלאץ, מחוז קוברלוי, רחוב ואסילה לופו, בנם של מר **אברם י. גולדשטיין המנוח** ושל גברת **רבקה**, עקרת בית, המתגוררת בגאלאץ, מחוז קוברלוי, רחוב ואסילה לופו, והעלמה איטה רבינוביץ׳ …`};
T.z_m1913_bride = {l:'ro',
o:`… și D-ra **Ita Rabinovici**, în vârstă de două zeci și trei ani, născută în comuna **Ivănești**, județul Vaslui, la anul una mie opt sute nouă zeci, de profesiune casnică, domiciliată în comuna Ivănești, județul Vaslui, fiică a D-lui **Ilie Rabinovici, defunct**, și a D-nei **Măricasa(?) defunctă** …`,
en:`… and Miss **Ita Rabinovici**, aged twenty-three, born in the commune of **Ivănești**, Vaslui county, in the year one thousand eight hundred ninety, housewife, living in the commune of Ivănești, Vaslui county, daughter of Mr. **Ilie Rabinovici, deceased**, and of Mrs. **Măricasa(?), deceased** …`,
he:`… והעלמה **איטה רבינוביץ׳**, בת עשרים ושלוש, שנולדה ב**איבנשט**, מחוז ואסלוי, בשנת אלף שמונה מאות ותשעים, עקרת בית, המתגוררת באיבנשט, מחוז ואסלוי, בתם של מר **איליה רבינוביץ׳ המנוח** ושל גברת **מריקאסה(?) המנוחה** …`};
T.z_nahman_signatures = {l:'ro',
o:`[1913, marriage act 524:] **Nachman Goldstein**
[1914, death act 1222:] **Nachman Goldstein**, iar martoru[l …]
[1914, birth act 1511:] **N. Goldstein**
[1915, birth act 1757:] **N. Goldstein**`,
en:`[1913, marriage act 524:] **Nachman Goldstein**
[1914, death act 1222:] **Nachman Goldstein** [beside it, the clerk's words: "and the witness …"]
[1914, birth act 1511:] **N. Goldstein**
[1915, birth act 1757:] **N. Goldstein**`,
he:`[1913, רישום נישואים 524:] **נחמן גולדשטיין**
[1914, רישום פטירה 1222:] **נחמן גולדשטיין** [לידו מילות הפקיד: „והעד …”]
[1914, רישום לידה 1511:] **נ. גולדשטיין**
[1915, רישום לידה 1757:] **נ. גולדשטיין**`};

T.act1914_1222 = {l:'ro',
o:`[Margin:] 1222. **Avram Nachman Goldștein**
ACT DE MOARTE. Din anul una mie nouă sute patrusprezece luna Septembre în două sprezece zile, ora nouă înainte amiazi. În ziua de **zece Septembrie** anul curent la orele zece după amiazi **s'a născut fără viață** la casa din strada Vasile Lupu No. 6, D-l **Avram N. Goldștein**, domiciliat în comuna Galați județul Covurlui strada Vasile Lupu No. 6, născut în comuna Galați județul Covurlui **din părinți Nachman și Etty**.
Moartea a fost verificată de noi și de Domnul Medic verificator A. Romanescu care a și liberat certificatul No. 1222 din două sprezece Septembre anul curent.
Această declarațiune ne-a fost făcută de următorii martori: D-l Nachman Goldștein de ani 30 de profesie funcționar domiciliat în comuna Galați județul Covurlui strada Vasile Lupu No. 6 și D-l Moise Buruhovici de ani 70 de profesie muncitor domiciliat în comuna Galați județul Covurlui strada Minerală No. 2, care după ce li l'am cetit acest act l'au subscris împreună cu noi Grigore Guțu Consilier Comunal și Ofițer Stărei Civile a Comunei Galați, Județul Covurlui, iar martorul al doilea a pus degetul neștiind carte.
Martori: **Nachman Goldstein**; x Moise Buruhovici. Ofițer: Gr. Guțu
[Bottom of the page:] Născut mort. Dr. [signature illegible]`,
en:`[Margin:] 1222. **Avram Nachman Goldștein**
DEATH ACT. Of the year one thousand nine hundred fourteen, the month September, on the twelfth day, at nine o'clock in the morning. On **the tenth of September** of this year, at ten o'clock in the evening, there **was born without life** in the house in Vasile Lupu street no. 6 Mr. **Avram N. Goldștein**, living in the commune of Galați, Covurlui county, Vasile Lupu street no. 6, born in the commune of Galați, Covurlui county, **of the parents Nachman and Etty**.
The death was verified by us and by the verifying physician A. Romanescu, who also issued certificate no. 1222 of the twelfth of September of this year.
This declaration was made to us by the following witnesses: Mr. Nachman Goldștein, aged 30, clerk, living in the commune of Galați, Covurlui county, Vasile Lupu street no. 6, and Mr. Moise Buruhovici, aged 70, labourer, living in the commune of Galați, Covurlui county, Minerală street no. 2, who, after we read this act to them, signed it together with us, Grigore Guțu, communal councillor and civil-status officer of the commune of Galați, Covurlui county; the second witness put his finger, not knowing how to write.
Witnesses: [signed] **Nachman Goldstein**; x Moise Buruhovici [his mark]. Officer: Gr. Guțu
[Bottom of the page:] Stillborn. Dr. [signature illegible]`,
he:`[בשוליים:] 1222. **אברם נחמן גולדשטיין**
תעודת פטירה. בשנת אלף תשע מאות וארבע עשרה, בחודש ספטמבר, ביום השנים עשר, בשעה תשע לפני הצהריים. ביום **עשרה בספטמבר** השנה, בשעה עשר בערב, **נולד ללא רוח חיים** בבית ברחוב ואסילה לופו מס׳ 6 מר **אברם נ. גולדשטיין**, תושב גאלאץ, מחוז קוברלוי, רחוב ואסילה לופו מס׳ 6, שנולד בגאלאץ, מחוז קוברלוי, **להורים נחמן ואטי**.
המוות אומת על ידינו ועל ידי הרופא המאמת א. רומנסקו, שגם הוציא את האישור מס׳ 1222 משנים עשר בספטמבר השנה.
ההצהרה נמסרה לנו על ידי העדים האלה: מר נחמן גולדשטיין, בן 30, פקיד, המתגורר בגאלאץ, מחוז קוברלוי, רחוב ואסילה לופו מס׳ 6, ומר משה בורוכוביץ׳, בן 70, פועל, המתגורר בגאלאץ, מחוז קוברלוי, רחוב מינרלה מס׳ 2, שחתמו על תעודה זו, אחרי שקראנו אותה באוזניהם, יחד איתנו, גריגורה גוצו, חבר מועצת העיר ופקיד המרשם האזרחי של גאלאץ, מחוז קוברלוי; העד השני הטביע את אצבעו, כי אינו יודע קרוא וכתוב.
העדים: [חתום] **נחמן גולדשטיין**; x משה בורוכוביץ׳ [סימנו]. הפקיד: גר׳ גוצו
[בתחתית הדף:] נולד מת. ד״ר [חתימה לא קריאה]`,
n:{he:'מילות הטופס מודפסות בחותמת דהויה; כתב היד ברור.', en:'The words of the form are a faint rubber stamp; the handwriting is clear.'}};
T.act1914_1511 = {l:'ro',
o:`[Margin:] 1511. **Mariesa Nahman Goldstein**
ACT DE NAȘTERE. Din anul una mie nouă sute patrusprezece, luna Septembre în două spre zece zile, orele unsprezece trei sferturi a.m. În ziua de **unsprezece [ale] presentei luni**, orele patru post meridiane s'a născut la casa părinților săi un copil de sex femenin căruia i s'a dat prenumele de **Mariasa(?)** numele de familie fiind Golștein, fica legitimă a D-lui **Nahman Golștein** de 30 ani, de profesie func. Comercial și a D-nei **Etti Golștein născută Ilie Rabinovici** de 22 ani, de profesie Casnică, ambii domiciliați în Galați strada Vasile Lupu No. 6, nașterea ne-a fost declarată de tatăl [care ne-a înfățoșat copilul].
[Această declarațiune a fost făcută în prezența] martorilor: D-l Max Iarovici de 43 ani, magasiner, strada Tecuci No. 58 și D-l Theodor Dimitriu de 43 ani, funcționar, strada Muzicei No. 37, cari după ce li s'au cetit actul l'au subscris împreună cu declarantele și cu noi Grigore Guțu Consilier Comunal și Ofițer al stărei civile comunei Galați Județul Covurlui.
Declarante: **N. Goldstein**. Martori: M. Iarovici; T. Dimitriu. Ofițer: Gr. Guțu`,
en:`[Margin:] 1511. **Mariesa Nahman Goldstein**
BIRTH ACT. Of the year one thousand nine hundred fourteen, the month September, on the twelfth day, at a quarter to twelve in the morning. On **the eleventh of the present month**, at four o'clock in the afternoon, there was born in her parents' house a child of female sex, who was given the first name **Mariasa(?)**, the family name being Golștein, legitimate daughter of Mr. **Nahman Golștein**, aged 30, commercial clerk, and of Mrs. **Etti Golștein, née Ilie Rabinovici**, aged 22, housewife, both living in Galați, Vasile Lupu street no. 6; the birth was declared to us by the father [who presented the child to us].
[This declaration was made in the presence of] the witnesses: Mr. Max Iarovici, aged 43, storekeeper, Tecuci street no. 58, and Mr. Theodor Dimitriu, aged 43, clerk, Muzicii street no. 37, who, after the act was read to them, signed it together with the declarant and with us, Grigore Guțu, communal councillor and civil-status officer of the commune of Galați, Covurlui county.
Declarant: [signed] **N. Goldstein**. Witnesses: M. Iarovici; T. Dimitriu. Officer: Gr. Guțu`,
he:`[בשוליים:] 1511. **מריאסה נחמן גולדשטיין**
תעודת לידה. בשנת אלף תשע מאות וארבע עשרה, בחודש ספטמבר, ביום השנים עשר, בשעה רבע לשתים עשרה לפני הצהריים. ב**אחד עשר בחודש זה**, בשעה ארבע אחרי הצהריים, נולדה בבית הוריה ילדה ממין נקבה, שניתן לה השם הפרטי **מריאסה(?)**, ושם משפחתה גולשטיין, בתם החוקית של מר **נחמן גולשטיין**, בן 30, פקיד מסחרי, ושל גברת **אטי גולשטיין לבית איליה רבינוביץ׳**, בת 22, עקרת בית, המתגוררים שניהם בגאלאץ, רחוב ואסילה לופו מס׳ 6; על הלידה הצהיר לפנינו האב [שהציג לפנינו את הילדה].
[ההצהרה נמסרה בנוכחות] העדים: מר מקס ירוביץ׳, בן 43, מחסנאי, רחוב טקוץ׳ מס׳ 58, ומר תאודור דימיטריו, בן 43, פקיד, רחוב מוזיצ׳יי מס׳ 37, שחתמו על התעודה, אחרי שנקראה באוזניהם, יחד עם המצהיר ואיתנו, גריגורה גוצו, חבר מועצת העיר ופקיד המרשם האזרחי של גאלאץ, מחוז קוברלוי.
המצהיר: [חתום] **נ. גולדשטיין**. העדים: מ. ירוביץ׳; ת. דימיטריו. הפקיד: גר׳ גוצו`,
n:{he:'מילות הטופס מודפסות בחותמת דהויה מאוד; במקומות שאינם קריאים השלמנו (בסוגריים) לפי אותו טופס משנת 1915.', en:'The words of the form are a very faint rubber stamp; where they cannot be read we completed them (in brackets) from the same form of 1915.'}};
T.act1915_1001 = {l:'ro',
o:`[Margin:] 1001. **Mariesa Nathan Goldștein**
ACT DE MOARTE. Din anul una mie nouă sute cinci-spre-zece, luna Iulie în șapte zile, ora nouă înainte amiazi. În ziua de **cinci Iulie** anul curent la orele zece jumătate înainte amiazi, a încetat din viață la casa din strada Vasile Lupu No. 6, D-a **Mariesa N. Goldștein în vârstă de nouă luni** [profession and marriage struck out], domiciliată în comuna Galați județul Covurlui strada Vasile Lupu No. 6, născută în comuna Galați județul Covurlui **din părinți Nathan și Etti Goldștein**.
Moartea a fost verificată de noi și de Domnul Medic verificator A. Romanescu care a și liberat certificatul No. 1001 din șapte Iulie anul curent.
Această declarațiune ne-a fost făcută de următorii martori: D-l Alter Bercu de ani 58 de profesie cismar domiciliat în comuna Galați județul Covurlui strada Israelită No. 40; și D-l Moise Buruhovici de ani 70 de profesie muncitor domiciliat în comuna Galați județul Covurlui strada Minerală No. 2, care după ce li l'am cetit acest act l'au subscris împreună cu noi Grigore Guțu Consilier Comunal și Ofițer Stărei Civile, Comunei Galați, Județul Covurlui, iar martori au pus degetul neștiind carte.
Martori: x Alter Bercu; x Moise Buruhovici. Ofițer al stărei civile: Gr. Guțu
[Bottom of the page:] Enterită cronică. Dr. [signature]`,
en:`[Margin:] 1001. **Mariesa Nathan Goldștein**
DEATH ACT. Of the year one thousand nine hundred fifteen, the month July, on the seventh day, at nine o'clock in the morning. On **the fifth of July** of this year, at half past ten in the morning, there died in the house in Vasile Lupu street no. 6 **Mariesa N. Goldștein, aged nine months** [profession and marriage struck out], living in the commune of Galați, Covurlui county, Vasile Lupu street no. 6, born in the commune of Galați, Covurlui county, **of the parents Nathan and Etti Goldștein**.
The death was verified by us and by the verifying physician A. Romanescu, who also issued certificate no. 1001 of the seventh of July of this year.
This declaration was made to us by the following witnesses: Mr. Alter Bercu, aged 58, bootmaker, living in the commune of Galați, Covurlui county, Israelită street no. 40, and Mr. Moise Buruhovici, aged 70, labourer, living in the commune of Galați, Covurlui county, Minerală street no. 2, who, after we read this act to them, signed it together with us, Grigore Guțu, communal councillor and civil-status officer of the commune of Galați, Covurlui county; the witnesses put their fingers, not knowing how to write.
Witnesses: x Alter Bercu; x Moise Buruhovici [their marks]. Civil-status officer: Gr. Guțu
[Bottom of the page:] Chronic enteritis. Dr. [signature]`,
he:`[בשוליים:] 1001. **מריאסה נתן גולדשטיין**
תעודת פטירה. בשנת אלף תשע מאות וחמש עשרה, בחודש יולי, ביום השביעי, בשעה תשע לפני הצהריים. ביום **חמישה ביולי** השנה, בשעה עשר וחצי לפני הצהריים, הלכה לעולמה בבית ברחוב ואסילה לופו מס׳ 6 **מריאסה נ. גולדשטיין, בת תשעה חודשים** [המילים על מקצוע ונישואים נמחקו], תושבת גאלאץ, מחוז קוברלוי, רחוב ואסילה לופו מס׳ 6, שנולדה בגאלאץ, מחוז קוברלוי, **להורים נתן ואטי גולדשטיין**.
המוות אומת על ידינו ועל ידי הרופא המאמת א. רומנסקו, שגם הוציא את האישור מס׳ 1001 משבעה ביולי השנה.
ההצהרה נמסרה לנו על ידי העדים האלה: מר אלטר ברקו, בן 58, סנדלר, המתגורר בגאלאץ, מחוז קוברלוי, רחוב ישראליטה מס׳ 40, ומר משה בורוכוביץ׳, בן 70, פועל, המתגורר בגאלאץ, מחוז קוברלוי, רחוב מינרלה מס׳ 2, שחתמו על תעודה זו, אחרי שקראנו אותה באוזניהם, יחד איתנו, גריגורה גוצו, חבר מועצת העיר ופקיד המרשם האזרחי של גאלאץ, מחוז קוברלוי; העדים הטביעו את אצבעותיהם, כי אינם יודעים קרוא וכתוב.
העדים: x אלטר ברקו; x משה בורוכוביץ׳ [סימניהם]. פקיד המרשם: גר׳ גוצו
[בתחתית הדף:] דלקת מעיים כרונית. ד״ר [חתימה]`,
n:{he:'הפקיד כתב „נתן” במקום „נחמן”; הכתובת, האם והילדה הן של אותה משפחה.', en:'The clerk wrote "Nathan" for "Nahman"; the address, the mother and the child are those of the same family.'}};
T.act1915_1757 = {l:'ro',
o:`[Margin:] 1757. **Beti Naiman Goldstein**
[Margin, a later hand:] Căsătorită cu **Iancu R. Itcovici** în Municipiul Galați la **14 Martie 1940** act Nr. 288. Martie 1940/27 zile. Ofițer al St. civile [signature]. Șef Serviciu [signature]
Registrul Stării Civile pentru Nașteri
ACT DE NAȘTERE. Din anul una mie nouă sute cinci-spre-zece, luna Octombrie în două zeci și opt zile, orele unsprezece jumătate a.m. În ziua de **două zeci și șase ale curentei luni**, orele șase post meridiane s'a născut la casa părinților săi, un copil de sex femenin căruia i s'a dat prenumele de **Beti** numele de familie fiind Goldstein, fiică legitimă a D-lui **Naiman Goldstein** de 31 ani, de profesie funcț. comercial și a D-nei **Ety Goldstein născută Rabinovici** de 25 ani, de profesie casnică, ambii domiciliați în Galați, strada Vasile Lupu No. 6, nașterea ne-a fost declarată de tatăl care ne-a înfățoșat copilul.
Această declarațiune a fost făcută în prezența martorilor: D-l Teodor Dimitriu de 44 ani, de profesie funcționar domiciliat în Galați, strada Muzicei No. 37 și D-l Andone Pandele de 80 ani, de profesie liberă domiciliat în Galați, strada Română No. 70, cari după ce li s'au cetit actul, l'au subscris împreună cu declarantele și cu noi Grigore Guțu, Consilier Comunal și Ofițer al stărei civile comunei Galați, Județul Covurlui.
Declarant: **N. Goldstein**. Martori: T. Dimitriu; A. Pandele. Ofițer al stărei civile: Gr. Guțu`,
en:`[Margin:] 1757. **Beti Naiman Goldstein**
[Margin, a later hand:] Married to **Iancu R. Itcovici** in the Municipality of Galați on **14 March 1940**, act no. 288. 27 March 1940. Civil-status officer [signature]. Head of service [signature]
Civil-status register for births
BIRTH ACT. Of the year one thousand nine hundred fifteen, the month October, on the twenty-eighth day, at half past eleven in the morning. On **the twenty-sixth of this month**, at six o'clock in the evening, there was born in her parents' house a child of female sex, who was given the first name **Beti**, the family name being Goldstein, legitimate daughter of Mr. **Naiman Goldstein**, aged 31, commercial clerk, and of Mrs. **Ety Goldstein, née Rabinovici**, aged 25, housewife, both living in Galați, Vasile Lupu street no. 6; the birth was declared to us by the father, who presented the child to us.
This declaration was made in the presence of the witnesses: Mr. Teodor Dimitriu, aged 44, clerk, living in Galați, Muzicii street no. 37, and Mr. Andone Pandele, aged 80, of free profession, living in Galați, Română street no. 70, who, after the act was read to them, signed it together with the declarant and with us, Grigore Guțu, communal councillor and civil-status officer of the commune of Galați, Covurlui county.
Declarant: [signed] **N. Goldstein**. Witnesses: T. Dimitriu; A. Pandele. Civil-status officer: Gr. Guțu`,
he:`[בשוליים:] 1757. **בטי נחמן גולדשטיין**
[בשוליים, ביד מאוחרת:] נישאה ל**יאנקו ר. איצקוביץ׳** בעיריית גאלאץ ב-**14 במרץ 1940**, רישום מס׳ 288. 27 במרץ 1940. פקיד המרשם האזרחי [חתימה]. ראש השירות [חתימה]
ספר המרשם האזרחי ללידות
תעודת לידה. בשנת אלף תשע מאות וחמש עשרה, בחודש אוקטובר, ביום העשרים ושמונה, בשעה אחת עשרה וחצי לפני הצהריים. ב**עשרים ושישה בחודש זה**, בשעה שש בערב, נולדה בבית הוריה ילדה ממין נקבה, שניתן לה השם הפרטי **בטי**, ושם משפחתה גולדשטיין, בתם החוקית של מר **נחמן (Naiman) גולדשטיין**, בן 31, פקיד מסחרי, ושל גברת **אטי גולדשטיין לבית רבינוביץ׳**, בת 25, עקרת בית, המתגוררים שניהם בגאלאץ, רחוב ואסילה לופו מס׳ 6; על הלידה הצהיר לפנינו האב, שהציג לפנינו את הילדה.
ההצהרה נמסרה בנוכחות העדים: מר תאודור דימיטריו, בן 44, פקיד, המתגורר בגאלאץ, רחוב מוזיצ׳יי מס׳ 37, ומר אנדונה פנדלה, בן 80, בעל מקצוע חופשי, המתגורר בגאלאץ, רחוב רומנה מס׳ 70, שחתמו על התעודה, אחרי שנקראה באוזניהם, יחד עם המצהיר ואיתנו, גריגורה גוצו, חבר מועצת העיר ופקיד המרשם האזרחי של גאלאץ, מחוז קוברלוי.
המצהיר: [חתום] **נ. גולדשטיין**. העדים: ת. דימיטריו; א. פנדלה. פקיד המרשם: גר׳ גוצו`};
T.z_betty_margin = {l:'ro',
o:`Căsătorită cu **Iancu R. Itcovici** în Municipiul Galați la **14 Martie 1940** act Nr. 288. Martie 1940/27 zile. Ofițer al St. civile [signature]`,
en:`Married to **Iancu R. Itcovici** in the Municipality of Galați on **14 March 1940**, act no. 288. 27 March 1940. Civil-status officer [signature]`,
he:`נישאה ל**יאנקו ר. איצקוביץ׳** בעיריית גאלאץ ב-**14 במרץ 1940**, רישום מס׳ 288. 27 במרץ 1940. פקיד המרשם האזרחי [חתימה]`};
T.act1917_182 = {l:'ro',
o:`[Margin:] 182. **Tony Naiman Goldștein**
[Margin, a later hand:] Căsătorită cu **Zalmanovici Lupu** în Galați la **30 Martie 1943**. act. 240. — 2 August 943. Of. St. civ. [signature]. Șef serviciu [signature]
Registru stărei civile pentru născuți
ACT DE NAȘTERE. Din anul una mie nouă sute șapte-spre-zece, luna Ianuarie în două zeci zile, orele patru post meridiane. În ziua de **nouă spre zece ale curentei luni**, orele nouă ante meridiane s'a născut la casa părinților săi, un copil de sex femenin căruia i s'a dat prenumele de **Tony** numele de familie fiind Goldstein, fiică legitimă a D-lui **Naiman Goldstein** de 32 ani, de profesie magaziner și a D-nei **Eti Goldstein născută Rabinovici** de 25 ani, de profesie casnică, ambii domiciliați în Galați, strada Dogăriei No. 68, nașterea ne-a fost declarată de D-na Rașela Cohn de ani 37 moașă strada Independenței N° 38 care ne-a înfățoșat copilul.
Această declarațiune a fost făcută în prezența martorilor: D-l Sterea Mălinescu de 35 ani, de profesie funcționar domiciliat în Galați, strada Movilei No. 79 și D-l Constantin Câmpianu de 61 ani, de profesie liberă domiciliat în Galați, strada Piața Moruzi No. 3, cari după ce li s'au cetit actul, l'au subscris împreună cu declarantele și cu noi Grigore Guțu, Consilier Comunal și Ofițer al stărei civile comunei Galați, Județul Covurlui.
Declarant: Raschel Kohn. Martori: St. T. Mălin[escu]; C. Câmpianu. Ofițer al stărei civile: Gr. Guțu`,
en:`[Margin:] 182. **Tony Naiman Goldștein**
[Margin, a later hand:] Married to **Zalmanovici Lupu** in Galați on **30 March 1943**, act 240. — 2 August 1943. Civil-status officer [signature]. Head of service [signature]
Civil-status register for births
BIRTH ACT. Of the year one thousand nine hundred seventeen, the month January, on the twentieth day, at four o'clock in the afternoon. On **the nineteenth of this month**, at nine o'clock in the morning, there was born in her parents' house a child of female sex, who was given the first name **Tony**, the family name being Goldstein, legitimate daughter of Mr. **Naiman Goldstein**, aged 32, storekeeper, and of Mrs. **Eti Goldstein, née Rabinovici**, aged 25, housewife, both living in Galați, Dogăriei street no. 68; the birth was declared to us by Mrs. Rașela Cohn, aged 37, midwife, Independenței street no. 38, who presented the child to us.
This declaration was made in the presence of the witnesses: Mr. Sterea Mălinescu, aged 35, clerk, living in Galați, Movilei street no. 79, and Mr. Constantin Câmpianu, aged 61, of free profession, living in Galați, Piața Moruzi no. 3, who, after the act was read to them, signed it together with the declarant and with us, Grigore Guțu, communal councillor and civil-status officer of the commune of Galați, Covurlui county.
Declarant: [signed] Raschel Kohn. Witnesses: St. T. Mălin[escu]; C. Câmpianu. Civil-status officer: Gr. Guțu`,
he:`[בשוליים:] 182. **טוני נחמן גולדשטיין**
[בשוליים, ביד מאוחרת:] נישאה ל**זלמנוביץ׳ לופו** בגאלאץ ב-**30 במרץ 1943**, רישום 240. — 2 באוגוסט 1943. פקיד המרשם האזרחי [חתימה]. ראש השירות [חתימה]
ספר המרשם האזרחי ללידות
תעודת לידה. בשנת אלף תשע מאות ושבע עשרה, בחודש ינואר, ביום העשרים, בשעה ארבע אחרי הצהריים. ב**תשעה עשר בחודש זה**, בשעה תשע בבוקר, נולדה בבית הוריה ילדה ממין נקבה, שניתן לה השם הפרטי **טוני**, ושם משפחתה גולדשטיין, בתם החוקית של מר **נחמן (Naiman) גולדשטיין**, בן 32, מחסנאי, ושל גברת **אטי גולדשטיין לבית רבינוביץ׳**, בת 25, עקרת בית, המתגוררים שניהם בגאלאץ, רחוב דוגריי מס׳ 68; על הלידה הצהירה לפנינו גברת רשלה כהן, בת 37, מיילדת, רחוב אינדפנדנציי מס׳ 38, שהציגה לפנינו את הילדה.
ההצהרה נמסרה בנוכחות העדים: מר סטריה מלינסקו, בן 35, פקיד, המתגורר בגאלאץ, רחוב מוביליי מס׳ 79, ומר קונסטנטין קימפיאנו, בן 61, בעל מקצוע חופשי, המתגורר בגאלאץ, כיכר מורוזי מס׳ 3, שחתמו על התעודה, אחרי שנקראה באוזניהם, יחד עם המצהירה ואיתנו, גריגורה גוצו, חבר מועצת העיר ופקיד המרשם האזרחי של גאלאץ, מחוז קוברלוי.
המצהירה: [חתומה] רשל כהן. העדים: סט. ט. מלינ[סקו]; ק. קימפיאנו. פקיד המרשם: גר׳ גוצו`};
T.z_tony_margin = {l:'ro',
o:`Căsătorită cu **Zalmanovici Lupu** în Galați la **30 Martie 1943**. act. 240. — 2 August 943. Of. St. civ. [signature]`,
en:`Married to **Zalmanovici Lupu** in Galați on **30 March 1943**, act 240. — 2 August 1943. Civil-status officer [signature]`,
he:`נישאה ל**זלמנוביץ׳ לופו** בגאלאץ ב-**30 במרץ 1943**, רישום 240. — 2 באוגוסט 1943. פקיד המרשם האזרחי [חתימה]`};

T.voters1919_nahman = {l:'ro',
o:`[Row | name | occupation | age | street | house no. | certificate]
Ioan Oprea | muncitor | 45 | ancorei | 6 | 206
Ioan Vasiliu | ag sanitar | 43 | șalupei | 1 | 207
3200 | Nathan Clain | tamplar | 46 | plevnei | 10 | 208
Huliu H Rabinovici | funcționar | 35 | machedon | 15 | 209
Alexand. Gheorg. | prop | 34 | jupiter | 14 | 210
**[3203] Goldștain Nachman | com. | 34 | dogăriei | 65 | 211**
David Tipkis | „ | 44 | [dogăriei] | 42 | 212
Iancu Babuscă | [„] | 26 | dacului | 2 | 213
Stănescu Ioan | navigație | 34 | portului | — | 214
Matcaș Gherasim | grădinar | 47 | [portului] | — | 215
Iasu Manulatu | muncitor | 34 | sculpturei | 2 | 216
Gh-ghe Marinescu | ferar | 32 | vasil lupu | 14 | 217
Velea Gheorghe | lăcătuș | 32 | [vasil lupu] | 14 | 218
Custache Spiridon | muncitor | 65 | [vasil lupu] | 4 | 219`,
en:`[The columns are: name, occupation, age, street, house number, number of the voter's certificate. The family's row:]
**[No. 3203] Goldștain Nachman – merchant – 34 – Dogăriei [street] – 65 – [certificate] 211**
[The neighbours in the list: a labourer, a health officer, a carpenter, a clerk, a property-owner, a sailor, a gardener, a blacksmith, a locksmith.]`,
he:`[הטורים: שם, מקצוע, גיל, רחוב, מספר בית, מספר תעודת הבוחר. השורה של המשפחה:]
**[מס׳ 3203] גולדשטיין נחמן – סוחר – 34 – [רחוב] דוגריי – 65 – [תעודה] 211**
[שכניו ברשימה: פועל, פקח בריאות, נגר, פקיד, בעל נכסים, ימאי, גנן, נפח, מסגר.]`,
n:{he:'מספרי השורות מודפסים רק בכל עשר שורות: 3200 הוא נתן קליין, ולכן נחמן הוא 3203. „com.” הוא קיצור של comersant – סוחר. רחוב ריק פירושו „כנ״ל”.', en:'Row numbers are printed only every ten rows: 3200 is Nathan Clain, so Nachman is 3203. "com." is short for comersant, merchant. An empty street means "the same as above".'}};

T.np_ecoul1939 = {l:'ro',
o:`**Un tânăr gălățean s'a înecat într'o baltă lângă com. Pisica**
Pe malul opus al Dunărei la 8 km. depărtare de comuna Pisica-Tulcea s'a întâmplat eri o tragică nenorocire care a costat viața unui tânăr gălățean.
Tânărul **Abram Goldștein în etate de 20 ani din Galați str. Ceraș**, a plecat într'o excursie însoțit de mai mulți prieteni.
Ajunși la niște bălți din apropierea comunei Pisica, tinerii s'au desbrăcat pentru a se scălda.
Tânărul Goldștein fiind prins într'un vârtej înainte de a i se putea veni în ajutor s'a înecat.
După o oră de la întâmplarea nenorocirei cadavrul nefericitei victime a fost pescuit.
Parchetul tribunalului Tulcea a autoziat [autorizat] înmormântarea dispunând predarea cadavrului familiei.`,
en:`**A young man from Galați drowned in a pond near the commune of Pisica**
On the opposite bank of the Danube, 8 km from the commune of Pisica (Tulcea), a tragic misfortune happened yesterday that cost the life of a young man from Galați.
The young **Abram Goldștein, aged 20, of Galați, Ceraș street**, had gone on an excursion with several friends.
When they reached some ponds near the commune of Pisica, the young men undressed to bathe.
Young Goldștein was caught in a whirlpool and drowned before anyone could come to his aid.
An hour after the accident the body of the unfortunate victim was recovered.
The prosecutor's office of the Tulcea court authorised the burial and ordered the body handed over to the family.`,
he:`**צעיר מגאלאץ טבע בביצה ליד הכפר פיסיקה**
על הגדה שמנגד של הדנובה, במרחק 8 ק״מ מהכפר פיסיקה (טולצ׳ה), אירע אתמול אסון טרגי שעלה בחייו של צעיר מגאלאץ.
הצעיר **אברם גולדשטיין, בן 20, מגאלאץ, רחוב צ׳ראש**, יצא לטיול בלוויית כמה חברים.
כשהגיעו לביצות בקרבת הכפר פיסיקה, התפשטו הצעירים כדי לרחוץ.
הצעיר גולדשטיין נלכד במערבולת, וטבע לפני שיכלו לבוא לעזרתו.
שעה לאחר האסון נמשתה גופתו של הקורבן האומלל.
הפרקליטות של בית הדין בטולצ׳ה התירה את הקבורה והורתה למסור את הגופה למשפחה.`};

T.mo1907_ilie = {l:'ro',
o:`No. 14.941. 1907, Iunie 7.
Ministerul exprimă viuile sale mulțumiri persoanelor cari au contribuit pentru a veni în ajutorul construcțiunii localului de spital rural din comuna **Pungești**, județul Vasluiu, și anume:
[…]
65. D-lui Gh. Cazaban, din comuna București, care a contribuit cu lei 2.
66. D-lui V. V. Mora, din comuna Vasluiu, care a contribuit cu lei 2.
**67. D-lui Ilie Rabinovici, din comuna Ivănești, care a contribuit cu lei 4.**
68. D-lui Herșcu Avr. Nistor, din comuna Ivănești, care a contribuit cu lei 4.
69. D-lui Zisu Nistor, din comuna Ivănești, care a contribuit cu lei 4.`,
en:`No. 14,941. 7 June 1907.
The Ministry expresses its warm thanks to the persons who contributed to help build the rural hospital in the commune of **Pungești**, Vaslui county, namely:
[…]
65. Mr. Gh. Cazaban, of the commune of Bucharest, who contributed 2 lei.
66. Mr. V. V. Mora, of the commune of Vaslui, who contributed 2 lei.
**67. Mr. Ilie Rabinovici, of the commune of Ivănești, who contributed 4 lei.**
68. Mr. Herșcu Avr. Nistor, of the commune of Ivănești, who contributed 4 lei.
69. Mr. Zisu Nistor, of the commune of Ivănești, who contributed 4 lei.`,
he:`מס׳ 14,941. 7 ביוני 1907.
המשרד מביע את תודתו החמה לאנשים שתרמו לעזרת הבנייה של בית החולים הכפרי בכפר **פונגשט**, מחוז ואסלוי, ואלה הם:
[…]
65. מר ג׳. קזבן, מבוקרשט, שתרם 2 ליי.
66. מר ו. ו. מורה, מוואסלוי, שתרם 2 ליי.
**67. מר איליה רבינוביץ׳, מאיבנשט, שתרם 4 ליי.**
68. מר הרשקו אבר׳ ניסטור, מאיבנשט, שתרם 4 ליי.
69. מר זיסו ניסטור, מאיבנשט, שתרם 4 ליי.`};

T.act1911_bacau120 = {l:'ro',
o:`[Margin:] **Meier Avram Aizenfrați cu D-șora Clara Rabinovici**
Registru Stării Civile pentru Căsătoriți
No. 120. Din anul una mie nouă sute unsprezece, luna Septembre, ziua patrusprezece, la orele zece ante meridiane. Act de căsătoria Domnului **Meier Avram Aizenfrați**, căsătoria întâi, de ani două zeci și șase, de profesie funcționar comercial, născut în Comuna Valea Rea Jud. Bacău, domiciliat în Comuna Bacău, strada Costachi Negri No. 4, fiu al D-lui **Marcu Aizenfrați**, de profesie credincios, domiciliat în Comuna Bacău, strada Costachi Negri No. 4, și al D-nei **Ghitla Aizinfratzi**, de profesie fără, domiciliată în Comuna Bacău, strada Costachi Negri No. 4,
și a D-șorei **Clara Rabinovici**, căsătoria întâi, de ani două zeci și doi, de profesie fără, născută în Comuna Ivănești Jud. Vaslui, domiciliată în Comuna Ivănești, fiică a D-lui **Ilie Rabinovici**, de profesie comerciant, domiciliat în Comuna Ivănești, și a D-nei **Mariasa(?) Rabinovici**, de profesie fără, domiciliată în Comuna Ivănești.
Cei de față contractanți ne-au declarat că s'a făcut contract de căsătorie, care prezentat în original s'au văzut autentificat de Jud. ocol. I Bacău sub No. 461(?)/911.
Actele preliminarii sunt: 1) Publicațiunea făcută fără opoziție în această Comună în ziua de una ale lunii August, anul 1911; 2) Certificatul Primăriei Comunei Ivănești No. 688/911, de facerea publicatului fără opoziție; 3) Extractul după actul de naștere a viitorului soț legalizat de Primăria Comunei Valea Rea sub No. 3740(?)/911 și 4) Actul doveditor nașterei viitoarei soții redijat de Primăria Comunei Ivănești sub No. 600(?)/911.
Declarațiunea celor doi martori prezenți la celebrarea căsătoriei civile din care se constată că viitorii soți nu sunt rude. [The act continues on the next page, which we do not have.]`,
en:`[Margin:] **Meier Avram Aizenfrați with Miss Clara Rabinovici**
Civil-status register for marriages
No. 120. Of the year one thousand nine hundred eleven, the month September, the fourteenth day, at ten o'clock in the morning. Marriage act of Mr. **Meier Avram Aizenfrați**, first marriage, aged twenty-six, commercial clerk, born in the commune of Valea Rea, Bacău county, living in the commune of Bacău, Costachi Negri street no. 4, son of Mr. **Marcu Aizenfrați**, "credincios" [man of trust], living in the commune of Bacău, Costachi Negri street no. 4, and of Mrs. **Ghitla Aizinfratzi**, without profession, living in the commune of Bacău, Costachi Negri street no. 4,
and of Miss **Clara Rabinovici**, first marriage, aged twenty-two, without profession, born in the commune of Ivănești, Vaslui county, living in the commune of Ivănești, daughter of Mr. **Ilie Rabinovici**, merchant, living in the commune of Ivănești, and of Mrs. **Mariasa(?) Rabinovici**, without profession, living in the commune of Ivănești.
The contracting parties here present declared to us that a marriage contract was made, which was shown in the original and seen to be authenticated by the District I Court of Bacău under no. 461(?)/911.
The preliminary acts are: 1) the banns, published without opposition in this commune on the first of August 1911; 2) the certificate of the town hall of the commune of Ivănești no. 688/911, that the banns were published without opposition; 3) the extract of the birth act of the future husband, certified by the town hall of the commune of Valea Rea under no. 3740(?)/911; and 4) the act proving the birth of the future wife, drawn up by the town hall of the commune of Ivănești under no. 600(?)/911.
The declaration of the two witnesses present at the civil marriage, which establishes that the future spouses are not relatives. [The act continues on the next page, which we do not have.]`,
he:`[בשוליים:] **מאיר אברם אייזנפרץ׳ עם העלמה קלרה רבינוביץ׳**
ספר המרשם האזרחי לנישואים
מס׳ 120. בשנת אלף תשע מאות ואחת עשרה, בחודש ספטמבר, ביום הארבעה עשר, בשעה עשר לפני הצהריים. תעודת נישואים של מר **מאיר אברם אייזנפרץ׳**, נישואים ראשונים, בן עשרים ושש, פקיד מסחרי, שנולד בוואלאה ראה, מחוז בקאו, ומתגורר בבקאו, רחוב קוסטאקה נגרי מס׳ 4, בנם של מר **מרקו אייזנפרץ׳**, „credincios” [איש אמון], המתגורר בבקאו, רחוב קוסטאקה נגרי מס׳ 4, ושל גברת **גיטלה אייזנפרץ׳**, ללא מקצוע, המתגוררת בבקאו, רחוב קוסטאקה נגרי מס׳ 4,
ושל העלמה **קלרה רבינוביץ׳**, נישואים ראשונים, בת עשרים ושתיים, ללא מקצוע, שנולדה באיבנשט, מחוז ואסלוי, ומתגוררת באיבנשט, בתם של מר **איליה רבינוביץ׳**, סוחר, המתגורר באיבנשט, ושל גברת **מריאשה(?) רבינוביץ׳**, ללא מקצוע, המתגוררת באיבנשט.
הצדדים הנוכחים הצהירו לפנינו שנערך חוזה נישואים, שהוצג במקור ונראה שאושר בבית המשפט של רובע א׳ בבקאו, מס׳ 461(?)/911.
המסמכים המוקדמים הם: 1) הודעת הנישואים, שפורסמה בלא התנגדות בעיר זו באחד באוגוסט 1911; 2) אישור עיריית איבנשט מס׳ 688/911 שההודעה פורסמה בלא התנגדות; 3) תמצית תעודת הלידה של החתן, שאושרה בעיריית ואלאה ראה במס׳ 3740(?)/911; ו-4) התעודה המוכיחה את לידת הכלה, שנערכה בעיריית איבנשט במס׳ 600(?)/911.
הצהרת שני העדים שנכחו בנישואים האזרחיים, שממנה עולה שבני הזוג אינם קרובי משפחה. [התעודה נמשכת בעמוד הבא, שאינו בידינו.]`,
n:{he:'מקצועו של האב מרקו כתוב „credincios”, מילולית „נאמן”: איש אמון, כנראה עובד מהימן בבית עסק. התרגום אינו ודאי.', en:'The father Marcu\'s occupation is written "credincios", literally "faithful": a man of trust, probably a trusted employee. The translation is not certain.'}};
T.act1912_vaslui226 = {l:'ro',
o:`ACT DE MOARTE No. 226. Noi, Dimitrie Stavri, Membru Comisiei Interimare, al comunei Vaslui, plasa Vaslui, județul Vaslui, și Ofițer al stării civile, constatăm că înaintea noastră s'a prezentat D-l Herșcu Ancel, de profesiune gardian, domiciliat în comuna Vaslui, strada Spitalelor No. 2, și D-l Teodor D. Bucică, de profesiune servitor, domiciliat în comuna Vaslui, strada Spitalelor No. 2, cari ne au înștiințat că în ziua de **șapte spre zece Noembrie, anul Una mie nouă sute doi spre zece**, la ceasurile două după amiazi a încetat din viață la Spitalul Israelit din Vaslui, casa No. 2 din strada Spitalelor, **Ilie Rabinovici** de sex bărbătesc, în vârstă de șasezeci și șapte ani, văduv, de profesiune fără, domiciliat în comuna **Ivănești**, născut în comuna **Pungești**, județul Vaslui, **din părinți Nusem Rabinovici și Golda Rabinovici decedați**.
Moartea a fost verificată de noi și de Domnul Medic Comunal Gheorghe Galin, care a eliberat certificatul No. 364 din 18 Noembrie 1912. După ce i s'a dat cetire, actul acesta a fost subscris de noi și unul din martori; al doilea martor nu știe carte. Făcut astăzi, la Optsprezece Noembre ora zece înainte de amiazi, anul Una mie nouă sute doisprezece.
Martori: H. Ancel; Eu Teodor D. Bucică. Ofițer al stării civile: D. Stavri. Șef birou(?): Const. Pandele`,
en:`DEATH ACT no. 226. We, Dimitrie Stavri, member of the interim commission of the commune of Vaslui, Vaslui district, Vaslui county, and civil-status officer, certify that before us appeared Mr. Herșcu Ancel, guard, living in the commune of Vaslui, Spitalelor [Hospitals] street no. 2, and Mr. Teodor D. Bucică, servant, living in the commune of Vaslui, Spitalelor street no. 2, who informed us that on **the seventeenth of November of the year one thousand nine hundred twelve**, at two o'clock in the afternoon, there died in the Jewish Hospital in Vaslui, house no. 2 of Spitalelor street, **Ilie Rabinovici**, of male sex, aged sixty-seven, a widower, without profession, living in the commune of **Ivănești**, born in the commune of **Pungești**, Vaslui county, **of the parents Nusem Rabinovici and Golda Rabinovici, deceased**.
The death was verified by us and by the communal physician Gheorghe Galin, who issued certificate no. 364 of 18 November 1912. After it was read out, this act was signed by us and by one of the witnesses; the second witness does not know how to write. Done today, the eighteenth of November, at ten o'clock in the morning, in the year one thousand nine hundred twelve.
Witnesses: H. Ancel; I, Teodor D. Bucică. Civil-status officer: D. Stavri. Head of office(?): Const. Pandele`,
he:`תעודת פטירה מס׳ 226. אנו, דימיטריה סטברי, חבר הוועדה הזמנית של העיר ואסלוי, נפת ואסלוי, מחוז ואסלוי, ופקיד המרשם האזרחי, מאשרים שהתייצבו לפנינו מר הרשקו אנצל, שומר, המתגורר בוואסלוי, רחוב ספיטללור [בתי החולים] מס׳ 2, ומר תאודור ד. בוצ׳יקה, משרת, המתגורר בוואסלוי, רחוב ספיטללור מס׳ 2, והודיעו לנו שביום **שבעה עשר בנובמבר שנת אלף תשע מאות ושתים עשרה**, בשעה שתיים אחרי הצהריים, הלך לעולמו בבית החולים היהודי בוואסלוי, בית מס׳ 2 ברחוב ספיטללור, **איליה רבינוביץ׳**, ממין זכר, בן שישים ושבע, אלמן, ללא מקצוע, תושב **איבנשט**, שנולד ב**פונגשט**, מחוז ואסלוי, **להורים נוסם רבינוביץ׳ וגולדה רבינוביץ׳, מנוחים**.
המוות אומת על ידינו ועל ידי רופא העיר גאורגה גאלין, שהוציא את האישור מס׳ 364 מ-18 בנובמבר 1912. לאחר שנקראה בקול, נחתמה תעודה זו בידינו ובידי אחד העדים; העד השני אינו יודע קרוא וכתוב. נעשה היום, שמונה עשר בנובמבר, בשעה עשר לפני הצהריים, שנת אלף תשע מאות ושתים עשרה.
העדים: ה. אנצל; אני, תאודור ד. בוצ׳יקה. פקיד המרשם: ד. סטברי. ראש הלשכה(?): קונסט׳ פנדלה`};
T.act1914_buhusi33 = {l:'ro',
o:`[Margin:] 33. **Ana Meir Avram Aizenfrați**
Act de naștere, din anul una mie nouă sute patru spre zece, luna Martie, ziua nouă spre zece, orele nouă înainte de amiază; în ziua de **opt spre zece a presentei luni** la orele patru înainte de amiază, s'a născut la [casa] părinților ei un copil de secs femenin cărei i s'a dat pronumele: **Ana**, numele de familie fiind Aizenfrați, fică a Domnule **Meir Avram Aizenfrați** de ani două zeci și nouă și a Doamnei **Clara născută Rabinovici** de ani două zeci și cinci, ambii de profesie liberă, domiciliați în comuna Buhuși, Județul Neamț, strada Roman, nașterea n'eau fost declarată de către tatăl care nea înfățișat copila.
Această declarațiune a fost făcută în presența martorilor: Domnul Zalmăn Goldștain de ani șase zeci și Domnul Șmil Calmăn Solomon, de ani șase zeci și cinci, ambii de profesie liberă, domiciliați în comuna Buhuși, Județul Neamț, strada Roman, cari după ce li s'a citit actul l'au subscris împreună cu declarantul și cu noi propriu, Vasile Mănciulescu membru delegat special a comisiunei Interimare, oficier stărei civile din comuna Buhuși, plasa Bistrița, Județul Neamț.
Declarant: Meir Avram Aizenfrați. Martori: Z. Goldstein; [signature illegible]. Oficier stărei civile: V. Mănciulescu. Notar: [signature]
[Round stamp:] Regatul României · Jud. Neamțu · Primăria Comunei Rurală Buhușu`,
en:`[Margin:] 33. **Ana Meir Avram Aizenfrați**
Birth act, of the year one thousand nine hundred fourteen, the month March, the nineteenth day, at nine o'clock in the morning; on **the eighteenth of the present month**, at four o'clock in the morning, there was born in her parents' [house] a child of female sex, who was given the first name **Ana**, the family name being Aizenfrați, daughter of Mr. **Meir Avram Aizenfrați**, aged twenty-nine, and of Mrs. **Clara, née Rabinovici**, aged twenty-five, both of free profession, living in the commune of Buhuși, Neamț county, Roman street; the birth was declared to us by the father, who presented the child to us.
This declaration was made in the presence of the witnesses: Mr. Zalmăn Goldștain, aged sixty, and Mr. Șmil Calmăn Solomon, aged sixty-five, both of free profession, living in the commune of Buhuși, Neamț county, Roman street, who, after the act was read to them, signed it together with the declarant and with ourselves, Vasile Mănciulescu, specially delegated member of the interim commission, civil-status officer of the commune of Buhuși, Bistrița district, Neamț county.
Declarant: [signed] Meir Avram Aizenfrați. Witnesses: Z. Goldstein; [signature illegible]. Civil-status officer: V. Mănciulescu. Notary: [signature]
[Round stamp:] Kingdom of Romania · Neamț county · Town hall of the rural commune of Buhuși`,
he:`[בשוליים:] 33. **אנה מאיר אברם אייזנפרץ׳**
תעודת לידה, משנת אלף תשע מאות וארבע עשרה, חודש מרץ, היום התשעה עשר, בשעה תשע לפני הצהריים; ב**שמונה עשר בחודש זה**, בשעה ארבע לפנות בוקר, נולדה ב[בית] הוריה ילדה ממין נקבה, שניתן לה השם הפרטי **אנה**, ושם משפחתה אייזנפרץ׳, בתם של מר **מאיר אברם אייזנפרץ׳**, בן עשרים ותשע, ושל גברת **קלרה לבית רבינוביץ׳**, בת עשרים וחמש, שניהם בעלי מקצוע חופשי, המתגוררים בבוהוש, מחוז ניאמץ, רחוב רומן; על הלידה הצהיר לפנינו האב, שהציג לפנינו את הילדה.
ההצהרה נמסרה בנוכחות העדים: מר זלמן גולדשטיין, בן שישים, ומר שמיל קלמן סולומון, בן שישים וחמש, שניהם בעלי מקצוע חופשי, המתגוררים בבוהוש, מחוז ניאמץ, רחוב רומן, שחתמו על התעודה, אחרי שנקראה באוזניהם, יחד עם המצהיר ואיתנו עצמנו, ואסילה מנצ׳ולסקו, חבר מורשה מיוחד של הוועדה הזמנית, פקיד המרשם האזרחי של בוהוש, נפת ביסטריצה, מחוז ניאמץ.
המצהיר: [חתום] מאיר אברם אייזנפרץ׳. העדים: ז. גולדשטיין; [חתימה לא קריאה]. פקיד המרשם: ו. מנצ׳ולסקו. הנוטר: [חתימה]
[חותמת עגולה:] ממלכת רומניה · מחוז ניאמץ · עיריית המועצה הכפרית בוהוש`};
T.letter2026_vaslui902 = {l:'ro',
o:`MINISTERUL AFACERILOR INTERNE · ARHIVELE NAȚIONALE · SERVICIUL JUDEȚEAN VASLUI
Nr. SJANVS-902-C. Data: 17.12.2026. Ex. UNIC. Vaslui. Se transmite prin e-mail
Urmare cererii Dvs. înregistrată la nr. SJANVS-902-C din 08 decembrie 2026 vă facem cunoscut că cercetându-se Colecția de Stare Civilă jud. Vaslui – registrele de stare civilă de la com. Ivănești din perioada 1902 – 1915 au fost depistate următoarele documente:
- **În anul 1912 – actul de deces privind pe MĂRIASA RABINOVICI;**
- **În anul 1907 – actul de căsătorie dintre HAIM LUPU și RUHLA RABINOVICI**
[…]
Cercetându-se registrele pentru născuți de la com. Ivănești din perioadele 1880 – 1888 și 1891 – 1900 nu au fost depistate alte acte de naștere pentru persoane având părinții Ilie și Măriasa/Manasa.
Nu deținem registre de stare civilă de la com. Ivănești pentru perioada 1889 – 1890.`,
en:`MINISTRY OF INTERNAL AFFAIRS · NATIONAL ARCHIVES · VASLUI COUNTY SERVICE
No. SJANVS-902-C. Date: 17.12.2026. Single copy. Vaslui. Sent by e-mail
Further to your request, registered under no. SJANVS-902-C of 8 December 2026, we inform you that a search of the Civil-Status Collection of Vaslui county – the civil-status registers of the commune of Ivănești for 1902–1915 – found the following documents:
- **In 1912 – the death act of MĂRIASA RABINOVICI;**
- **In 1907 – the marriage act of HAIM LUPU and RUHLA RABINOVICI**
[…]
A search of the birth registers of the commune of Ivănești for 1880–1888 and 1891–1900 found no other birth acts for persons whose parents were Ilie and Măriasa/Manasa.
We do not hold civil-status registers of the commune of Ivănești for 1889–1890.`,
he:`משרד הפנים · הארכיון הלאומי · שירות מחוז ואסלוי
מס׳ SJANVS-902-C. תאריך: 17.12.2026. עותק יחיד. ואסלוי. נשלח בדואר אלקטרוני
בהמשך לבקשתכם, שנרשמה במס׳ SJANVS-902-C מ-8 בדצמבר 2026, אנו מודיעים לכם שבחיפוש באוסף המרשם האזרחי של מחוז ואסלוי – ספרי המרשם של איבנשט מהשנים 1902–1915 – נמצאו המסמכים הבאים:
- **בשנת 1912 – תעודת הפטירה של מריאשה רבינוביץ׳;**
- **בשנת 1907 – תעודת הנישואים של חיים לופו ורוחלה רבינוביץ׳**
[…]
בחיפוש בספרי הלידות של איבנשט מהשנים 1880–1888 ו-1891–1900 לא נמצאו תעודות לידה נוספות של אנשים שהוריהם איליה ומריאשה/מנאסה.
אין ברשותנו ספרי מרשם של איבנשט לשנים 1889–1890.`};

/* ───────── refugee cards (Arolsen Archives) ───────── */
T.a_family_front = {l:'en',
o:`**ITZKOWITS JANCU 3-11-11**
**BETTY 26-10-15**
NACHMAN 10-11-40
RACHEL 2-5-46
1,043.195/4 ROUM./J.
[Red stamp:] IRO AUSTRIA. ASSISTANCE DISCONTINUED [initials]. Date 7.8.49(?). REASON **ISRAEL**
REG. 28-8-49. EL. 30-8-49
**CAMP BETH BIALIK**`,
he:`**איצקוביץ יאנקו 3-11-11**
**בטי 26-10-15**
נחמן 10-11-40
רחל 2-5-46
1,043.195/4 רומ׳/יהו׳
[חותמת אדומה:] IRO אוסטריה. הסיוע הופסק [ראשי תיבות]. תאריך 7.8.49(?). הסיבה: **ישראל**
נרשמו 28-8-49. זכאים 30-8-49
**מחנה בית ביאליק**`};
T.a_family_back = {l:'de', o:`[Stamp:] ITS eing. 15.9.61
Prov. Salzburg`, en:`[Stamp:] ITS [International Tracing Service], received 15.9.61
Province of Salzburg`, he:`[חותמת:] ITS [שירות האיתור הבינלאומי], התקבל 15.9.61
פרובינציית זלצבורג`};
T.a_iro_stat = {l:'en',
o:`INTERNATIONAL REFUGEE ORGANIZATION AUSTRIA. STATISTICAL CARD
[Stamp:] CARE & MAINTENANCE
1. Serial No.: 1043195/4/A.
2. Name: **ITZKOWITS ITZCOVICI JANCU**
3. Sex: M.
4. Marital status: M.
5. Place of birth: **GALAC-RUMANIA**
6. Date of birth: **3.11.1911**
7. Religion: JEW
8. No. in family unit: 4
9. Location: D.P. CAMP BETH BIALIK, SALZBURG-AUSTRIA [in pencil:] 8.1949 ISRAEL
10. Citizenship: RUMANIAN/JEW
11. Languages: JEWISCH-RUMANIAN
12(a). Trade: **EMPLOYEE TEXTILE**
14. Identity card valid until: 58753/6.3.949.
15. Date determined eligible: 30.8.1949.
16. Date of entry into Austria: **8.1947.**
17. Date admitted to C & M: 26.8.49.`,
he:`ארגון הפליטים הבינלאומי, אוסטריה. כרטיס סטטיסטי
[חותמת:] טיפול ואחזקה
1. מס׳ סידורי: 1043195/4/A
2. שם: **איצקוביץ איצקוביץ׳ יאנקו**
3. מין: ז׳
4. מצב משפחתי: נשוי
5. מקום לידה: **גאלאץ, רומניה**
6. תאריך לידה: **3.11.1911**
7. דת: יהודי
8. מספר הנפשות במשפחה: 4
9. מקום: מחנה עקורים בית ביאליק, זלצבורג, אוסטריה [בעיפרון:] 8.1949 ישראל
10. אזרחות: רומנית/יהודי
11. שפות: יידיש, רומנית
12(א). מקצוע: **עובד טקסטיל**
14. תעודת זהות בתוקף עד: 58753/6.3.949
15. תאריך קביעת הזכאות: 30.8.1949
16. תאריך הכניסה לאוסטריה: **8.1947**
17. תאריך הקבלה לטיפול ואחזקה: 26.8.49`};
T.a_strul_1 = {l:'en',
o:`[Stamp:] CARE & MAINTENANCE. [In pencil:] unknow[n] 7.6.48
PREPARATORY COMMISSION, INTERNATIONAL REFUGEE ORGANIZATION, AUSTRIA. D.P. STATISTICAL CARD
1. 86.474/1
2. **ITZKOWICI Strul**
3. [Sex:] M
4. [Marital status:] **W** [widowed]
5. [Place of birth:] **Galati Roumania**
6. [Date of birth:] **25.10.1913**
7. [Religion:] Jewish
8. [Persons in family:] 1
9. [Location:] Camp Tyler 337 Bar. 36 Wegscheid Linz Austria. [Handwritten:] **7.6.48 Left for unknown(?) (Palestine)**
10. [Citizenship:] Roumanian
11. [Languages:] Jewish, Roumanian
12(a). [Trade:] **Tinman**, unskilled worker
15. [Eligible:] 7.5.1948
16. [Entered Austria:] **November 1947**
17. [Admitted:] November 1947
8729`,
he:`[חותמת:] טיפול ואחזקה. [בעיפרון:] לא ידוע 7.6.48
הוועדה המכינה, ארגון הפליטים הבינלאומי, אוסטריה. כרטיס סטטיסטי של עקור
1. 86.474/1
2. **איצקוביץ׳ שטרול**
3. [מין:] ז׳
4. [מצב משפחתי:] **אלמן**
5. [מקום לידה:] **גאלאץ, רומניה**
6. [תאריך לידה:] **25.10.1913**
7. [דת:] יהודי
8. [נפשות במשפחה:] 1
9. [מקום:] מחנה טיילר 337, צריף 36, וגשייד, לינץ, אוסטריה. [בכתב יד:] **7.6.48 עזב ליעד לא ידוע(?) (פלשתינה)**
10. [אזרחות:] רומנית
11. [שפות:] יידיש, רומנית
12(א). [מקצוע:] **פחח**, פועל לא מיומן
15. [זכאי מתאריך:] 7.5.1948
16. [נכנס לאוסטריה:] **נובמבר 1947**
17. [התקבל:] נובמבר 1947
8729`};
T.a_strul_1b = {l:'en', o:`[The back of the card is blank.]`, he:`[גב הכרטיס ריק.]`};
T.a_strul_2 = {l:'en',
o:`P.C. I.R.O. [Handwritten:] **left for unknown 7.6.48** […]
86.474/1
**ITZKOWICI** x) **Strul 25.10.13 Rum. Jude**
Lg. Wegscheid
T. · F. EL. [initials]`,
he:`P.C. I.R.O. [בכתב יד:] **עזב ליעד לא ידוע 7.6.48** […]
86.474/1
**איצקוביץ׳** x) **שטרול 25.10.13 יהודי רומני**
מחנה וגשייד
T. · F. EL. [ראשי תיבות]`};
T.a_strul_2b = {l:'de', o:`Ober-Österreich Süd
[Stamp:] ITS eing. 15.9.61`, en:`Upper Austria, South
[Stamp:] ITS [International Tracing Service], received 15.9.61`, he:`אוסטריה עילית, דרום
[חותמת:] ITS [שירות האיתור הבינלאומי], התקבל 15.9.61`};
T.a_jankiel = {l:'de',
o:`Name: **Ickowicz**
Vorname: **Jankiel**
Vatersname: **Leib**
Geboren am: **1910**
Geburtsort: **Galac**
Beruf: —
Jetzige Adresse: Hof-Saale
30.12.47.`,
en:`Surname: **Ickowicz**
First name: **Jankiel**
Father's name: **Leib**
Born on: **1910**
Place of birth: **Galac [Galați]**
Occupation: —
Present address: Hof-Saale
30.12.47`,
he:`שם משפחה: **איצקוביץ׳**
שם פרטי: **יאנקל**
שם האב: **לייב**
נולד: **1910**
מקום לידה: **גאלאץ**
מקצוע: —
הכתובת הנוכחית: הוף-זאלה
30.12.47`};
T.a_jankiel_b = {l:'en', o:`[Stamp:] SEP 24 1954`, he:`[חותמת:] 24 בספטמבר 1954`};

/* ───────── Israel ───────── */
T.i_atzmaut = {l:'he',
o:`עולים שהגיעו באניה „עצמאות”
7.9.49
מספר סדורי | המשפחה | השם | האב–האם | הגיל | ארץ המוצא | להן [לאן] נשלח | מספר ת. עולה / ק. חולים
**6 | איצקוביץ | יעקב | רפאל–רחל | 1911 | רומניה | | 48993 | 80567**
**7 | | בטי | | 1913**
8 | | נחמן | | 1940
9 | | רחל | | 1943`,
en:`Immigrants who arrived on the ship "Atzmaut"
7.9.49
serial number | family name | first name | father–mother | age [year of birth] | country of origin | sent to | number of the immigrant's certificate / health fund
**6 | Itskovich | Yaakov | Refael–Rachel | 1911 | Romania | | 48993 | 80567**
**7 | | Betty | | 1913**
8 | | Nachman | | 1940
9 | | Rachel | | 1943`};
T.i_yaakov_stone = {l:'he',
o:`[פ״נ]
בעלי אבינו חמי וסבי
היקר
**יעקב איצקוביץ**
**בן רפאל ורחל ז״ל**
נפטר י״ד תשרי תשכ״ז
1911 - 1966`,
en:`[Here lies]
my dear husband, our father, father-in-law and grandfather
**Yaakov Itskovich**
**son of Refael and Rachel, of blessed memory**
died 14 Tishrei 5727
1911 - 1966`};
T.i_ita_stone = {l:'he',
o:`פ׳ נ׳
אמנו היקרה
**איטה גולדשטיין**
ETTY GOLDSTEIN
**בת אליהו**
נפטרה ט״ז תמוז תשי״ב
בשנת 63 לחייה
תנצב״ה`,
en:`Here lies
our dear mother
**Ita Goldstein**
ETTY GOLDSTEIN
**daughter of Eliyahu**
died 16 Tammuz 5712
in the 63rd year of her life
May her soul be bound up in the bond of life`};
T.g_yosef_stone = {l:'he',
o:`פ״נ
יקירנו
**יוסף גולדשטיין**
**בן נחמן ואיטה**
נפ׳ ה׳ שבט תשנ״ז
תנצב״ה`,
en:`Here lies
our dear one
**Yosef Goldstein**
**son of Nahman and Ita**
died 5 Shevat 5757
May his soul be bound up in the bond of life`};
T.g_tova_stone = {l:'he',
o:`**זלמנוביץ**
פ׳ נ׳
אמנו אחותי סבתנו וחמותנו היקרה
**טובה (טוני)**
**בת איטה ונחמן ז״ל**
נפ׳ י״ז תמוז תשס״ד
1917 – 2004
תנצב״ה`,
en:`**Zalmanovitz**
Here lies
our dear mother, my sister, our grandmother and our mother-in-law
**Tova (Tony)**
**daughter of Ita and Nahman, of blessed memory**
died 17 Tammuz 5764
1917 – 2004
May her soul be bound up in the bond of life`};
T.g_iancusulem_stone = {l:'he',
o:`פ.נ
אבי וסבנו היקר
**יעקב**
**בן לייב ז״ל**
**איצקוביץ**
נולד א׳ אייר תר״ע
נפטר א׳ תשרי תשמ״ו בן 75
ת.נ.צ.ב.ה`,
en:`Here lies
my dear father and our grandfather
**Yaakov**
**son of Leib, of blessed memory**
**Itskovich**
born 1 Iyar 5670
died 1 Tishrei 5746, aged 75
May his soul be bound up in the bond of life`,
n:{he:'זו מצבה כפולה; הצד השמאלי, של אשתו, חתוך בתמונה ולא הועתק.', en:'This is a double headstone; the left side, his wife\'s, is cut off in the picture and is not copied.'}};
T.g_haimstrul_stone = {l:'he',
o:`פ״נ
**חיים סטרול**
**ב״ר ליב**
**איצקוביץ**
נפ׳ י״ב אייר תשמ״ג
בן 70
תנצב״ה`,
en:`Here lies
**Haim Strul**
**son of Reb Leib**
**Itskovich**
died 12 Iyar 5743
aged 70
May his soul be bound up in the bond of life`,
n:{he:'זו מצבה כפולה; צידה השמאלי אינו בתמונה.', en:'This is a double headstone; its left side is outside the picture.'}};
T.g_moise_stone = {l:'he',
o:`פ.נ
יקירנו
**משה איצקוביץ**
**בן ליבל**
נפ׳ כ״ד שבט תשל״ב
תנצב״ה
[על ספר האבן למרגלות המצבה: כמה מילים שאינן קריאות במלואן בתמונה]`,
en:`Here lies
our dear one
**Moshe Itskovich**
**son of Leibl**
died 24 Shevat 5732
May his soul be bound up in the bond of life
[On the stone book at the foot: a few words that cannot be fully read in the picture]`};
T.np_maariv1974 = {l:'he',
o:`המועצה המקומית באר־יעקב
הנהלת המועצה ועובדיה
משתתפים באבלו של ראש הרשות
על מות סבו
**רפאל איצקוביץ ז״ל**`,
en:`The Be'er Ya'akov local council
the council's management and its staff
share in the mourning of the head of the authority
on the death of his grandfather
**Refael Itskovich, of blessed memory**`};

/* ───────── Haim and Golda ───────── */
T.yp1964_haim = {l:'he',
o:`תיק ירושות 375/63
בענין ירושת המנוחה **גולדה איצקוביץ** מבאר־שבע, שנפטרה בבאר־שבע ביום כ״ה בסיון תשכ״ב (**27 ביוני 1962**), והמבקשות צביה ווסרמן מכפר סבא ולאה שוסטר מבאר־שבע.
תיק ירושות 377/63
בענין ירושת המנוח **חיים איצקוביץ** מבאר־שבע, שנפטר בבאר־שבע ביום כ״א בכסלו תשי״ז (**25 בנובמבר 1956**), והמבקשות צביה ווסרמן מכפר־סבא ולאה שוסטר מבאר־שבע.
ילקוט הפרסומים 1062, כ״ד בטבת תשכ״ד, 9.1.1964 · 592`,
en:`Inheritance file 375/63
In the matter of the inheritance of the late **Golda Itskovich** of Be'er Sheva, who died in Be'er Sheva on 25 Sivan 5722 (**27 June 1962**); the applicants are Zvia Wasserman of Kfar Saba and Lea Schuster of Be'er Sheva.
Inheritance file 377/63
In the matter of the inheritance of the late **Haim Itskovich** of Be'er Sheva, who died in Be'er Sheva on 21 Kislev 5717 (**25 November 1956**); the applicants are Zvia Wasserman of Kfar Saba and Lea Schuster of Be'er Sheva.
Yalkut HaPirsumim 1062, 24 Tevet 5724, 9.1.1964 · 592`};
T.yp1963_haim = {l:'he',
o:`תיק 483/תשכ״ג
בענין ירושת המנוחים **חיים בן יעקב איצקוביץ וגולדה בת ראובן איצקוביץ**, שנפטרו ביום כ״א בכסלו תשי״ז (25 בנובמבר 1961) וביום כ״ה בסיון תשכ״ב (27 ביוני 1962).`,
en:`File 483/5723
In the matter of the inheritance of the late **Haim son of Yaakov Itskovich and Golda daughter of Reuven Itskovich**, who died on 21 Kislev 5717 (25 November 1961) and on 25 Sivan 5722 (27 June 1962).`,
n:{he:'1961 היא טעות דפוס: כ״א בכסלו תשי״ז הוא 25 בנובמבר 1956.', en:'1961 is a misprint: 21 Kislev 5717 is 25 November 1956.'}};

/* ───────── Avraham ───────── */
T.yv_avraham_pot = {l:'ru',
o:`ЯД ВАШЕМ. НАЦИОНАЛЬНЫЙ ИНСТИТУТ ХОЛОКАУСТА И ГЕРОИЗМА, ИЕРУСАЛИМ, ИЗРАИЛЬ. **ДАФ-ЭД · דף-עד · ЛИСТ СВИДЕТЕЛЬСКИХ ПОКАЗАНИЙ**. 2017673
1. Фамилия: **ИЦКОВИЧ · איצקוביץ**
2. Имя: **АВРАМ · אברהם**
3. Дата рождения: **23 фев. 1913.**
4. Место рождения (город, страна): **ГАЛАЦЪ, РУМЫНИЯ**
5. Имя отца: **РАФАИЛ**
6. Имя матери: **РАХИЛЬ**
7. Имя супруга, супруги, девичья фамилия: КРУЛЬ РОЗИКА
8. Профессия: Бухгалтер
9. Место жительства до войны: СССР г. БЕНДЕРЫ
10. Место жительства в период войны: НА ФРОНТ.
11. Обстоятельства гибели (место, дата и т. д.): **ПОГИБ ФЕВР. 1942 г. извещение 2/216 Чирчик военком.**
Я, нижеподписавшийся (яся): ПОНОМАРЕВА РОЗИКА
проживающий (щая) в (полный адрес): [left out]
Родство с погибшим или отношение к нему: ЖЕНА
При этом заявляю, что изложенные показания являются правдивыми и соответствуют известным мне данным.
Подпись: Пономарева. Место и дата: 19 мая 1991 г.
[Printed below, Isaiah 56:5:] „…ונתתי להם בביתי ובחומותי יד ושם… אשר לא יכרת”`,
en:`YAD VASHEM. HOLOCAUST AND HEROISM NATIONAL INSTITUTE, JERUSALEM, ISRAEL. **PAGE OF TESTIMONY**. 2017673
1. Surname: **ITZKOVICH**
2. First name: **AVRAM · Avraham**
3. Date of birth: **23 Feb. 1913**
4. Place of birth (town, country): **GALAȚI, ROMANIA**
5. Father's name: **RAFAIL**
6. Mother's name: **RACHIL**
7. Spouse's name, maiden name: KRUL ROZIKA
8. Profession: bookkeeper
9. Residence before the war: USSR, town of BENDERY
10. Residence during the war: AT THE FRONT
11. Circumstances of death (place, date, etc.): **FELL FEBR. 1942, notice 2/216, Chirchik military commissariat**
I, the undersigned: PONOMAREVA ROZIKA
living at (full address): [left out]
Relationship to the deceased: WIFE
I hereby declare that this testimony is true and corresponds to what is known to me.
Signature: Ponomareva. Place and date: 19 May 1991
[Printed below, Isaiah 56:5:] "…even unto them will I give in my house and within my walls a memorial and a name… that shall not be cut off"`,
he:`יד ושם. המכון הלאומי לשואה ולגבורה, ירושלים, ישראל. **דף-עד**. 2017673
1. שם המשפחה: **איצקוביץ**
2. השם הפרטי: **אברהם**
3. תאריך הלידה: **23 בפבר׳ 1913**
4. מקום הלידה (עיר, ארץ): **גאלאץ, רומניה**
5. שם האב: **רפאיל**
6. שם האם: **רחיל**
7. שם בן/בת הזוג (שם לפני הנישואין): קרול רוזיקה
8. מקצוע: מנהל חשבונות
9. מקום המגורים לפני המלחמה: ברית המועצות, העיר בנדרי
10. מקום המגורים במלחמה: בחזית
11. נסיבות המוות (מקום, זמן וכו׳): **נפל בפבר׳ 1942, הודעה 2/216, לשכת הגיוס צ׳ירצ׳יק**
אני, הח״מ: פונומריובה רוזיקה
הגר/ה ב (כתובת מלאה): [הושמט]
קירבה למנוח: אישה
מצהיר/ה בזה כי עדות זו נכונה לפי מיטב ידיעתי.
חתימה: פונומריובה. מקום ותאריך: 19 במאי 1991
[מודפס למטה, ישעיהו נ״ו, ה׳:] „…ונתתי להם בביתי ובחומותי יד ושם… אשר לא יכרת”`};
T.yv_roza_card = {l:'ru',
o:`Фамилия: **Ицкович** · Имя: **Роза** · Отчество: Иосифовна · Отношение к главе семьи: гл. сем.
Пол: — · Год рождения: **1921** · Место рождения: —
Специальность и стаж: учительн[ица] · Национальность: евр.
Местожительство до эвакуации: Молд. ССР, г. **Бендер**
Где работал до эвакуации: Школа · Кем работал (должность): учительн[ица]
№ списка 75, стр. 87, № по списку 1579
Где поселен (адрес): Наманг. обл., Тюра-Курган р., Халматов(?) с/с, кол. Кзыл Давлат(?)
Где работает в настоящее время: Учрежд.: в к-зе · Должн.: колх.
[На обороте:] Список детей до 16 лет, проживающих вместе: [one child, her son; left out of the transcription]`,
en:`Surname: **Itskovich** · First name: **Roza** · Patronymic: Iosifovna · Relation to the head of the family: head of the family
Sex: — · Year of birth: **1921** · Place of birth: —
Profession and experience: teacher · Nationality: Jewish
Residence before the evacuation: Moldavian SSR, town of **Bendery**
Workplace before the evacuation: school · Position: teacher
List no. 75, p. 87, no. in the list 1579
Where settled (address): Namangan region, Tyurya-Kurgan district, Khalmatov(?) village council, kolkhoz Kzyl Davlat(?)
Present workplace: in the kolkhoz · Position: kolkhoz worker
[On the back:] List of children under 16 living with [her]: [one child, her son; left out of the transcription]`,
he:`שם משפחה: **איצקוביץ׳** · שם פרטי: **רוזה** · שם האב: יוסיפובנה · היחס לראש המשפחה: ראש המשפחה
מין: — · שנת לידה: **1921** · מקום לידה: —
מקצוע וותק: מורה · לאום: יהודייה
מקום המגורים לפני הפינוי: הרפובליקה הסובייטית של מולדובה, העיר **בנדרי**
מקום העבודה לפני הפינוי: בית ספר · התפקיד: מורה
רשימה מס׳ 75, עמ׳ 87, מס׳ ברשימה 1579
היכן שוכנה (כתובת): מחוז נמנגן, נפת טיורה-קורגן, מועצת הכפר חלמטוב(?), קולחוז קזיל דבלט(?)
מקום העבודה כעת: בקולחוז · התפקיד: עובדת קולחוז
[מאחור:] רשימת הילדים עד גיל 16 המתגוררים יחד: [ילד אחד, בנה; הושמט מהתעתוק]`};
T.ru_chirchik = {l:'ru',
o:`**ИМЕННОЙ СПИСОК** лиц рядового, сержантского состава потерявших связь с родственниками в период отечественной войны по Чирчикскому Горвоенкомату, Ташкентской области.
[Графы:] №№ п/п · Фамилия, имя, отчество · Год рожд. · Место рождения · Каким военкоматом призван и когда · в/звание · когда прекратилась связь · в/адрес · кто розыскивает · домашний адрес · заключение военкома
**2. Ицкович Абрам Рафалович** · 1915 · Молдавская АССР г. Баендер · Боендеровским РВК в 41г. /основание справка с места работы из гор. Баендер/ · рядовой · **с 1941г.** [handwritten:] […] II-42 · неизвестно · **жена Ицкович Роза Иосифовна** · Гараж д 2 кв 6 · **пропал без вести с 41г.**`,
en:`**NAME LIST** of privates and sergeants who lost contact with their relatives during the Patriotic War, Chirchik city military commissariat, Tashkent region.
[Columns:] no. · surname, name, patronymic · year of birth · place of birth · by which commissariat drafted and when · rank · when contact stopped · military address · who is searching · home address · the commissar's conclusion
**2. Itskovich Abram Rafalovich** · 1915 · Moldavian ASSR, town of Bender[y] · by the Bendery district commissariat in 1941 (on the basis of a certificate from the workplace in Bendery) · private · **since 1941** [handwritten:] […] February 1942 · unknown · **wife, Itskovich Roza Iosifovna** · Garazh, house 2, flat 6 · **missing without trace since 1941**`,
he:`**רשימה שמית** של טוראים וסמלים שאיבדו קשר עם קרוביהם בתקופת מלחמת המולדת, לשכת הגיוס העירונית של צ׳ירצ׳יק, מחוז טשקנט.
[הטורים:] מס׳ · שם משפחה, שם, שם האב · שנת לידה · מקום לידה · איזו לשכה גייסה ומתי · דרגה · מתי נפסק הקשר · כתובת צבאית · מי מחפש · כתובת הבית · מסקנת מפקד הלשכה
**2. איצקוביץ׳ אברם רפאלוביץ׳** · 1915 · הרפובליקה האוטונומית של מולדובה, העיר בנדרי · לשכת הגיוס האזורית של בנדרי, ב-1941 (על סמך אישור ממקום העבודה בבנדרי) · טוראי · **מאז 1941** [בכתב יד:] […] פברואר 1942 · לא ידוע · **האישה, איצקוביץ׳ רוזה יוסיפובנה** · גאראז׳, בית 2, דירה 6 · **נעדר מאז 1941**`,
n:{he:'שנת הלידה 1915 ומקום הלידה בנדרי הם טעות של הרשימה: הוא נולד בגאלאץ ב-1913.', en:'The list\'s birth year (1915) and birthplace (Bendery) are mistaken: he was born in Galați in 1913.'}};
T.ru_chirchik2_row = {l:'ru',
o:`**173. Ицкович Абрам Рафелович** · 1915 · г. Бендер Молдавская АССР · Бендеровским ГВК 41г. · рядовой стрелок · с 1941г. · [handwritten:] Запр. РВК, подтверждено о призыве · неизвестно · **жена Ицкович Роза Иосифовна** · г. Чирчик Гараж д […] кв 6(?) · **пропал без вести в 41г.**`,
en:`**173. Itskovich Abram Rafelovich** · 1915 · town of Bender[y], Moldavian ASSR · by the Bendery city commissariat, 1941 · private, rifleman · since 1941 · [handwritten:] the district commissariat was asked; the call-up is confirmed · unknown · **wife, Itskovich Roza Iosifovna** · Chirchik, Garazh, house […], flat 6(?) · **missing without trace in 1941**`,
he:`**173. איצקוביץ׳ אברם רפאלוביץ׳** · 1915 · העיר בנדרי, הרפובליקה האוטונומית של מולדובה · לשכת הגיוס העירונית של בנדרי, 1941 · טוראי רובאי · מאז 1941 · [בכתב יד:] נשאלה לשכת הגיוס האזורית; הגיוס אושר · לא ידוע · **האישה, איצקוביץ׳ רוזה יוסיפובנה** · צ׳ירצ׳יק, גאראז׳, בית […], דירה 6(?) · **נעדר ב-1941**`,
n:{he:'השורה מטושטשת; חלק מהאותיות נקראו בעזרת הרשימה הראשונה.', en:'The row is blurred; some letters were read with the help of the first list.'}};
})();

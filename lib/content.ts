import { images } from "@/lib/images";

const MAPS_QUERY = encodeURIComponent("רחוב סמדר 13 ראש העין");
const WA_BASE = "https://wa.me/972543534973";

export function whatsappBooking(message: string) {
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}

export const content = {
  brand: "הבית השלם",
  tagline: "בית מלון שקט בראש העין",
  operator: "מיכאל מרום",
  phoneDisplay: "054-353-4973",
  phoneHref: "tel:+972543534973",
  whatsappHref: whatsappBooking("שלום, אשמח לבדוק זמינות בבית השלם."),
  address: "רחוב סמדר 13, ראש העין",
  addressLine: "סמדר 13, ראש העין",
  mapsHref: `https://maps.google.com/?q=${MAPS_QUERY}`,
  wazeHref: `https://waze.com/ul?q=${MAPS_QUERY}&navigate=yes`,
  serviceHours: "א׳–ה׳ 08:00–19:00 · ו׳ 09:00–13:00",
  copyright: "© 2026 הבית השלם",
  meta: {
    title: "הבית השלם · בית מלון בראש העין",
    description:
      "בית מלון בוטיק בראש העין — חדרים סביב חצר ובריכה, ארוחת בוקר, כניסה מ־16:00. בדיקת זמינות בוואטסאפ.",
  },
  amenities: [
    { id: "wifi", label: "וויפיי" },
    { id: "pool", label: "בריכה" },
    { id: "breakfast", label: "ארוחת בוקר" },
    { id: "ac", label: "מיזוג" },
    { id: "parking", label: "חניה" },
    { id: "quiet", label: "שקט וספא" },
  ],
  rooms: [
    {
      id: "gate",
      title: "בית השער",
      subtitle: "סוויטות מעל הכניסה",
      image: images.roomSuite,
      alt: "חדר אורחים מעוצב עם מיטה זוגית ואור טבעי",
      sqm: 34,
      bed: "מיטה זוגית קינג",
      view: "נוף לחצר הפנימית ולשקיעה",
      amenities: ["מיזוג", "וויפיי", "מיניבר", "מרפסת פרטית"],
      priceFrom: 1180,
      units: "4 סוויטות",
    },
    {
      id: "pool",
      title: "חדרי הבריכה",
      subtitle: "יציאה ישירה למים",
      image: images.roomPool,
      alt: "חדר מלון עם דלת לבריכה ואזור ישיבה",
      sqm: 28,
      bed: "מיטה זוגית או תאומים",
      view: "נוף לבריכה ולעצי הזית",
      amenities: ["מיזוג", "וויפיי", "גלישת בריכה", "מקלחת רטובה"],
      priceFrom: 980,
      units: "8 חדרים",
    },
    {
      id: "courtyard",
      title: "חדרי החצר",
      subtitle: "קרקע עם פטיו",
      image: images.courtyard,
      alt: "חדר בקומת קרקע עם פטיו אבן וצמחייה",
      sqm: 26,
      bed: "מיטה זוגית",
      view: "פתח לחצר ולשולחן הארוחות",
      amenities: ["מיזוג", "וויפיי", "פטיו", "נגישות לחצר"],
      priceFrom: 890,
      units: "חדרים נבחרים",
    },
  ],
  gallery: [
    { src: images.exterior, alt: "חזית אבן וחצר פנימית בשעת דמדומים" },
    { src: images.pool, alt: "בריכה מוארת בין קירות אבן" },
    { src: images.roomSuite, alt: "חדר אורחים עם מצעים לבנים ותאורה רכה" },
    { src: images.food, alt: "מנה מהמטבח — ירקות מהשוק ולחם טרי" },
    { src: images.courtyardDining, alt: "שולחן ארוחה תחת קשתות באור נרות" },
    { src: images.breakfast, alt: "ארוחת בוקר על שולחן אבן" },
    { src: images.spa, alt: "פינת שקט עם מים וצמחים" },
    { src: images.stone, alt: "פרט אדריכלי — אבן ופנס חם" },
  ],
  dining: {
    kicker: "החצר",
    title: "מטבח הגליל · כשר",
    chef: "תפריט עונתי בניהול המטבח המקומי",
    hours: "ארוחת בוקר 07:30–10:30 · ערב (בהזמנה) 19:30–22:00",
    kashrut:
      "מטבח כשר — פירוט תעודת כשרות ורמת ההשגחה נמסרים בהזמנה ועשויים להשתנות לפי אירוע.",
    sample: [
      "סלט ירקות שוק עם זיתי בית ושמן פראי",
      "מעטפת גבינות עזים מהרי יהודה",
      "דג ים בתנור עם עשבי גינה ולימון כבוש",
      "עוף ארוז בעשבי שדה, תבשיל קוסקוס וירקות צלויים",
      "קינוח — פרי העונה, טחינה ודבש",
    ],
  },
  beforeArrival: {
    checkIn: "16:00",
    checkOut: "11:00",
    breakfast: "כלול באירוח לפי תקופה — פרטים באישור ההזמנה",
    parking: "חניה בכניסה לפי זמינות — עדכון בשיחת ההזמנה",
    cancellation: "ביטול ללא חיוב עד 7 ימים לפני הגעה; לאחר מכן לילה ראשון — אלא אם צוין אחרת באישור",
    children: "ילדים מלווים מבוגר — מיטת תינוק לפי בקשה וזמינות",
    pets: "חיות מחמד אינן מתאימות לאזורי הבריכה והחצר המשותפת — פנו לפני ההזמנה",
    accessibility:
      "חלק מהחדרים בקומת קרקע עם גישה לחצר. לצרכים ספציפיים — נשמח לתאם בטלפון.",
    kosher: contentKosherNote(),
    distanceTelAviv: "כ־25 דקות נסיעה לתל אביב · סמוך לכביש 6 ולמורשת",
  },
  faq: [
    {
      q: "מה מדיניות הביטול?",
      a: "ביטול חופשי עד שבוע לפני ההגעה. לאחר מכן חיוב לילה ראשון, אלא אם הופיע אחרת באישור ההזמנה האישי.",
    },
    {
      q: "מתי צ'ק-אין וצ'ק-אאוט?",
      a: "כניסה מ־16:00, יציאה עד 11:00. הגעה מוקדמת או יציאה מאוחרת — לפי זמינות, בוואטסאפ.",
    },
    {
      q: "האם מתאים לילדים?",
      a: "כן, במלווה מבוגר. בריכה לפי כללי הבטיחות — ללא מפקח ייעודי.",
    },
    {
      q: "יש חניה?",
      a: "כן, מקומות מוגבלים בכניסה. נשמח לשריין מראש בשיחת ההזמנה.",
    },
    {
      q: "האם המטבח כשר?",
      a: "המטבח פועל כשר — פרטי תעודה ורמת השגחה בהזמנה.",
    },
    {
      q: "כמה רחוק מתל אביב?",
      a: "נסיעה קצרה לכיוון מזרח — בדרך כלל כחצי שעה לפי שעות העומס.",
    },
  ],
  trust: {
    headline: "בבית בראש העין",
    body:
      "הבית השלם שורש בראש העין. אין לנו כאן דירוגים או ציטוטים שאינם מגובים בפועל — את הביקורות והמפה תמצאו ב-Google Maps.",
    mapsCta: "ביקורות ומפה ב-Google",
  },
  legal: {
    privacy: "מדיניות פרטיות",
    terms: "תנאי שימוש",
    accessibility: "הצהרת נגישות",
    cookies: "הודעת קוקיז",
    businessNote:
      "פרטי רישום עסק (ח.פ.) יימסרו בפנייה בוואטסאפ או בטלפון — לא מפורסמים כאן עד לקבלת אישור מפורש.",
  },
  nav: [
    { href: "#rooms", label: "חדרים" },
    { href: "#gallery", label: "גלריה" },
    { href: "#dining", label: "החצר" },
    { href: "#arrival", label: "לפני שמגיעים" },
    { href: "#faq", label: "שאלות" },
    { href: "#booking", label: "הזמנה" },
  ],
  footer: "© 2026 הבית השלם",
} as const;

function contentKosherNote() {
  return "מטבח כשר — פירוט רמת ההשגחה באישור ההזמנה.";
}

export function roomBookingMessage(roomTitle: string, checkIn?: string, checkOut?: string, guests?: string) {
  const parts = [
    `שלום, אשמח להזמין חדר "${roomTitle}" בבית השלם.`,
    checkIn && `כניסה: ${checkIn}`,
    checkOut && `יציאה: ${checkOut}`,
    guests && `אורחים: ${guests}`,
  ].filter(Boolean);
  return parts.join(" ");
}
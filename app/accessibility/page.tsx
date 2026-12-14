import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: `הצהרת נגישות · ${content.brand}`,
  description: `הצהרת נגישות לאתר ${content.brand} בהתאם לתקנות בישראל.`,
};

export default function AccessibilityPage() {
  return (
    <LegalPage title={content.legal.accessibility}>
      <p>
        {content.brand} פועל להנגיש את אתר האינטרנט שלו לאנשים עם מוגבלויות, בהתאם לתקנות שוויון
        זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע&quot;ג–2013.
      </p>
      <h2 className="pt-4 text-lg text-[#f3ebe0]">התאמות שבוצעו באתר</h2>
      <ul className="list-disc space-y-2 pr-5">
        <li>מבנה סמנטי וכותרות בעברית, כיוון RTL.</li>
        <li>ניגודיות צבעים בהתאם לפלטת המותג.</li>
        <li>תיאורי alt לתמונות תוכן.</li>
        <li>אפשרות ניווט במקלדת לרכיבי טופס ולגלריה.</li>
      </ul>
      <h2 className="pt-4 text-lg text-[#f3ebe0]">סייגים ופניות</h2>
      <p>
        חלק מהתוכן (סרטון גלילה, מפה מוטמעת) עשוי להיות פחות נגיש. אם נתקלתם בבעיה — פנו אלינו ונשמח
        לסייע בדרך חלופית:
      </p>
      <p>
        טלפון: {content.phoneDisplay} · כתובת: {content.address}.
      </p>
      <p className="text-[13px] text-[rgba(243,235,224,0.6)]">עודכן: דצמבר 2026.</p>
    </LegalPage>
  );
}
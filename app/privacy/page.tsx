import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: `מדיניות פרטיות · ${content.brand}`,
  description: `מדיניות פרטיות באתר ${content.brand}.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage title={content.legal.privacy}>
      <p>
        מדיניות זו חלה על האתר של «{content.brand}» ועל יצירת קשר להזמנות ולשירות. אין באתר טופס
        הרשמה או יצירת חשבון.
      </p>
      <p>
        פרטים שתמסרו בוואטסאפ, בטלפון או בדוא&quot;ל (אם יישלח) ישמשו לתיאום אירוח ומענה בלבד, ולא
        יימכרו לצד שלישי לפרסום.
      </p>
      <p>
        האתר אינו אוסף פרטי תשלום. פרטי כרטיס אשראי, אם יימסרו, יטופלו מחוץ לאתר לפי הנהלים שיוסברו
        בשיחה.
      </p>
      <p>
        לבקשת גישה או מחיקה של פרטים שנמסרו בפניה אלינו: {content.phoneDisplay}.
      </p>
    </LegalPage>
  );
}
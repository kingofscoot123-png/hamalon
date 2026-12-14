import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: `תנאי שימוש · ${content.brand}`,
  description: `תנאי שימוש באתר ${content.brand}.`,
};

export default function TermsPage() {
  return (
    <LegalPage title={content.legal.terms}>
      <p>
        השימוש באתר «{content.brand}» מהווה הסכמה לתנאים אלה. האתר מציג מידע על אירוח ושירותי מלון
        ב{content.address}. ההזמנות מתבצעות בטלפון או בוואטסאפ ואינן נסגרות דרך האתר עצמו.
      </p>
      <p>
        המחירים באתר להמחשה בלבד ואינם מהווים הצעה מחייבת. אישור הזמנה יישלח לאחר בדיקת זמינות.
      </p>
      <p>
        לפניות: {content.phoneDisplay} · {content.address}.
      </p>
    </LegalPage>
  );
}
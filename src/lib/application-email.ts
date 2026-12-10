import type { JoinApplicationInput } from "@/lib/join-application";

export const CLUB_EMAIL = "hablclubofficial@gmail.com";

// Gmail and mail apps limit how long a prefilled link can be.
const MAX_LINK_LENGTH = 6000;

type Fields = Pick<
  JoinApplicationInput,
  | "fullName"
  | "academicYear"
  | "specialty"
  | "interest"
  | "socialSkills"
  | "goodExperience"
  | "message"
>;

function clip(text: string, max: number) {
  return text.length > max ? text.slice(0, max).trimEnd() + "…" : text;
}

export function buildBody(data: Fields, maxLong = 1000): string {
  return [
    "طلب انضمام جديد — نادي الحبل",
    "",
    `الاسم الكامل: ${data.fullName}`,
    `السنة الدراسية: ${data.academicYear}`,
    `التخصص: ${data.specialty}`,
    `الرغبة: ${data.interest}`,
    `المهارات الاجتماعية: ${clip(data.socialSkills, maxLong) || "—"}`,
    `تجربة فعل الخير: ${clip(data.goodExperience, maxLong) || "—"}`,
    `ملاحظة: ${clip(data.message, maxLong) || "—"}`,
    "",
    "أؤكد أنني مسجل رسميًا في كلية العلوم والتكنولوجيا وأن المعلومات صحيحة.",
  ].join("\n");
}

export type ApplicationEmail = {
  subject: string;
  /** Full text, always complete (used by the copy button). */
  fullBody: string;
  gmailUrl: string;
  mailtoUrl: string;
  /** True when long answers were shortened inside the prefilled link. */
  truncated: boolean;
};

export function buildApplicationEmail(data: Fields): ApplicationEmail {
  const subject = `طلب انضمام — ${data.fullName}`;
  const fullBody = buildBody(data);

  const links = (maxLong: number) => {
    const body = buildBody(data, maxLong);
    const s = encodeURIComponent(subject);
    const b = encodeURIComponent(body);
    return {
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CLUB_EMAIL)}&su=${s}&body=${b}`,
      mailtoUrl: `mailto:${CLUB_EMAIL}?subject=${s}&body=${b}`,
    };
  };

  let maxLong = 1000;
  let result = links(maxLong);
  while (result.gmailUrl.length > MAX_LINK_LENGTH && maxLong > 60) {
    maxLong = Math.floor(maxLong / 2);
    result = links(maxLong);
  }
  return {
    subject,
    fullBody,
    ...result,
    truncated: maxLong < 1000 && fullBody !== buildBody(data, maxLong),
  };
}

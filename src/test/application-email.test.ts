import { describe, expect, it } from "vitest";
import { buildApplicationEmail, CLUB_EMAIL } from "@/lib/application-email";

const data = {
  fullName: "أحمد بن علي",
  academicYear: "السنة الثالثة ليسانس",
  specialty: "كهرباء",
  interest: "الانضمام إلى النادي",
  socialSkills: "التواصل والعمل الجماعي",
  goodExperience: "شاركت في حملة تبرع بالدم",
  message: "",
} as const;

describe("application email", () => {
  it("addresses the club in Gmail and mailto links", () => {
    const mail = buildApplicationEmail(data);
    expect(mail.gmailUrl).toContain("https://mail.google.com/mail/?view=cm&fs=1&to=");
    expect(decodeURIComponent(mail.gmailUrl)).toContain(CLUB_EMAIL);
    expect(mail.mailtoUrl.startsWith(`mailto:${CLUB_EMAIL}?`)).toBe(true);
  });

  it("puts every answer in the body", () => {
    const mail = buildApplicationEmail(data);
    const body = decodeURIComponent(
      new URL(mail.gmailUrl).searchParams.get("body") ?? mail.gmailUrl,
    );
    expect(mail.fullBody).toContain("أحمد بن علي");
    expect(mail.fullBody).toContain("كهرباء");
    expect(mail.fullBody).toContain("شاركت في حملة تبرع بالدم");
    expect(body).toContain("التواصل والعمل الجماعي");
    expect(mail.truncated).toBe(false);
  });

  it("shortens very long answers so the link still opens", () => {
    const long = "ا".repeat(1000);
    const mail = buildApplicationEmail({
      ...data,
      socialSkills: long,
      goodExperience: long,
      message: long,
    });
    expect(mail.gmailUrl.length).toBeLessThanOrEqual(6000);
    expect(mail.truncated).toBe(true);
    expect(mail.fullBody).toContain(long);
  });
});

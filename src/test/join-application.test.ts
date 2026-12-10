import { describe, expect, it } from "vitest";

import { joinApplicationSchema } from "@/lib/join-application";

const validApplication = {
  fullName: "أحمد بن علي",
  academicYear: "السنة الثالثة ليسانس",
  specialty: "كهرباء",
  interest: "الانضمام إلى النادي",
  socialSkills: "التواصل والعمل الجماعي",
  goodExperience: "شاركت في حملة تبرع بالدم",
  message: "أريد المساهمة في مبادرات الكلية",
  facultyConfirmed: true,
  informationConfirmed: true,
} as const;

describe("Join application requirements", () => {
  it("accepts a complete application from a registered faculty student", () => {
    expect(joinApplicationSchema.safeParse(validApplication).success).toBe(true);
  });

  it("requires confirmation of official faculty registration", () => {
    const result = joinApplicationSchema.safeParse({ ...validApplication, facultyConfirmed: false });
    expect(result.success).toBe(false);
  });

  it("requires confirmation that the information is accurate", () => {
    const result = joinApplicationSchema.safeParse({
      ...validApplication,
      informationConfirmed: false,
    });
    expect(result.success).toBe(false);
  });

  it("requires social skills or good-deed experience", () => {
    const result = joinApplicationSchema.safeParse({
      ...validApplication,
      socialSkills: "",
      goodExperience: "",
    });
    expect(result.success).toBe(false);
  });

  it("accepts good-deed experience when no social skills are listed", () => {
    const result = joinApplicationSchema.safeParse({ ...validApplication, socialSkills: "" });
    expect(result.success).toBe(true);
  });

  it("rejects an academic year outside the offered choices", () => {
    const result = joinApplicationSchema.safeParse({
      ...validApplication,
      academicYear: "السنة الرابعة دكتوراه",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a specialty outside the offered choices", () => {
    const result = joinApplicationSchema.safeParse({ ...validApplication, specialty: "طب" });
    expect(result.success).toBe(false);
  });
});

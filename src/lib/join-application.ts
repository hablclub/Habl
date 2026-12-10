import { z } from "zod";

export const ACADEMIC_YEARS = [
  "السنة الأولى ليسانس",
  "السنة الثانية ليسانس",
  "السنة الثالثة ليسانس",
  "السنة الأولى ماستر",
  "السنة الثانية ماستر",
] as const;

export const SPECIALTIES = [
  "إعلام آلي",
  "رياضيات",
  "فيزياء",
  "كيمياء",
  "كهرباء",
  "ميكانيك",
  "إلكتروميكانيك",
  "هندسة مدنية",
  "تخصص آخر",
] as const;

export const INTERESTS = ["الانضمام إلى النادي", "التطوع في مبادرة", "اقتراح مبادرة"] as const;

export const joinApplicationSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "اكتب اسمك الكامل بوضوح.")
      .max(120, "الاسم يجب ألا يتجاوز 120 حرفًا."),
    academicYear: z.enum(ACADEMIC_YEARS, "اختر السنة الدراسية."),
    specialty: z.enum(SPECIALTIES, "اختر التخصص."),
    interest: z.enum(INTERESTS, "اختر طريقة المشاركة."),
    socialSkills: z.string().trim().max(1000, "النص يجب ألا يتجاوز 1000 حرف."),
    goodExperience: z.string().trim().max(1000, "النص يجب ألا يتجاوز 1000 حرف."),
    message: z.string().trim().max(1000, "النص يجب ألا يتجاوز 1000 حرف."),
    facultyConfirmed: z.literal(true, "يجب تأكيد تسجيلك الرسمي في الكلية."),
    informationConfirmed: z.literal(true, "يجب تأكيد صحة المعلومات قبل الإرسال."),
  })
  .superRefine((application, context) => {
    if (application.socialSkills.length < 2 && application.goodExperience.length < 2) {
      context.addIssue({
        code: "custom",
        path: ["socialSkills"],
        message: "اذكر مهارة اجتماعية واحدة على الأقل أو تجربة سابقة في فعل الخير.",
      });
    }
  });

export type JoinApplicationInput = z.infer<typeof joinApplicationSchema>;

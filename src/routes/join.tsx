import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, HeartHandshake, Lightbulb, TriangleAlert, Users } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Eyebrow } from "@/components/association";
import { Button } from "@/components/ui/button";
import { buildApplicationEmail, CLUB_EMAIL, type ApplicationEmail } from "@/lib/application-email";
import {
  ACADEMIC_YEARS,
  INTERESTS,
  joinApplicationSchema,
  SPECIALTIES,
} from "@/lib/join-application";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Habl" },
      {
        name: "description",
        content:
          "أرسل طلب الانضمام إلى نادي الحبل لطلبة كلية العلوم والتكنولوجيا، وشارك في مبادرات الخير والتطوع.",
      },
      { property: "og:title", content: "انضم إلينا — الحبل" },
      {
        property: "og:description",
        content: "كن جزءًا من الخير مع نادي الحبل. أرسل معلوماتك الدراسية ومهاراتك للمشاركة.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JoinPage,
});

type FieldErrors = Partial<
  Record<
    | "fullName"
    | "academicYear"
    | "specialty"
    | "interest"
    | "socialSkills"
    | "goodExperience"
    | "message"
    | "facultyConfirmed"
    | "informationConfirmed"
    | "form",
    string
  >
>;

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p className="field-error" id={id} role="alert">
      {message}
    </p>
  );
}

function JoinPage() {
  const [complete, setComplete] = useState(false);
  const [email, setEmail] = useState<ApplicationEmail | null>(null);
  const [copied, setCopied] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [submittedInterest, setSubmittedInterest] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const rawApplication = {
      fullName: String(formData.get("fullName") ?? ""),
      academicYear: String(formData.get("academicYear") ?? ""),
      specialty: String(formData.get("specialty") ?? ""),
      interest: String(formData.get("interest") ?? ""),
      socialSkills: String(formData.get("socialSkills") ?? ""),
      goodExperience: String(formData.get("goodExperience") ?? ""),
      message: String(formData.get("message") ?? ""),
      facultyConfirmed: formData.get("facultyConfirmed") === "on",
      informationConfirmed: formData.get("informationConfirmed") === "on",
    };

    const parsed = joinApplicationSchema.safeParse(rawApplication);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = (issue.path[0] ?? "form") as keyof FieldErrors;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setSubmitError("راجع الحقول المحددة قبل إرسال الطلب.");
      return;
    }

    setErrors({});
    setSubmitError("");
    const draft = buildApplicationEmail(parsed.data);
    setEmail(draft);
    setCopied(false);
    setSubmittedName(parsed.data.fullName);
    setSubmittedInterest(parsed.data.interest);
    setComplete(true);
    openMail(draft);
  }

  function openMail(draft: ApplicationEmail) {
    // Phones: the mail app. Computers: Gmail in a new tab, using the visitor's own account.
    const isPhone = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    if (isPhone) {
      window.location.href = draft.mailtoUrl;
    } else {
      window.open(draft.gmailUrl, "_blank", "noopener");
    }
  }

  async function copyText() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email.fullBody);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main>
      <section className="inner-hero">
        <div className="page-width">
          <Eyebrow>انضم إلينا</Eyebrow>
          <h1>
            لك مكان
            <br />
            <em>بين أهل الخير.</em>
          </h1>
          <p>
            لطلبة كلية العلوم والتكنولوجيا: أحضر أفكارك وحماسك.
            <br className="desktop-break" /> كل يد تنضم تجعل حبل الخير أقوى.
          </p>
        </div>
      </section>
      <section className="join-content page-width">
        <div>
          <Eyebrow>اختر طريقك للخير</Eyebrow>
          <h2>
            خطوات عديدة،
            <br />
            <em>ورسالة واحدة.</em>
          </h2>
          <div className="involvement-list">
            {[
              {
                icon: Users,
                title: "الانضمام إلى النادي",
                text: "كن جزءًا من فريق النادي وساهم في تخطيط المبادرات داخل كليتنا.",
              },
              {
                icon: HeartHandshake,
                title: "التطوع في مبادرة",
                text: "شارك في زيارة، حملة تبرع بالدم أو مبادرة تضامنية بحسب وقتك.",
              },
              {
                icon: Lightbulb,
                title: "اقتراح مبادرة",
                text: "اقترح عملًا نافعًا؛ أفكار الطلبة بداية لأثر جميل.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div className="involvement" key={title}>
                <Icon size={25} strokeWidth={1.5} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="application-guidelines">
            <h3>شروط طلب الانضمام</h3>
            <ul>
              <li>املأ جميع معلوماتك الشخصية والدراسية بدقة ووضوح.</li>
              <li>يجب أن تكون مسجلًا رسميًا في كلية العلوم والتكنولوجيا.</li>
              <li>اذكر مهارة اجتماعية واحدة على الأقل، أو تجربة سابقة في فعل الخير.</li>
            </ul>
          </div>
          <div className="application-warning">
            <TriangleAlert size={23} strokeWidth={1.6} />
            <div>
              <h3>تنبيه مهم</h3>
              <p>
                نقدّر جدية معلوماتك. لا تُرسل بيانات ساخرة أو مزيفة أو مسيئة، ولا تنتحل شخصية شخص آخر.
                راجع إجاباتك وأرسل طلبًا واحدًا فقط.
              </p>
            </div>
          </div>
        </div>
        <div className="join-form-panel">
          {complete && email ? (
            <div className="join-success" role="status">
              <Check size={38} />
              <Eyebrow>خطوة أخيرة</Eyebrow>
              <h2>شكرًا، {submittedName.split(" ")[0]}.</h2>
              <p>
                فتحنا لك رسالة جاهزة ضمن «{submittedInterest}» إلى <bdi dir="ltr">{CLUB_EMAIL}</bdi>
                . اضغط «إرسال» في بريدك ليصلنا طلبك.
              </p>
              <p className="form-note">لن يصلنا الطلب إلا بعد أن ترسل الرسالة من بريدك.</p>
              {email.truncated && (
                <p className="form-note">
                  إجاباتك طويلة، فاقتطعنا جزءًا منها في الرسالة. استعمل «نسخ النص كاملًا» للصق النص
                  الكامل.
                </p>
              )}
              <div className="join-actions">
                <Button size="lg" onClick={() => openMail(email)}>
                  فتح الرسالة مرة أخرى
                </Button>
                <div className="join-actions-row">
                  <Button variant="outline" asChild>
                    <a href={email.mailtoUrl}>فتح تطبيق البريد</a>
                  </Button>
                  <Button variant="outline" onClick={copyText}>
                    {copied ? "تم النسخ" : "نسخ النص كاملًا"}
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setComplete(false);
                    setEmail(null);
                    setErrors({});
                    setSubmitError("");
                  }}
                >
                  العودة إلى النموذج <ArrowRight />
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3>لنتعرّف عليك.</h3>
              <p>طلب انضمام لطلبة كلية العلوم والتكنولوجيا. جميع الحقول مطلوبة إلا الملاحظة.</p>

              <label htmlFor="fullName">الاسم الكامل</label>
              <input
                id="fullName"
                name="fullName"
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                placeholder="اسمك الكامل"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby="fullName-error"
              />
              <FieldError id="fullName-error" message={errors.fullName} />

              <div className="form-grid">
                <div>
                  <label htmlFor="academicYear">السنة الدراسية</label>
                  <select
                    id="academicYear"
                    name="academicYear"
                    required
                    defaultValue=""
                    aria-invalid={Boolean(errors.academicYear)}
                    aria-describedby="academicYear-error"
                  >
                    <option value="" disabled>
                      اختر السنة
                    </option>
                    {ACADEMIC_YEARS.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                  <FieldError id="academicYear-error" message={errors.academicYear} />
                </div>
                <div>
                  <label htmlFor="specialty">التخصص</label>
                  <select
                    id="specialty"
                    name="specialty"
                    required
                    defaultValue=""
                    aria-invalid={Boolean(errors.specialty)}
                    aria-describedby="specialty-error"
                  >
                    <option value="" disabled>
                      اختر التخصص
                    </option>
                    {SPECIALTIES.map((specialty) => (
                      <option key={specialty} value={specialty}>
                        {specialty}
                      </option>
                    ))}
                  </select>
                  <FieldError id="specialty-error" message={errors.specialty} />
                </div>
              </div>

              <label htmlFor="interest">أرغب في</label>
              <select id="interest" name="interest" defaultValue={INTERESTS[0]}>
                {INTERESTS.map((interest) => (
                  <option key={interest} value={interest}>
                    {interest}
                  </option>
                ))}
              </select>

              <label htmlFor="socialSkills">مهاراتك الاجتماعية</label>
              <textarea
                id="socialSkills"
                name="socialSkills"
                rows={2}
                maxLength={1000}
                placeholder="مثال: التواصل، العمل الجماعي، التنظيم..."
                aria-invalid={Boolean(errors.socialSkills)}
                aria-describedby="socialSkills-error"
              />
              <FieldError id="socialSkills-error" message={errors.socialSkills} />

              <label htmlFor="goodExperience">تجربتك في فعل الخير</label>
              <textarea
                id="goodExperience"
                name="goodExperience"
                rows={2}
                maxLength={1000}
                placeholder="اذكر تجربة تطوعية أو عملًا خيريًا سابقًا، إن وُجد."
              />

              <label htmlFor="message">
                ملاحظة إضافية <span>(اختياري)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                maxLength={1000}
                placeholder="كيف تحب أن تساهم في نادي الحبل؟"
              />

              <label className="application-checkbox" htmlFor="facultyConfirmed">
                <input id="facultyConfirmed" name="facultyConfirmed" type="checkbox" required />
                <span>أؤكد أنني مسجل رسميًا في كلية العلوم والتكنولوجيا.</span>
              </label>
              <FieldError id="facultyConfirmed-error" message={errors.facultyConfirmed} />

              <label className="application-checkbox" htmlFor="informationConfirmed">
                <input
                  id="informationConfirmed"
                  name="informationConfirmed"
                  type="checkbox"
                  required
                />
                <span>أؤكد أن جميع المعلومات المقدمة صحيحة وغير مضللة.</span>
              </label>
              <FieldError id="informationConfirmed-error" message={errors.informationConfirmed} />

              {submitError && (
                <p className="submit-error" role="alert">
                  {submitError}
                </p>
              )}
              <Button type="submit" size="lg" className="form-submit">
                إرسال طلب الانضمام <ArrowUpRightIcon />
              </Button>
              <p className="form-note">
                عند الضغط على إرسال تُفتح رسالة جاهزة في بريدك الإلكتروني؛ اضغط «إرسال» فيها ليصلنا
                طلبك. سيرى النادي عنوان بريدك.
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight className="-rotate-45" />;
}

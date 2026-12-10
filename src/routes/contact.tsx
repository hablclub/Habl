import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, HeartHandshake, Mail } from "lucide-react";

import { Eyebrow } from "@/components/association";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Habl" },
      {
        name: "description",
        content:
          "تواصل مع نادي الحبل بكلية العلوم والتكنولوجيا عبر البريد الرسمي hablclubofficial@gmail.com.",
      },
      { property: "og:title", content: "اتصل بنا — نادي الحبل" },
      {
        property: "og:description",
        content: "للاستفسار عن نادي الحبل ومبادراته، راسلنا على بريد النادي الرسمي.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main>
      <section className="inner-hero">
        <div className="page-width">
          <Eyebrow>
            اتصل بنا ·{" "}
            <span lang="en" dir="ltr">
              Contact us
            </span>
          </Eyebrow>
          <h1>
            سؤالك يهمّنا،
            <br />
            <em>وخيرك يقرّبنا.</em>
          </h1>
          <p>للاستفسار عن النادي، الأنشطة، أو فرص التطوع، تواصل معنا مباشرة.</p>
        </div>
      </section>
      <section className="contact-content page-width">
        <div className="contact-card">
          <Mail size={31} strokeWidth={1.4} />
          <Eyebrow>البريد الرسمي للنادي</Eyebrow>
          <h2>لنبقَ على تواصل.</h2>
          <p>افتح تطبيق البريد لديك وأرسل رسالتك إلى فريق نادي الحبل.</p>
          <a className="contact-email" href="mailto:hablclubofficial@gmail.com" dir="ltr">
            hablclubofficial@gmail.com
          </a>
          <Button asChild size="lg" className="large-cta">
            <a href="mailto:hablclubofficial@gmail.com">
              مراسلة النادي <ArrowUpRight />
            </a>
          </Button>
        </div>
        <aside className="contact-aside">
          <HeartHandshake size={29} strokeWidth={1.4} />
          <h3>تريد أن تكون جزءًا من الأثر؟</h3>
          <p>يمكنك أيضًا إرسال طلب الانضمام من صفحتنا المخصصة لطلبة الكلية.</p>
          <Link to="/join" className="text-link">
            الانتقال إلى طلب الانضمام <ArrowUpRight size={17} />
          </Link>
        </aside>
      </section>
    </main>
  );
}

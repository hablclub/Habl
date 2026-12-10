import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { artwork, Eyebrow } from "@/components/association";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Habl" },
      {
        name: "description",
        content:
          "تعرّف على نادي الحبل، نادي تطوعي بكلية العلوم والتكنولوجيا بجامعة جيلالي ليابس في سيدي بلعباس.",
      },
      { property: "og:title", content: "عن النادي — الحبل" },
      {
        property: "og:description",
        content: "نادي الحبل: التضامن، التطوع وصون كرامة المستفيدين.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});
function AboutPage() {
  return (
    <main>
      <section className="inner-hero">
        <div className="page-width">
          <Eyebrow>عن النادي</Eyebrow>
          <h1>
            نلتقي على الخير،
            <br />
            <em>ونكبر بالعطاء.</em>
          </h1>
          <p>
            فكرة تجمعنا، وأيدٍ تتعاون. نؤمن بأننا نستطيع
            <br className="desktop-break" /> أن نترك أثرًا أجمل، معًا.
          </p>
        </div>
      </section>
      <section className="about-story page-width">
        <div className="logo-portrait">
          <img src={artwork.logo} alt="شعار نادي الحبل: ثلاثة أشخاص مترابطين" />
          <span>أشخاص مختلفون. رسالة واحدة.</span>
        </div>
        <div>
          <Eyebrow>حكاية الحبل</Eyebrow>
          <h2>
            من الطلبة،
            <br />
            إلى <em>فعل الخير.</em>
          </h2>
          <p>
            الحبل نادي طلابي للعمل الخيري والتطوعي، مقره كلية العلوم والتكنولوجيا بجامعة جيلالي
            ليابس، سيدي بلعباس. نشاطنا الطلابي ينطلق من هذه الكلية.
          </p>
          <p>
            اسمنا يعبّر عن الرابط الذي يجمعنا: التعاون والتكافل. من زيارة دور الأيتام إلى حملات
            التبرع بالدم ومساعدة المحتاجين، نسعى إلى خير ملموس ومستمر.
          </p>
          <p>
            كما يجسّد شعارنا، كل واحد منّا يحمل شيئًا مختلفًا. ومعًا ننسّق مبادرات للتضامن، ودعم
            التمدرس، والعناية بمحيط الكلية، بحسب الإمكانات والتراخيص اللازمة.
          </p>
        </div>
      </section>
      <section className="purpose-band">
        <div className="page-width">
          <Eyebrow>قيمنا</Eyebrow>
          <div className="purpose-grid">
            <article>
              <span>٠١ / التضامن</span>
              <h3>الخير يجمعنا.</h3>
              <p>
                نتعاون كطلبة بكلية العلوم والتكنولوجيا ونضع احتياجات المستفيدين في قلب كل مبادرة.
              </p>
            </article>
            <article>
              <span>٠٢ / التعاون</span>
              <h3>الأثر أكبر معًا.</h3>
              <p>نتقاسم الجهد ونتعاون مع المؤسسات المعنية لتنظيم زيارات ومبادرات آمنة ومسؤولة.</p>
            </article>
            <article>
              <span>٠٣ / الكرامة</span>
              <h3>المساعدة باحترام.</h3>
              <p>
                نحفظ خصوصية الأطفال والأسر ونرفض استغلال صورهم أو أوضاعهم، فالخير لا يحتاج إلى إحراج
                أحد.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="join-band page-width">
        <div>
          <Eyebrow>نكتب الخطوة القادمة معًا</Eyebrow>
          <h2>
            لنمدّ حبل الخير <em>معًا.</em>
          </h2>
        </div>
        <Button asChild size="lg" className="large-cta">
          <Link to="/join">
            انضم إلينا <ArrowUpRight />
          </Link>
        </Button>
      </section>
    </main>
  );
}

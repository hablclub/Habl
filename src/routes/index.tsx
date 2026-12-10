import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, HeartHandshake, Sprout, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { artwork, Eyebrow } from "@/components/association";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Habl" },
      {
        name: "description",
        content:
          "نادي الحبل بكلية العلوم والتكنولوجيا: مبادرات تطوعية، زيارة دور الأيتام، التبرع بالدم ومساعدة المحتاجين.",
      },
      { property: "og:title", content: "الحبل — نادي الخير والتطوّع" },
      {
        property: "og:description",
        content: "طلبة تجمعهم روح الخير. اكتشف نادي الحبل ومبادراته التضامنية.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MainPage,
});
function MainPage() {
  return (
    <main>
      <section className="home-hero">
        <div className="page-width hero-inner">
          <Eyebrow>كلية العلوم والتكنولوجيا · جامعة جيلالي ليابس</Eyebrow>
          <h1>
            نادي الحبل
            <span>
              خيط يجمعنا،
              <br />
              وخير يربطنا.
            </span>
          </h1>
          <p className="hero-description">
            من رحاب كليتنا، نمدّ أيدينا بالخير. نجمع الطلبة
            <br className="desktop-break" /> لنترك أثرًا طيبًا في حياة من يحتاجنا.
          </p>
          <div className="hero-actions">
            <Button asChild className="hero-cta" size="lg">
              <Link to="/join">
                كن جزءًا من الخير <ArrowUpRight />
              </Link>
            </Button>
            <Link to="/about" className="text-link">
              تعرّف على النادي <ArrowRight size={17} />
            </Link>
          </div>
          <img className="rope-art" src={artwork.rope} alt="حبل متحرك يرمز للترابط والتضامن" />
          <div className="hero-bottom">
            <span>نلتقي على الخير.</span>
            <span className="hero-scroll">
              رسالتنا <ArrowRight size={15} />
            </span>
          </div>
        </div>
      </section>
      <section className="intro-section page-width">
        <div>
          <Eyebrow>ما يجمعنا</Eyebrow>
          <h2>
            أيادٍ مختلفة.
            <br />
            <em>وقلب واحد للخير.</em>
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            نحن نادي طلابي ينطلق من كلية العلوم والتكنولوجيا بجامعة جيلالي ليابس، سيدي بلعباس.
            يجمعنا الإيمان بأن أبسط مبادرة قد تصنع فرقًا كبيرًا.
          </p>
          <p>
            نزور دور الأيتام، ونساهم في حملات التبرع بالدم، ونساند الأسر المحتاجة. نريد أن تتحوّل
            طاقة الطلبة إلى أعمال نافعة، باحترام وكرامة وتعاون.
          </p>
          <Link to="/about" className="text-link">
            حكايتنا <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="values-section">
        <div className="page-width values-grid">
          {[
            {
              icon: Users,
              title: "زيارة دور الأيتام",
              text: "لحظات من الاهتمام والفرح، وزيارات منسّقة مع المؤسسات المعنية تحفظ خصوصية الأطفال.",
            },
            {
              icon: HeartHandshake,
              title: "التبرع بالدم",
              text: "المساهمة في حملات التبرع بالتنسيق مع الجهات الصحية؛ قطرة دم قد تمنح فرصة للحياة.",
            },
            {
              icon: Sprout,
              title: "مساندة المحتاجين",
              text: "مبادرات تضامنية ومساعدات عينية للأسر المحتاجة، تُقدَّم باحترام وبدون تشهير.",
            },
          ].map(({ icon: Icon, title, text }, i) => (
            <article className="value-item" key={title}>
              <div className="value-top">
                <Icon size={27} strokeWidth={1.4} />
                <span>0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="join-band page-width">
        <div>
          <Eyebrow>لك مكان بيننا</Eyebrow>
          <h2>
            كل خير يبدأ
            <br />
            بخطوة <em>منك.</em>
          </h2>
        </div>
        <Button asChild size="lg" className="large-cta">
          <Link to="/join">
            انضم إلى الحبل <ArrowUpRight />
          </Link>
        </Button>
      </section>
    </main>
  );
}

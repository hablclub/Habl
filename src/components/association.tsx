import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { clubPeople as logo, clubRope as rope } from "@/assets/images";

export const artwork = { logo: logo.url, rope: rope.url };
const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "عن النادي" },
  { to: "/join", label: "انضم إلينا" },
  { to: "/contact", label: "اتصل بنا" },
  { to: "/privacy-terms", label: "الخصوصية والشروط" },
] as const;

export function AssociationHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <Link to="/" className="brand" aria-label="نادي الحبل — الرئيسية">
          <img src={logo.url} alt="شعار نادي الحبل: ثلاثة أشخاص مترابطين" />
          <span>
            الحبل<span className="brand-subtitle">نادي الخير والتطوّع</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={pathname === link.to ? "nav-link active" : "nav-link"}
            >
              {link.label}
              {link.to === "/join" && <ArrowUpRight size={16} />}
            </Link>
          ))}
        </nav>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="قائمة التنقل">
          {links.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
              {link.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function AssociationFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-top">
        <Link to="/" className="footer-brand">
          نادي الحبل<span>خيوط تجمعنا. وخير يصل إلى غيرنا.</span>
        </Link>
        <div className="footer-links">
          <Link to="/about">عن النادي</Link>
          <Link to="/join">
            انضم إلينا <ArrowUpRight size={14} />
          </Link>
          <Link to="/contact">اتصل بنا</Link>
          <Link to="/privacy-terms">الخصوصية والشروط</Link>
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>© 2026 نادي الحبل. جميع الحقوق محفوظة.</span>
        <span>كلية العلوم والتكنولوجيا · سيدي بلعباس</span>
      </div>
    </footer>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}

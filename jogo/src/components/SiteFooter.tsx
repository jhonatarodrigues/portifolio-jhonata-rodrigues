import { Github, Linkedin } from "lucide-react";
import { links } from "@/lib/content";
import { useSiteSettings } from "@/lib/settings";

export function SiteFooter() {
  const { t } = useSiteSettings();
  return (
    <footer className="site-footer">
      <div>
        <span className="brand-pixel" aria-hidden="true">JR</span>
        <p>{t.footer}<br /><span>{t.footerNote}</span></p>
      </div>
      <div className="footer-links">
        <a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
        <a href={links.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
      </div>
    </footer>
  );
}

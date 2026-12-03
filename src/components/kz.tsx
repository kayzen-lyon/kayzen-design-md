/**
 * Composants du design system Kayzen (src/design/kz.css), repris du site
 * kayzen-lyon.com sans la couche i18n.
 */
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Common = { variant?: "signal" | "ghost"; size?: "md" | "sm"; children: ReactNode };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export const KzButton = (props: AsLink | AsButton) => {
  const { variant = "signal", size = "md", className, children, ...rest } = props;
  const cls = ["kz-btn", className].filter(Boolean).join(" ");
  if (rest.href !== undefined) {
    return (
      <a className={cls} data-variant={variant} data-size={size} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  const b = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={cls} data-variant={variant} data-size={size} type={b.type ?? "button"} {...b}>
      {children}
    </button>
  );
};

export const KzLink = ({ children, className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) => (
  <a className={["kz-link", className].filter(Boolean).join(" ")} {...rest}>
    {children}
    <span className="kz-link-arrow" aria-hidden="true">
      →
    </span>
  </a>
);

export const KzEyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={["kz-eyebrow", className].filter(Boolean).join(" ")}>{children}</p>
);

export const KzGridOverlay = () => (
  <div className="kz-grid-overlay" aria-hidden="true">
    {Array.from({ length: 12 }, (_, i) => (
      <span key={i} />
    ))}
  </div>
);

export const KzSectionHead = ({ id, eyebrow, title, lede, wide }: { id: string; eyebrow: ReactNode; title: ReactNode; lede?: ReactNode; wide?: boolean }) => (
  <header className="grid gap-5">
    <KzEyebrow>{eyebrow}</KzEyebrow>
    <h2 id={id} className={`font-kz-display text-kz-display [text-wrap:balance] ${wide ? "max-w-[28ch]" : "max-w-[20ch]"}`}>
      {title}
    </h2>
    {lede && <div className="max-w-[62ch] text-kz-lede text-kz-muted [text-wrap:pretty]">{lede}</div>}
  </header>
);

export type KzFaqItem = { q: string; a: ReactNode };

export const KzFaq = ({ items }: { items: KzFaqItem[] }) => (
  <div className="kz-faq">
    {items.map((item) => (
      <details key={item.q} className="kz-faq-item">
        <summary>
          <span>{item.q}</span>
          <span className="kz-faq-icon" aria-hidden="true" />
        </summary>
        <div className="kz-faq-answer">{item.a}</div>
      </details>
    ))}
  </div>
);

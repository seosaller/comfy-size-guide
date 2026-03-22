import { List } from "lucide-react";
import { useState, useEffect } from "react";

interface TocItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TocItem[];
}

const TableOfContents = ({ items }: TableOfContentsProps) => {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  const tocContent = (
    <ol className="space-y-1.5 list-none">
      {items.map((item, index) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={`flex items-center gap-2.5 py-1.5 px-2 rounded-md transition-colors group ${
              activeId === item.id
                ? "bg-accent/10 text-accent font-medium"
                : "text-muted-foreground hover:text-accent hover:bg-muted/40"
            }`}
          >
            <span
              className={`text-xs font-mono w-4 text-right ${
                activeId === item.id ? "text-accent" : "text-muted-foreground/50 group-hover:text-accent"
              }`}
            >
              {index + 1}
            </span>
            <span className="text-sm leading-snug">{item.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {/* Mobile / Tablet: inline TOC */}
      <nav
        aria-label="Table of Contents"
        className="xl:hidden bg-card rounded-xl border border-border p-5 mb-10"
      >
        <div className="flex items-center gap-2 mb-3">
          <List className="w-4 h-4 text-accent" />
          <span className="font-serif text-sm font-bold text-foreground">On This Page</span>
        </div>
        {tocContent}
      </nav>

      {/* Desktop: sticky floating sidebar */}
      <aside
        aria-label="Table of Contents"
        className="hidden xl:block fixed z-30"
        style={{
          top: "6rem",
          left: "max(1rem, calc((100vw - 1280px) / 2 - 220px))",
          width: "200px",
        }}
      >
        <div className="bg-card/90 backdrop-blur-sm rounded-xl border border-border/60 p-4 shadow-soft">
          <div className="flex items-center gap-2 mb-3">
            <List className="w-4 h-4 text-accent" />
            <span className="font-serif text-xs font-bold text-foreground uppercase tracking-wider">
              On This Page
            </span>
          </div>
          {tocContent}
        </div>
      </aside>
    </>
  );
};

export default TableOfContents;

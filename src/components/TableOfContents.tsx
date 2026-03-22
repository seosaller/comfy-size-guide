import { List } from "lucide-react";

interface TocItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TocItem[];
}

const TableOfContents = ({ items }: TableOfContentsProps) => {
  return (
    <nav
      aria-label="Table of Contents"
      className="bg-card rounded-xl border border-border p-6 mb-12"
    >
      <div className="flex items-center gap-2 mb-4">
        <List className="w-5 h-5 text-accent" />
        <h2 className="font-serif text-lg font-bold text-foreground">
          On This Page
        </h2>
      </div>
      <ol className="space-y-2 list-none">
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
            >
              <span className="text-xs font-mono text-muted-foreground/60 group-hover:text-accent w-5 text-right">
                {index + 1}.
              </span>
              <span className="text-sm">{item.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default TableOfContents;

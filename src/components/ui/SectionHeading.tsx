type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  action?: React.ReactNode;
  as?: "h1" | "h2";
  size?: "lg" | "xl";
};

export function SectionHeading({ eyebrow, title, intro, action, as: Tag = "h2", size = "lg" }: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <p className="eyebrow reveal">{eyebrow}</p>
        <Tag className={`${size === "xl" ? "display-1" : "display-2"} reveal mt-4`} style={{ "--d": 1 } as React.CSSProperties}>
          {title}
        </Tag>
      </div>
      {(intro || action) && (
        <div className="reveal flex flex-col items-start gap-5 md:col-span-4" style={{ "--d": 2 } as React.CSSProperties}>
          {intro && <p className="text-ink-2">{intro}</p>}
          {action}
        </div>
      )}
    </div>
  );
}

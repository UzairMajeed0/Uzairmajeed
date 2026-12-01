import { Fragment } from "react";

/** Splits a headline into words that rise in one by one. Screen readers get the plain sentence. */
export function Words({ text, className = "", as: Tag = "span" }: { text: string; className?: string; as?: "span" | "h1" | "h2" }) {
  const words = text.split(" ");
  return (
    <Tag className={`words ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="w">
              <span style={{ "--i": i } as React.CSSProperties}>{w}</span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}

import React from "react";

type Props = {
  id: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({ id, children, className }: Props) {
  return (
    <section
      id={id}
      className={"min-h-[60vh] py-12 scroll-mt-24 " + (className ?? "")}
    >
      <div className="container mx-auto px-4">{children}</div>
    </section>
  );
}

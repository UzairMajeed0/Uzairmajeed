import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { WorkIndex } from "@/components/work/WorkIndex";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Work",
  description: "Product design case studies across fintech, healthcare, sports tech, logistics, automotive and commerce.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Case studies from real products."
        intro="Web and mobile products across fintech, healthcare, sports technology, logistics, automotive and commerce. Pick an industry or browse them all."
      />
      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <WorkIndex />
        </div>
      </section>
      <ContactCTA />
    </>
  );
}

import Reveal from "@/components/Reveal";
import FilterGrid from "@/components/FilterGrid";
import { items, TYPES } from "@/data/content";

export const metadata = { title: "Working On" };

export default function WorkingOnPage() {
  return (
    <Reveal>
      <section className="section">
        <p className="eyebrow reveal">In Progress</p>
        <h1 className="page-title reveal">What I&rsquo;m <span className="outline">Working On</span></h1>
        <p className="lead reveal">Current projects, certifications, experiences, and education. Filter by type or skill.</p>
      </section>

      <section className="section">
        <FilterGrid items={items.filter((i) => i.status === "current")} types={TYPES} />
      </section>
    </Reveal>
  );
}

import Reveal from "@/components/Reveal";
import FilterGrid from "@/components/FilterGrid";
import { items, TYPES } from "@/data/content";

export const metadata = { title: "Completed" };

export default function CompletedPage() {
  return (
    <Reveal>
      <section className="section">
        <p className="eyebrow reveal">Archive</p>
        <h1 className="page-title reveal"><span className="outline">Completed</span> Work</h1>
        <p className="lead reveal">Finished projects, certifications, and past experiences. Filter by type or skill.</p>
      </section>

      <section className="section">
        <FilterGrid items={items.filter((i) => i.status === "completed")} types={TYPES} />
      </section>
    </Reveal>
  );
}

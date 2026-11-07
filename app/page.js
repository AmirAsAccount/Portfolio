import Greeting from "@/components/Greeting";
import Reveal from "@/components/Reveal";
import TransitionLink from "@/components/TransitionLink";
import { about, skills } from "@/data/content";

export default function AboutPage() {
  return (
    <Reveal>
      <section className="section section--hero">
        <Greeting />
        <p className="lead reveal">{about.lead}</p>
        <p className="skills reveal" aria-label="Skills">
          {skills.join("  •  ")}
        </p>
        <div className="btn-row reveal">
          <TransitionLink href="/working-on" className="btn btn--solid">
            See what I&rsquo;m building &rarr;
          </TransitionLink>
          {about.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="btn"
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {l.label}
            </a>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

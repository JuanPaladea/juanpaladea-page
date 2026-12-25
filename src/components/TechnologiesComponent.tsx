import { sectionCopy } from "../data/site";
import { skillGroups } from "../data/skills";
import { usePreferences } from "../preferences/context";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import TechChip from "./ui/TechChip";

/** One row per area. Only the tools behind the work shown above; the CV has the full list. */
const TechnologiesComponent = () => {
  const { t } = usePreferences();

  return (
    <Section id="skills" aria-labelledby="skills-heading">
      <SectionHeading
        id="skills-heading"
        index={4}
        title={t(sectionCopy.skills.title)}
        subtitle={t(sectionCopy.skills.subtitle)}
      />
      <div className="container mx-auto px-5 py-8 sm:py-12">
        <ul data-stagger className="divide-y divide-line border-y border-line">
          {skillGroups.map((group) => (
            <li key={group.title.en} className="grid gap-x-8 gap-y-3 py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-center">
              <h3 className="title-font text-lg font-medium text-heading">{t(group.title)}</h3>
              <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                {group.items.map((skill) => (
                  <li key={skill.name}>
                    <TechChip skill={skill} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default TechnologiesComponent;

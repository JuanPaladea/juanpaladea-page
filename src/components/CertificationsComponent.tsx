import { certifications } from "../data/certifications";
import { sectionCopy } from "../data/site";
import { ui } from "../data/ui";
import { usePreferences } from "../preferences/context";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import { ExternalLinkIcon } from "./ui/icons";

/** One line each: these back up the story, they are not the story. */
const CertificationsComponent = () => {
  const { t } = usePreferences();

  return (
    <Section id="certifications" aria-labelledby="certifications-heading">
      <SectionHeading id="certifications-heading" index={5} title={t(sectionCopy.certifications.title)} />
      <div className="container mx-auto px-5 py-8 sm:py-12">
        <ul data-stagger className="divide-y divide-line border-y border-line">
          {certifications.map((cert) => (
            <li key={cert.id} className="flex flex-wrap items-center gap-x-8 gap-y-1 py-3">
              <div className="min-w-0 flex-1 basis-60">
                <h3 className="title-font text-lg font-medium text-heading">{t(cert.title)}</h3>
                <p className="text-sm text-muted">{t(cert.issuer)}</p>
              </div>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tap gap-1.5 text-sm font-medium text-accent-soft transition-opacity hover:opacity-80"
                aria-label={`${t(cert.title)}, ${t(ui.viewCertificate)} (${t(ui.opensInNewTab)})`}
              >
                {t(ui.viewCertificate)}
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default CertificationsComponent;

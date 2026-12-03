import { useLanguage } from "../../../shared/language";

const coreValues = [
  "Honesty",
  "Integrity",
  "Accountability",
  "Social Responsibility",
  "Team spirit",
  "Confidentiality",
  "Transparency",
];

export const MissionVisionContent = () => {
  const { t } = useLanguage();

  return (
    <section className="mission-vision-content" aria-labelledby="mission-vision-title">
      <header className="mission-vision-heading">
        <span className="mission-vision-eyebrow">{t("About Us")}</span>
        <h1 id="mission-vision-title">{t("Our Mission, Vision & Core Values")}</h1>
      </header>

      <div className="mission-vision-cards">
        <article className="mission-vision-card">
          <span className="mission-vision-icon bi bi-bullseye" aria-hidden="true" />
          <h2>{t("Mission")}</h2>
          <p>
            {t(
              "To provide quality and cost-effective laboratory services to all sectors through excellent analytical services delivered in an effective, efficient, and sustainable manner, protecting human health and the environment and supporting the execution of justice."
            )}
          </p>
        </article>

        <article className="mission-vision-card">
          <span className="mission-vision-icon bi bi-eye" aria-hidden="true" />
          <h2>{t("Vision")}</h2>
          <p>
            {t(
              "To be a center of excellence for quality, reliable, and affordable analytical laboratory services, promoting health and social well-being for the entire population and supporting environmental interventions."
            )}
          </p>
        </article>

        <article className="mission-vision-card">
          <span className="mission-vision-icon bi bi-gem" aria-hidden="true" />
          <h2>{t("Core Values")}</h2>
          <ul>
            {coreValues.map((value) => (
              <li key={value}>{t(value)}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};

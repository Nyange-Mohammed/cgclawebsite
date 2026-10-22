import { useLanguage } from "../../shared/language";

export const Miongozo = () => {
  const { t } = useLanguage();
  const guidelines = [
    {
      title: "CGCLA Principal Act",
      description: "CGCLA Principal Act description",
      icon: "fa-scale-balanced",
      color: "blue",
    },
    {
      title: "Chemical Regulations",
      description: "Chemical Regulations description",
      icon: "fa-flask",
      color: "green",
    },
    {
      title: "DNA Guidelines",
      description: "DNA Guidelines description",
      icon: "fa-dna",
      color: "yellow",
    },
  ];

  return (
    <section id="guidelines" className="ftco-section public-info-section">
      <div className="container">
        <div className="row justify-content-center pb-5 mb-3">
          <div className="col-md-7 heading-section text-center">
            <h2>{t("Guidelines and Regulations")}</h2>
          </div>
        </div>
        <div className="row">
          {guidelines.map(({ title, description, icon, color }) => (
            <div className="col-md-4 mb-4" key={title}>
              <article className={`guideline-card guideline-card--${color}`}>
                <div className="guideline-card-accent" aria-hidden="true"></div>
                <div className="guideline-card-heading">
                  <span className={`fa-solid ${icon} guideline-card-icon`} aria-hidden="true"></span>
                  <h3>{t(title)}</h3>
                </div>
                <p>{t(description)}</p>
                <a className="guideline-card-link" href="#guidelines">
                  <span>{t("Read Guidelines")}</span>
                  <span className="fa-solid fa-arrow-right" aria-hidden="true"></span>
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

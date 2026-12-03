import { useLanguage } from "../../../shared/language";

const advisoryMembers = [
  { name: "Pro. Said Ali Hamad", title: "Mwenye kiti wa bodi" },
  { name: "Dr. Cheherazade Cheikh S.A", title: "Mjumbe wa Bodi" },
  { name: "Dr. Fard Mzee Mpatani", title: "Mjumbe wa bodi" },
  { name: "Md. Mgeni Jailani Jecha", title: "Mjumbe wa Bodi" },
  { name: "Nd. Hassan Ibrahim Suleiman", title: "Mjumbe wa bodi" },
  { name: "Md. Hidaya Juma Hamad", title: "Mjumbe wa Bodi" },
  { name: "Md. Farhat Ali Mbarouk", title: "Mjumbe wa Bodi" },
  { name: "Nd. Khamis Abdalla Shauri", title: "Mjumbe wa Bodi" },
];

export const AdvisoryBodyContent = () => {
  const { t } = useLanguage();

  return (
    <section className="advisory-body" aria-labelledby="advisory-body-title">
      <header className="advisory-body-heading">
        <span className="advisory-body-eyebrow">{t("Our leadership")}</span>
        <h1 id="advisory-body-title">{t("Advisory Body")}</h1>
      </header>

      <article className="advisory-member-card advisory-chairperson-card">
        <img
          className="advisory-member-photo"
          src="/assets/images/staff-1.jpg"
          alt={advisoryMembers[0].name}
          loading="lazy"
        />
        <div className="advisory-member-details">
          <h2>{advisoryMembers[0].name}</h2>
          <p>{advisoryMembers[0].title}</p>
        </div>
      </article>

      <div className="advisory-member-grid">
        {advisoryMembers.slice(1).map((member, index) => (
          <article className="advisory-member-card" key={member.name}>
            <img
              className="advisory-member-photo"
              src={`/assets/images/staff-${index + 2}.jpg`}
              alt={member.name}
              loading="lazy"
            />
            <div className="advisory-member-details">
              <h2>{member.name}</h2>
              <p>{member.title}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
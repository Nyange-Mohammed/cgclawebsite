import { useLanguage } from "../../../shared/language";

const backgroundMilestones = [
  "Chief Government Chemist Laboratory was established in 1908 as a small laboratory under the Ministry of Health. In 1925, it was transferred to the Ministry of Agriculture, where its work included research on cloves, spices, fruits, soil, livestock products, and industrial products. Police cases and forensic chemistry were later added to its responsibilities. In 1994, the laboratory returned to the Ministry of Health.",
  "One of the oldest laboratories in Zanzibar and East Africa, it has served the region for more than 100 years. It grew from a small unit with three staff members, through a ministerial department, into an agency with seventy-four staff members.",
  "The laboratory was first located at Mnazi Mmoja. In 1992, following the collapse of the ministry building, it moved to the Livingstone building. In 1994, it moved to Mwanakwerekwe, where it operated as an executive department until it officially became an agency in 2011. In 2013, it moved to the Maruhubi industrial area, about 5 km from Zanzibar Town.",
  "Under the Laboratory Act No. 10 of 2011, the Chief Government Chemist Laboratory Agency (CGCLA) serves as Zanzibar's referral laboratory. Its objective is to provide quality, cost-effective laboratory services across sectors to protect people's health and the environment. Its functions include forensic, chemical, environmental, food, and drug analysis, as well as scientific research in these areas.",
  "The agency currently operates from two renovated buildings that accommodate eight laboratories: food, microbiology, chemical, environment, DNA, toxicology, forensic science, and instrument laboratories. Plans are underway to expand the laboratory sections while continuing staff training and procuring laboratory equipment.",
];

export const BackgroundContent = () => {
  const { t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-slate-50 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <span
        className="bi bi-flask absolute -right-10 top-12 -z-10 rotate-12 text-[18rem] text-emerald-900/[0.04] sm:-right-4 sm:text-[24rem]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-5xl">
        <header className="mb-10 text-center sm:mb-14">
          <span className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-3xl text-white shadow-lg shadow-emerald-900/20">
            <i className="bi bi-building" aria-hidden="true" />
          </span>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
            {t("About Us")}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {t("CGCLA Background")}
          </h1>
          <span className="mx-auto mt-5 block h-1 w-20 rounded-full bg-lime-500" />
        </header>

        <article className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white/95 p-6 shadow-xl shadow-emerald-950/[0.07] sm:p-10 lg:p-12">
          <span
            className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-emerald-600 via-lime-500 to-emerald-800"
            aria-hidden="true"
          />
          <div className="mb-8 flex items-center gap-3 text-emerald-800">
            <i className="bi bi-clock-history text-xl" aria-hidden="true" />
            <h2 className="text-lg font-bold tracking-wide sm:text-xl">
              {t("Our History")}
            </h2>
          </div>

          <div className="space-y-6 text-left text-base leading-8 text-slate-600 sm:text-lg sm:leading-9">
            {backgroundMilestones.map((paragraph) => (
              <p key={paragraph}>{t(paragraph)}</p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
};

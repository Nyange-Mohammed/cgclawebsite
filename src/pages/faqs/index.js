import { Link } from "react-router-dom";
import { useLanguage } from "../../shared/language";

const questions = [
  {
    question: "What services does the Agency provide?",
    answer:
      "The Agency works across areas including chemical analysis, food and drugs, environmental testing, forensic science, and quality control. Contact the Agency to confirm that a specific test is available.",
  },
  {
    question: "How do I request a laboratory test?",
    answer:
      "Contact the Agency before submitting a sample. Staff can advise you on the correct procedure, sample acceptance, and any forms or supporting information needed for your test.",
  },
  {
    question: "How should I prepare and submit a sample?",
    answer:
      "Sample quantity, packaging, preservation, and labelling depend on the material and test required. Please ask the Agency for instructions before collecting or delivering a sample.",
  },
  {
    question: "How long does analysis take?",
    answer:
      "Processing time depends on the type of sample, analysis requested, and current laboratory workload. The expected turnaround can be confirmed when you make your request.",
  },
  {
    question: "How much does a laboratory test cost?",
    answer:
      "Fees depend on the service requested. Contact the Agency for the current charges and payment instructions before submitting your sample.",
  },
  {
    question: "How can I contact the Agency?",
    answer:
      "Call +255-24-2238123 or email info@cgcla.go.tz for guidance about services, sample submission, and other enquiries.",
  },
];

export const FAQs = () => {
  const { t } = useLanguage();

  return (
    <main className="ftco-section faq-section">
      <div className="container">
        <header className="faq-heading">
          <span className="faq-eyebrow">{t("How can we help?")}</span>
          <h1>{t("Frequently Asked Questions")}</h1>
          <p>{t("Helpful information about the Agency and its laboratory services.")}</p>
        </header>

        <div className="faq-list">
          {questions.map(({ question, answer }) => (
            <details className="faq-item" key={question}>
              <summary>{t(question)}</summary>
              <p>{t(answer)}</p>
            </details>
          ))}
        </div>

        <div className="faq-contact">
          <h2>{t("Still have a question?")}</h2>
          <p>{t("Contact the Agency and we will help direct your enquiry.")}</p>
          <Link to="/#contact" className="btn btn-primary">{t("Contact Us")}</Link>
        </div>
      </div>
    </main>
  );
};

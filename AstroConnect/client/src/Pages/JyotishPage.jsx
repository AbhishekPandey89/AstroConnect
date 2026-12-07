
import "./Jyotish.css";
import Navbar from "../Components/Navbar/Navbar";
import { useLanguage } from "../context/LanguageContext";

const jyotishServices = [
  {
    icon: "🔮",
    key: "birthChart",
  },
  {
    icon: "🌙",
    key: "lifeGuidance",
  },
  {
    icon: "🪐",
    key: "planetary",
  },
  {
    icon: "💼",
    key: "career",
  },
  {
    icon: "❤️",
    key: "relationship",
  },
  {
    icon: "✨",
    key: "personal",
  },
];

const processSteps = [
  "step1",
  "step2",
  "step3",
  "step4",
];

const benefits = [
  "benefit1",
  "benefit2",
  "benefit3",
  "benefit4",
  "benefit5",
  "benefit6",
];

function JyotishPage() {
  const { t } = useLanguage();

  return (
    <>
      <Navbar />

      <main className="jyotish-page">

        {/* HERO */}
        <section className="jyotish-hero">
          <div className="jyotish-hero-bg"></div>

          <div className="jyotish-container jyotish-hero-content">

            <div className="jyotish-hero-text">
              <span className="jyotish-label">
                ✦ {t("jyotish.label")}
              </span>

              <h1>
                {t("jyotish.heroTitle")}
                <span> {t("jyotish.heroHighlight")}</span>
              </h1>

              <p>
                {t("jyotish.heroDescription")}
              </p>

              <div className="jyotish-hero-actions">
                <a href="/booking" className="jyotish-primary-btn">
                  {t("jyotish.bookButton")} →
                </a>

                <a href="#jyotish-services" className="jyotish-secondary-btn">
                  {t("jyotish.exploreButton")}
                </a>
              </div>

              <div className="jyotish-trust">
                <div>
                  <strong>10K+</strong>
                  <span>{t("jyotish.consultations")}</span>
                </div>

                <div>
                  <strong>50+</strong>
                  <span>{t("jyotish.acharyas")}</span>
                </div>

                <div>
                  <strong>4.9★</strong>
                  <span>{t("jyotish.rating")}</span>
                </div>
              </div>
            </div>

            <div className="jyotish-chart-card">

              <div className="jyotish-orbit orbit-one"></div>
              <div className="jyotish-orbit orbit-two"></div>

              <div className="jyotish-moon">
                ☾
              </div>

              <div className="jyotish-symbol">
                ✦
              </div>

              <span className="jyotish-star star-one">✦</span>
              <span className="jyotish-star star-two">✧</span>
              <span className="jyotish-star star-three">✦</span>
              <span className="jyotish-star star-four">✧</span>

              {/* Ganesh Ji Image */}
              <div className="mandala">
                <img
                  src="/images/ganeshji.png"
                  alt="Lord Ganesha"
                  className="hero-ganesh-image"
                />
              </div>

              <div className="jyotish-chart-info">
                <small>{t("jyotish.label")}</small>
                <strong>{t("jyotish.chartTitle")}</strong>
                <span>{t("jyotish.chartSubtitle")}</span>
              </div>

            </div>

          </div>
        </section>

        {/* INTRO */}
        <section className="jyotish-intro">
          <div className="jyotish-container jyotish-intro-grid">

            <div className="jyotish-intro-card">
              <img
                src="/images/planetary-system.png"
                alt="Planetary System"
                className="jyotish-planetary-image"
              />

              <div>
                <small>{t("jyotish.introLabel")}</small>
                <h3>
                  {t("jyotish.chartTitle")}
                </h3>
              </div>
            </div>

            <div className="jyotish-intro-text">
              <span className="jyotish-section-label">
                ✦ {t("jyotish.introLabel")}
              </span>

              <h2>
                {t("jyotish.introTitle")}
                <span> {t("jyotish.introHighlight")}</span>
              </h2>

              <p>
                {t("jyotish.introDescription")}
              </p>
            </div>

          </div>
        </section>

        {/* SERVICES */}
        <section
          className="jyotish-services"
          id="jyotish-services"
        >
          <div className="jyotish-container">

            <div className="jyotish-section-heading">
              <span className="jyotish-section-label">
                ✦ {t("jyotish.servicesLabel")}
              </span>

              <h2>
                {t("jyotish.servicesTitle")}
                <span> {t("jyotish.servicesHighlight")}</span>
              </h2>

              <p>
                {t("jyotish.servicesDescription")}
              </p>
            </div>

            <div className="jyotish-services-grid">

              {jyotishServices.map((service) => (
                <article
                  className="jyotish-service-card"
                  key={service.key}
                >
                  <div className="jyotish-service-icon">
                    {service.icon}
                  </div>

                  <h3>
                    {t(`jyotish.${service.key}.title`)}
                  </h3>

                  <p>
                    {t(`jyotish.${service.key}.description`)}
                  </p>

                  <a href="/booking">
                    {t("jyotish.consultAcharya")} <span>→</span>
                  </a>
                </article>
              ))}

            </div>

          </div>
        </section>

        {/* PROCESS */}
        <section className="jyotish-process">
          <div className="jyotish-container">

            <div className="jyotish-section-heading">
              <span className="jyotish-section-label">
                ✦ {t("jyotish.processLabel")}
              </span>

              <h2>
                {t("jyotish.processTitle")}
                <span> {t("jyotish.processHighlight")}</span>
              </h2>
            </div>

            <div className="jyotish-process-grid">

              {processSteps.map((step, index) => (
                <div className="jyotish-process-card" key={step}>
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3>{t(`jyotish.${step}.title`)}</h3>
                    <p>{t(`jyotish.${step}.description`)}</p>
                  </div>
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* BENEFITS */}
        <section className="jyotish-benefits">
          <div className="jyotish-container jyotish-benefits-grid">

            <div>
              <span className="jyotish-section-label">
                ✦ {t("jyotish.benefitsLabel")}
              </span>

              <h2>
                {t("jyotish.benefitsTitle")}
                <span> {t("jyotish.benefitsHighlight")}</span>
              </h2>

              <p>
                {t("jyotish.benefitsDescription")}
              </p>

              <a href="/acharyas" className="jyotish-outline-btn">
                {t("jyotish.meetAcharyas")} →
              </a>
            </div>

            <div className="jyotish-benefit-list">

              {benefits.map((benefit, index) => (
                <div className="jyotish-benefit" key={benefit}>
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <strong>
                    {t(`jyotish.${benefit}.title`)}
                  </strong>

                  <i>✓</i>
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="jyotish-cta">
          <div className="jyotish-container">

            <span>✦ {t("jyotish.ctaLabel")}</span>

            <h2>
              {t("jyotish.ctaTitle")}
              <span> {t("jyotish.ctaHighlight")}</span>
            </h2>

            <p>
              {t("jyotish.ctaDescription")}
            </p>

            <a href="/booking">
              {t("jyotish.ctaButton")} →
            </a>

          </div>
        </section>

      </main>
    </>
  );
}

export default JyotishPage;

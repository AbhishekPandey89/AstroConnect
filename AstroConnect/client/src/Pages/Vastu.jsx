
import Navbar from "../Components/Navbar/Navbar";
import VastuConsultation from "../Components/Vastu/VastuConsultation";
import { useLanguage } from "../context/LanguageContext";
import "./Vastu.css";

function Vastu() {
  const { t } = useLanguage();

  const services = [
    {
      icon: "🏠",
      key: "home",
    },
    {
      icon: "🏢",
      key: "office",
    },
    {
      icon: "📐",
      key: "plot",
    },
    {
      icon: "🧭",
      key: "direction",
    },
  ];

  const process = ["step1", "step2", "step3"];

  const points = ["point1", "point2", "point3"];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <Navbar />

      <main className="vastu-page">

        {/* HERO */}
        <section className="vastu-hero">
          <div className="vastu-container vastu-hero-grid">

            <div className="vastu-hero-content">

              <span className="section-label">
                ✦ {t("vastu", "heroLabel")}
              </span>

              <h1>
                {t("vastu", "heroTitle")}
                <span> {t("vastu", "heroHighlight")}</span>
              </h1>

              <p>
                {t("vastu", "heroDescription")}
              </p>

              <div className="vastu-hero-actions">

                <button
                  type="button"
                  className="vastu-primary-btn"
                  onClick={() => scrollTo("vastu-services")}
                >
                  {t("vastu", "exploreServices")} →
                </button>

                <button
                  type="button"
                  className="vastu-secondary-btn"
                  onClick={() => scrollTo("vastu-process")}
                >
                  {t("vastu", "howItWorks")}
                </button>

              </div>

              <div className="vastu-hero-trust">
                <span>✦ {t("vastu", "traditionalWisdom")}</span>
                <span>✦ {t("vastu", "personalGuidance")}</span>
              </div>

            </div>

            <div className="vastu-hero-card">

              {/* Full Card Background Image */}
              <img
                src="/images/vastu-compass-mandala.png"
                alt="Golden Vastu Compass"
                className="vastu-card-bg-image"
              />

              <div className="vastu-card-overlay"></div>

              <div className="vastu-card-decoration vastu-decoration-one"></div>
              <div className="vastu-card-decoration vastu-decoration-two"></div>

              <span className="vastu-card-label">
                {t("vastu", "cardLabel")}
              </span>

              <strong>
                {t("vastu", "cardTitle")}
              </strong>

              <p>
                {t("vastu", "cardDescription")}
              </p>

              <div className="vastu-card-bottom">
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
              </div>

            </div>

          </div>
        </section>

        {/* INTRO */}
        <section className="vastu-intro">
          <div className="vastu-container">

            <div className="vastu-section-heading">

              <span className="section-label">
                ✦ {t("vastu", "introLabel")}
              </span>

              <h2>
                {t("vastu", "introTitle")}
                <span> {t("vastu", "introHighlight")}</span>
              </h2>

              <p>
                {t("vastu", "introDescription")}
              </p>

            </div>

          </div>
        </section>

        {/* SERVICES */}
        <section
          className="vastu-services"
          id="vastu-services"
        >
          <div className="vastu-container">

            <div className="vastu-section-heading">

              <span className="section-label">
                ✦ {t("vastu", "servicesLabel")}
              </span>

              <h2>
                {t("vastu", "servicesTitle")}
                <span> {t("vastu", "servicesHighlight")}</span>
              </h2>

              <p>
                {t("vastu", "servicesDescription")}
              </p>

            </div>

            <div className="vastu-services-grid">

              {services.map((service, index) => (
                <article
                  className="vastu-service-card"
                  key={service.key}
                  style={{ "--card-index": index }}
                >

                  <div className="vastu-service-top">
                    <div className="vastu-service-icon">
                      {service.icon}
                    </div>

                    <span className="vastu-service-number">
                      0{index + 1}
                    </span>
                  </div>

                  <h3>
                    {t(`vastu.services.${service.key}`, "title")}
                  </h3>

                  <p>
                    {t(`vastu.services.${service.key}`, "description")}
                  </p>

                  <button
                    type="button"
                    onClick={() => scrollTo("vastu-consultation")}
                  >
                    {t("vastu", "consultNow")} <span>→</span>
                  </button>

                </article>
              ))}

            </div>

          </div>
        </section>

        {/* PERSONALIZED GUIDANCE */}
        <section className="vastu-guidance">
          <div className="vastu-container">

            <div className="vastu-guidance-grid">

              <div className="vastu-guidance-content">

                <span className="section-label">
                  ✦ {t("vastu", "guidanceLabel")}
                </span>

                <h2>
                  {t("vastu", "guidanceTitle")}
                  <span> {t("vastu", "guidanceHighlight")}</span>
                </h2>

                <p>
                  {t("vastu", "guidanceDescription")}
                </p>

                <div className="vastu-points">

                  {points.map((point) => (
                    <div key={point}>
                      <span>✓</span>
                      <p>
                        {t("vastu.points", point)}
                      </p>
                    </div>
                  ))}

                </div>

              </div>

              <div className="vastu-highlight-card">

                <div className="vastu-highlight-decoration"></div>

                <div className="vastu-highlight-symbol">
                  ✦
                </div>

                <span className="vastu-highlight-label">
                  {t("vastu", "wisdomLabel")}
                </span>

                <h3>
                  {t("vastu", "wisdomTitle")}
                </h3>

                <p>
                  {t("vastu", "wisdomDescription")}
                </p>

                <div className="vastu-highlight-line"></div>

                <small>
                  {t("vastu", "wisdomFooter")}
                </small>

              </div>

            </div>

          </div>
        </section>

        {/* PROCESS */}
        <section
          className="vastu-process"
          id="vastu-process"
        >
          <div className="vastu-container">

            <div className="vastu-section-heading center">

              <span className="section-label">
                ✦ {t("vastu", "processLabel")}
              </span>

              <h2>
                {t("vastu", "processTitle")}
                <span> {t("vastu", "processHighlight")}</span>
              </h2>

              <p>
                {t("vastu", "processDescription")}
              </p>

            </div>

            <div className="vastu-process-grid">

              {process.map((step, index) => (
                <div
                  className="vastu-process-card"
                  key={step}
                >

                  <span className="vastu-process-number">
                    0{index + 1}
                  </span>

                  <div className="vastu-process-icon">
                    {["📝", "🙏", "✨"][index]}
                  </div>

                  <h3>
                    {t(`vastu.process.${step}`, "title")}
                  </h3>

                  <p>
                    {t(`vastu.process.${step}`, "description")}
                  </p>

                </div>
              ))}

            </div>

          </div>
        </section>

        {/* CTA */}
        <section
          className="vastu-consultation"
          id="vastu-consultation"
        >
          <div className="vastu-container">

            <div className="vastu-cta-card">

              <div className="vastu-cta-content">

                <span className="section-label">
                  ✦ {t("vastu", "ctaLabel")}
                </span>

                <h2>
                  {t("vastu", "ctaTitle")}
                </h2>

                <p>
                  {t("vastu", "ctaDescription")}
                </p>

              </div>

              <button
                type="button"
                onClick={() => {
                  window.location.href = "/acharyas";
                }}
              >
                {t("vastu", "ctaButton")} →
              </button>

            </div>

          </div>
        </section>

        {/* CONSULTATION FORM */}
        <VastuConsultation />

      </main>
    </>
  );
}

export default Vastu;

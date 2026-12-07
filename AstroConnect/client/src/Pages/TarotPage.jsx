import "./TarotPage.css";
import Navbar from "../Components/Navbar/Navbar";
import { useLanguage } from "../context/LanguageContext";

const tarotServices = [
  { icon: "🃏", key: "reading" },
  { icon: "❤️", key: "love" },
  { icon: "💼", key: "career" },
  { icon: "🔮", key: "future" },
];

const tarotCards = [
  { icon: "☀️", key: "sun" },
  { icon: "🌙", key: "moon" },
  { icon: "⭐", key: "star" },
];

function TarotPage() {
  const { t } = useLanguage();

  const handleBooking = () => {
    window.location.href = "/booking";
  };

  return (
    <div className="tarot-page">
      <Navbar />

      {/* HERO */}
      <section className="tarot-hero">
        <div className="tarot-container tarot-hero-grid">

          <div className="tarot-hero-content">
            <span className="tarot-label">
              ✦ {t("tarot", "heroLabel")}
            </span>

            <h1>
              {t("tarot", "heroTitle")}
              <span>{t("tarot", "heroHighlight")}</span>
            </h1>

            <p>
              {t("tarot", "heroDescription")}
            </p>

            <div className="tarot-hero-actions">
              <button
                type="button"
                className="tarot-primary-btn"
                onClick={handleBooking}
              >
                {t("tarot", "bookButton")} →
              </button>

              <a
                href="#tarot-services"
                className="tarot-secondary-btn"
              >
                {t("tarot", "exploreButton")}
              </a>
            </div>

            <div className="tarot-trust">
              <span>✦ {t("tarot", "trustOne")}</span>
              <span>✦ {t("tarot", "trustTwo")}</span>
              <span>✦ {t("tarot", "trustThree")}</span>
            </div>
          </div>

          {/* TAROT VISUAL */}
          <div className="tarot-visual">
            <div className="tarot-glow"></div>

            <div className="tarot-card tarot-card-back">
              <div className="tarot-card-inner">
                <span>✦</span>
                <strong>ASTRO</strong>
                <small>CONNECT</small>
              </div>
            </div>

            <div className="tarot-floating-card tarot-floating-left">
              🌙
            </div>

            <div className="tarot-floating-card tarot-floating-right">
              ⭐
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section
        className="tarot-services"
        id="tarot-services"
      >
        <div className="tarot-container">

          <div className="tarot-section-heading">
            <span>
              ✦ {t("tarot", "servicesLabel")}
            </span>

            <h2>
              {t("tarot", "servicesTitle")}
              <strong> {t("tarot", "servicesHighlight")}</strong>
            </h2>

            <p>
              {t("tarot", "servicesDescription")}
            </p>
          </div>

          <div className="tarot-services-grid">
            {tarotServices.map((service) => (
              <article
                className="tarot-service-card"
                key={service.key}
              >
                <div className="tarot-service-icon">
                  {service.icon}
                </div>

                <h3>
                  {t(`tarot.services.${service.key}`, "title")}
                </h3>

                <p>
                  {t(`tarot.services.${service.key}`, "description")}
                </p>

                <button
                  type="button"
                  onClick={handleBooking}
                >
                  {t("tarot", "exploreReading")} →
                </button>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="tarot-process">
        <div className="tarot-container">

          <div className="tarot-section-heading">
            <span>
              ✦ {t("tarot", "processLabel")}
            </span>

            <h2>
              {t("tarot", "processTitle")}
              <strong> {t("tarot", "processHighlight")}</strong>
            </h2>
          </div>

          <div className="tarot-process-grid">

            {["one", "two", "three"].map((step, index) => (
              <article
                className="tarot-process-card"
                key={step}
              >
                <div>0{index + 1}</div>

                <h3>
                  {t(`tarot.process.${step}`, "title")}
                </h3>

                <p>
                  {t(`tarot.process.${step}`, "description")}
                </p>
              </article>
            ))}

          </div>

        </div>
      </section>

      {/* TAROT SYMBOLISM */}
      <section className="tarot-symbols">
        <div className="tarot-container">

          <div className="tarot-section-heading">
            <span>
              ✦ {t("tarot", "symbolsLabel")}
            </span>

            <h2>
              {t("tarot", "symbolsTitle")}
              <strong> {t("tarot", "symbolsHighlight")}</strong>
            </h2>

            <p>
              {t("tarot", "symbolsDescription")}
            </p>
          </div>

          <div className="tarot-symbol-grid">
            {tarotCards.map((card) => (
              <article
                className="tarot-symbol-card"
                key={card.key}
              >
                <span>{card.icon}</span>

                <h3>
                  {t(`tarot.symbols.${card.key}`, "title")}
                </h3>

                <p>
                  {t(`tarot.symbols.${card.key}`, "description")}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="tarot-cta">
        <div className="tarot-container">

          <span>
            ✦ {t("tarot", "ctaLabel")}
          </span>

          <h2>
            {t("tarot", "ctaTitle")}
            <strong> {t("tarot", "ctaHighlight")}</strong>
          </h2>

          <p>
            {t("tarot", "ctaDescription")}
          </p>

          <button
            type="button"
            onClick={handleBooking}
          >
            {t("tarot", "ctaButton")} →
          </button>

        </div>
      </section>

    </div>
  );
}

export default TarotPage;
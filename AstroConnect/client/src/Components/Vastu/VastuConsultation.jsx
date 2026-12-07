
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./VastuConsultation.css";
import { createVastuConsultation } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

function VastuConsultation() {
  const { user, token } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    propertyType: "",
    propertySize: "",
    location: "",
    facing: "",
    concern: "",
    name: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token || !user) {
      navigate("/login", {
        state: {
          from: {
            pathname: "/vastu",
          },
        },
      });
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const response = await createVastuConsultation(form);

      if (!response.success) {
        setError(
          response.message ||
            t("vastuConsultation", "submitError")
        );
        return;
      }

      setSubmitted(true);

      setForm({
        propertyType: "",
        propertySize: "",
        location: "",
        facing: "",
        concern: "",
        name: user?.name || "",
        phone: user?.phone || "",
        email: user?.email || "",
      });
    } catch (err) {
      console.error("Vastu consultation error:", err);

      setError(
        err.message ||
          t("vastuConsultation", "submitError")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="vastu-consultation-section">
      <div className="vastu-consultation-container">

        {/* Heading */}
        <div className="vastu-consultation-heading">
          <span className="vastu-consultation-label">
            ✦ {t("vastuConsultation", "label")}
          </span>

          <h2>
            {t("vastuConsultation", "headingStart")}
            <span>
              {" "}{t("vastuConsultation", "headingHighlight")}
            </span>
          </h2>

          <p>
            {t("vastuConsultation", "description")}
          </p>
        </div>

        {/* Form Card */}
        <div className="vastu-consultation-card">

          {submitted ? (
            <div className="vastu-success-message">
              <div className="vastu-success-icon">
                ✓
              </div>

              <h3>
                {t("vastuConsultation", "successTitle")}
              </h3>

              <p>
                {t("vastuConsultation", "successDescription")}
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
              >
                {t("vastuConsultation", "submitAnother")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>

              {error && (
                <div className="vastu-form-error">
                  ⚠️ {error}
                </div>
              )}

              <div className="vastu-form-grid">

                {/* Property Type */}
                <div className="vastu-form-group">
                  <label htmlFor="propertyType">
                    {t("vastuConsultation", "propertyType")} *
                  </label>

                  <select
                    id="propertyType"
                    name="propertyType"
                    value={form.propertyType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      {t("vastuConsultation", "selectPropertyType")}
                    </option>
                    <option value="home">
                      {t("vastuConsultation", "home")}
                    </option>
                    <option value="office">
                      {t("vastuConsultation", "office")}
                    </option>
                    <option value="shop">
                      {t("vastuConsultation", "shop")}
                    </option>
                    <option value="plot">
                      {t("vastuConsultation", "plot")}
                    </option>
                    <option value="factory">
                      {t("vastuConsultation", "factory")}
                    </option>
                  </select>
                </div>

                {/* Property Size */}
                <div className="vastu-form-group">
                  <label htmlFor="propertySize">
                    {t("vastuConsultation", "propertySize")}
                  </label>

                  <input
                    id="propertySize"
                    type="text"
                    name="propertySize"
                    value={form.propertySize}
                    onChange={handleChange}
                    placeholder={t("vastuConsultation", "sizePlaceholder")}
                  />
                </div>

                {/* Location */}
                <div className="vastu-form-group">
                  <label htmlFor="location">
                    {t("vastuConsultation", "location")} *
                  </label>

                  <input
                    id="location"
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder={t("vastuConsultation", "locationPlaceholder")}
                    required
                  />
                </div>

                {/* Facing */}
                <div className="vastu-form-group">
                  <label htmlFor="facing">
                    {t("vastuConsultation", "facing")}
                  </label>

                  <select
                    id="facing"
                    name="facing"
                    value={form.facing}
                    onChange={handleChange}
                  >
                    <option value="">
                      {t("vastuConsultation", "selectDirection")}
                    </option>
                    <option value="north">
                      {t("vastuConsultation", "north")}
                    </option>
                    <option value="south">
                      {t("vastuConsultation", "south")}
                    </option>
                    <option value="east">
                      {t("vastuConsultation", "east")}
                    </option>
                    <option value="west">
                      {t("vastuConsultation", "west")}
                    </option>
                    <option value="north-east">
                      {t("vastuConsultation", "northEast")}
                    </option>
                    <option value="north-west">
                      {t("vastuConsultation", "northWest")}
                    </option>
                    <option value="south-east">
                      {t("vastuConsultation", "southEast")}
                    </option>
                    <option value="south-west">
                      {t("vastuConsultation", "southWest")}
                    </option>
                  </select>
                </div>

                {/* Name */}
                <div className="vastu-form-group">
                  <label htmlFor="name">
                    {t("vastuConsultation", "name")} *
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder={t("vastuConsultation", "namePlaceholder")}
                    required
                  />
                </div>

                {/* Phone */}
                <div className="vastu-form-group">
                  <label htmlFor="phone">
                    {t("vastuConsultation", "phone")} *
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder={t("vastuConsultation", "phonePlaceholder")}
                    required
                  />
                </div>

                {/* Email */}
                <div className="vastu-form-group vastu-form-full">
                  <label htmlFor="email">
                    {t("vastuConsultation", "email")}
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={t("vastuConsultation", "emailPlaceholder")}
                  />
                </div>

                {/* Concern */}
                <div className="vastu-form-group vastu-form-full">
                  <label htmlFor="concern">
                    {t("vastuConsultation", "concern")}
                  </label>

                  <textarea
                    id="concern"
                    name="concern"
                    value={form.concern}
                    onChange={handleChange}
                    placeholder={t("vastuConsultation", "concernPlaceholder")}
                    rows="5"
                  />
                </div>

              </div>

              {/* Footer */}
              <div className="vastu-form-footer">
                <p>
                  🔒 {t("vastuConsultation", "privacy")}
                </p>

                <button
                  type="submit"
                  className="vastu-submit-btn"
                  disabled={submitting}
                >
                  {submitting
                    ? t("vastuConsultation", "submitting")
                    : t("vastuConsultation", "submitButton")}
                </button>
              </div>

            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default VastuConsultation;

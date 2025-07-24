import React from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import { useTranslation } from "react-i18next";
import Navbar from "../../Landing/OnePage/navbar";
import Footer from "../../Landing/OnePage/footer";

const PrivacyPolicy = () => {
  const { t } = useTranslation();

  document.title = "Privacy Policy | Zentra Msg";

  // Add the same scroll functionality as Index page
  window.onscroll = function () {
    scrollFunction();
  };

  const scrollFunction = () => {
    const element = document.getElementById("back-to-top");
    if (element) {
      if (
        document.body.scrollTop > 100 ||
        document.documentElement.scrollTop > 100
      ) {
        element.style.display = "block";
      } else {
        element.style.display = "none";
      }
    }
  };

  const toTop = () => {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  };

  return (
    <React.Fragment>
      <div className="layout-wrapper landing">
        <Navbar />

        {/* Privacy Policy Section */}
        <section
          className="section pb-8 hero-section"
          style={{ paddingTop: "120px" }}
        >
          <div className="bg-overlay bg-overlay-pattern"></div>
          <Container>
            <Row className="justify-content-center">
              <Col lg={10}>
                <Card className="shadow-lg">
                  <CardBody className="p-5">
                    <div className="text-center mb-5">
                      <h1 className="display-6 fw-semibold mb-3 lh-base">
                        🛡️{" "}
                        <span className="text-success">
                          {t("Privacy Policy")}
                        </span>
                      </h1>
                      <p className="lead text-muted">
                        {t(
                          "Your privacy is our priority. Learn how we protect and handle your data."
                        )}
                      </p>
                    </div>

                    <div className="privacy-policy-content">
                      <div className="mb-5">
                        <h3 className="fw-semibold mb-3 text-primary">
                          {t("Introduction")}
                        </h3>
                        <p className="fs-16 text-muted lh-base">
                          {t(
                            "At ZentraMSG, we respect your privacy and are committed to protecting your personal data in accordance with applicable laws and regulations. We are fully transparent about how your data is handled."
                          )}
                        </p>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-4 text-primary">
                          {t("Data We Collect")}
                        </h3>
                        <div className="vstack gap-3">
                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-success-subtle text-success">
                                  <i className="ri-checkbox-circle-fill"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "Contact information: name, email, phone number."
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-success-subtle text-success">
                                  <i className="ri-checkbox-circle-fill"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "Technical information: IP address, device and browser type, timestamps, visited pages."
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-success-subtle text-success">
                                  <i className="ri-checkbox-circle-fill"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "Session information: We do not store or read any message content or attachments. Messages are processed only through your active session."
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-4 text-primary">
                          {t("Message and Media Privacy")}
                        </h3>
                        <div className="vstack gap-3">
                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-info-subtle text-info">
                                  <i className="ri-shield-check-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "We do not read or store any message content or media (images, videos, files)."
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-info-subtle text-info">
                                  <i className="ri-lock-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "All media is encrypted end-to-end by WhatsApp."
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-info-subtle text-info">
                                  <i className="ri-exchange-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "ZentraMSG functions solely as a technical intermediary between the user's device and WhatsApp, with no access to message content."
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-4 text-primary">
                          {t("How We Use Your Data")}
                        </h3>
                        <div className="row g-3">
                          <div className="col-md-6">
                            <div className="d-flex align-items-start">
                              <div className="flex-shrink-0 me-3">
                                <div className="avatar-xs">
                                  <div className="avatar-title rounded-circle bg-warning-subtle text-warning">
                                    <i className="ri-settings-line"></i>
                                  </div>
                                </div>
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted mb-0">
                                  {t(
                                    "To provide and manage ZentraMSG services."
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="col-md-6">
                            <div className="d-flex align-items-start">
                              <div className="flex-shrink-0 me-3">
                                <div className="avatar-xs">
                                  <div className="avatar-title rounded-circle bg-warning-subtle text-warning">
                                    <i className="ri-speed-up-line"></i>
                                  </div>
                                </div>
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted mb-0">
                                  {t(
                                    "To enhance user experience and system performance."
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="col-md-6">
                            <div className="d-flex align-items-start">
                              <div className="flex-shrink-0 me-3">
                                <div className="avatar-xs">
                                  <div className="avatar-title rounded-circle bg-warning-subtle text-warning">
                                    <i className="ri-notification-line"></i>
                                  </div>
                                </div>
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted mb-0">
                                  {t(
                                    "To send important updates and notifications."
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="col-md-6">
                            <div className="d-flex align-items-start">
                              <div className="flex-shrink-0 me-3">
                                <div className="avatar-xs">
                                  <div className="avatar-title rounded-circle bg-warning-subtle text-warning">
                                    <i className="ri-shield-line"></i>
                                  </div>
                                </div>
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted mb-0">
                                  {t("To ensure security and prevent misuse.")}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-3 text-primary">
                          {t("Cookies")}
                        </h3>
                        <p className="fs-16 text-muted lh-base">
                          {t(
                            "We use cookies to enhance performance. You can manage your cookie preferences through your browser settings."
                          )}
                        </p>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-4 text-primary">
                          {t("Data Sharing")}
                        </h3>
                        <p className="fs-16 text-muted mb-4">
                          {t(
                            "We do not share your data except in the following cases:"
                          )}
                        </p>
                        <div className="vstack gap-3">
                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-danger-subtle text-danger">
                                  <i className="ri-bank-card-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "With payment service providers for billing purposes."
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-danger-subtle text-danger">
                                  <i className="ri-government-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "With legal authorities when officially required."
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-danger-subtle text-danger">
                                  <i className="ri-shield-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "To protect the system and prevent malicious activity."
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-3 text-primary">
                          {t("Data Protection")}
                        </h3>
                        <p className="fs-16 text-muted lh-base">
                          {t(
                            "We implement strong technical and organizational measures to safeguard your data against unauthorized access."
                          )}
                        </p>
                      </div>

                      <div className="mb-0">
                        <h3 className="fw-semibold mb-3 text-primary">
                          {t("User Rights")}
                        </h3>
                        <p className="fs-16 text-muted mb-3">
                          {t(
                            "You have the right to access, correct, or request deletion of your personal data at any time by contacting us at:"
                          )}
                        </p>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0 me-3">
                            <div className="avatar-xs">
                              <div className="avatar-title rounded-circle bg-primary-subtle text-primary">
                                <i className="ri-mail-line"></i>
                              </div>
                            </div>
                          </div>
                          <div className="flex-grow-1">
                            <h5 className="fs-16 mb-1">{t("Email")}</h5>
                            <a
                              href="mailto:info@zentramsg.com"
                              className="text-primary text-decoration-underline"
                            >
                              info@zentramsg.com
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            </Row>
          </Container>
        </section>

        <Footer />

        {/* Back to top button */}
        <button
          onClick={() => toTop()}
          style={{ backgroundColor: "#199f74", color: "white" }}
          className="btn btn-icon landing-back-top"
          id="back-to-top"
        >
          <i className="ri-arrow-up-line"></i>
        </button>
      </div>
    </React.Fragment>
  );
};

export default PrivacyPolicy;

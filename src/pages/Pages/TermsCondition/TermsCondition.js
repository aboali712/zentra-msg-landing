import React from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import { useTranslation } from "react-i18next";

import Navbar from "../../Landing/OnePage/navbar";
import Footer from "../../Landing/OnePage/footer";

const TermsCondition = () => {
  const { t } = useTranslation();

  document.title = "Terms & Conditions | Zentra Msg";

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

        {/* Terms & Conditions Section */}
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
                        📜{" "}
                        <span className="text-success">
                          {t("Terms & Conditions")}
                        </span>
                      </h1>
                      <p className="lead text-muted">
                        {t(
                          "Please read these terms carefully before using our services."
                        )}
                      </p>
                    </div>

                    <div className="terms-conditions-content">
                      <div className="mb-5">
                        <h3 className="fw-semibold mb-3 text-primary">
                          {t("Introduction")}
                        </h3>
                        <p className="fs-16 text-muted lh-base">
                          {t(
                            "By using the ZentraMsg platform, you agree to these Terms and Conditions in full."
                          )}
                        </p>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-4 text-primary">
                          {t("Registration and Account")}
                        </h3>
                        <div className="vstack gap-3">
                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-success-subtle text-success">
                                  <i className="ri-user-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t("Users must be 18 years old or above.")}
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-success-subtle text-success">
                                  <i className="ri-shield-user-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "Users agree to provide accurate information and are responsible for maintaining account security."
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-4 text-primary">
                          {t("Use of Service")}
                        </h3>
                        <div className="vstack gap-3">
                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-info-subtle text-info">
                                  <i className="ri-scales-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "The service must be used for legal purposes only."
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-info-subtle text-info">
                                  <i className="ri-spam-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "Sending spam or illegal content is prohibited."
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-4 text-primary">
                          {t("Subscriptions and Payment")}
                        </h3>
                        <div className="vstack gap-3">
                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-warning-subtle text-warning">
                                  <i className="ri-timer-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "The platform offers a limited free trial, after which a paid subscription is required."
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                              <div className="avatar-xs">
                                <div className="avatar-title rounded-circle bg-warning-subtle text-warning">
                                  <i className="ri-refund-line"></i>
                                </div>
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <p className="text-muted mb-0">
                                {t(
                                  "No refunds will be issued once the paid service begins."
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-3 text-primary">
                          {t("Intellectual Property")}
                        </h3>
                        <div className="d-flex align-items-start">
                          <div className="flex-shrink-0 me-3">
                            <div className="avatar-xs">
                              <div className="avatar-title rounded-circle bg-primary-subtle text-primary">
                                <i className="ri-copyright-line"></i>
                              </div>
                            </div>
                          </div>
                          <div className="flex-grow-1">
                            <p className="fs-16 text-muted lh-base mb-0">
                              {t(
                                "All intellectual property rights, software, and materials on the platform belong to ZentraMsg."
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-3 text-primary">
                          {t("Limitation of Liability")}
                        </h3>
                        <div className="d-flex align-items-start">
                          <div className="flex-shrink-0 me-3">
                            <div className="avatar-xs">
                              <div className="avatar-title rounded-circle bg-danger-subtle text-danger">
                                <i className="ri-error-warning-line"></i>
                              </div>
                            </div>
                          </div>
                          <div className="flex-grow-1">
                            <p className="fs-16 text-muted lh-base mb-0">
                              {t(
                                "ZentraMsg is not liable for any losses resulting from misuse of the system by users."
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-3 text-primary">
                          {t("Service Termination")}
                        </h3>
                        <div className="d-flex align-items-start">
                          <div className="flex-shrink-0 me-3">
                            <div className="avatar-xs">
                              <div className="avatar-title rounded-circle bg-secondary-subtle text-secondary">
                                <i className="ri-close-circle-line"></i>
                              </div>
                            </div>
                          </div>
                          <div className="flex-grow-1">
                            <p className="fs-16 text-muted lh-base mb-0">
                              {t(
                                "ZentraMsg reserves the right to terminate or suspend accounts that violate these terms or use the system illegally."
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <h3 className="fw-semibold mb-3 text-primary">
                          {t("Changes")}
                        </h3>
                        <div className="d-flex align-items-start">
                          <div className="flex-shrink-0 me-3">
                            <div className="avatar-xs">
                              <div className="avatar-title rounded-circle bg-info-subtle text-info">
                                <i className="ri-edit-line"></i>
                              </div>
                            </div>
                          </div>
                          <div className="flex-grow-1">
                            <p className="fs-16 text-muted lh-base mb-0">
                              {t(
                                "ZentraMsg reserves the right to modify these terms, with notifications provided for significant changes."
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="border-top pt-4">
                        <div className="text-center">
                          <h4 className="fw-semibold mb-3 text-primary">
                            {t("Contact Us")}
                          </h4>

                          <div className="d-flex justify-content-center">
                            <div className="d-flex align-items-center">
                              <div className="flex-shrink-0 me-3">
                                <div className="avatar-xs">
                                  <div className="avatar-title rounded-circle bg-primary-subtle text-primary">
                                    <i className="ri-mail-line"></i>
                                  </div>
                                </div>
                              </div>
                              <div className="flex-grow-1 text-start">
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

export default TermsCondition;

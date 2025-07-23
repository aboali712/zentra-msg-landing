import React from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import BreadCrumb from "../../../Components/Common/BreadCrumb";
import { useTranslation } from "react-i18next";

const TermsCondition = () => {
  const { t } = useTranslation();

  document.title = "Terms & Conditions | Zentra Msg";

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Terms & Conditions" pageTitle="Pages" />

          <Row className="justify-content-center mt-4">
            <Col lg={10}>
              <Card>
                <CardBody className="p-4">
                  <div className="text-center mb-4">
                    <h4 className="fw-semibold fs-22">
                      📜 {t("Terms & Conditions")}
                    </h4>
                  </div>

                  <div className="terms-conditions-content">
                    <h5 className="fw-semibold mb-3">{t("Introduction")}</h5>
                    <p>
                      {t(
                        "By using the ZentraMsg platform, you agree to these Terms and Conditions in full."
                      )}
                    </p>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Registration and Account")}
                    </h5>
                    <ul className="list-unstyled vstack gap-2">
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t("Users must be 18 years old or above.")}
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t(
                              "Users agree to provide accurate information and are responsible for maintaining account security."
                            )}
                          </div>
                        </div>
                      </li>
                    </ul>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Use of Service")}
                    </h5>
                    <ul className="list-unstyled vstack gap-2">
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t(
                              "The service must be used for legal purposes only."
                            )}
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t(
                              "Sending spam or illegal content is prohibited."
                            )}
                          </div>
                        </div>
                      </li>
                    </ul>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Subscriptions and Payment")}
                    </h5>
                    <ul className="list-unstyled vstack gap-2">
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t(
                              "The platform offers a limited free trial, after which a paid subscription is required."
                            )}
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t(
                              "No refunds will be issued once the paid service begins."
                            )}
                          </div>
                        </div>
                      </li>
                    </ul>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Intellectual Property")}
                    </h5>
                    <p>
                      {t(
                        "All intellectual property rights, software, and materials on the platform belong to ZentraMsg."
                      )}
                    </p>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Limitation of Liability")}
                    </h5>
                    <p>
                      {t(
                        "ZentraMsg is not liable for any losses resulting from misuse of the system by users."
                      )}
                    </p>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Service Termination")}
                    </h5>
                    <p>
                      {t(
                        "ZentraMsg reserves the right to terminate or suspend accounts that violate these terms or use the system illegally."
                      )}
                    </p>

                    <h5 className="fw-semibold mb-3 mt-4">{t("Changes")}</h5>
                    <p>
                      {t(
                        "ZentraMsg reserves the right to modify these terms, with notifications provided for significant changes."
                      )}
                    </p>

                    <div className="mt-4 pt-3 border-top">
                      <p className="text-muted mb-1">
                        <strong>{t("Contact us")}:</strong>
                      </p>
                      <p className="text-muted">
                        <strong>{t("Email")}:</strong>{" "}
                        <a href="mailto:info@zentramsg.com">
                          info@zentramsg.com
                        </a>
                      </p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default TermsCondition;

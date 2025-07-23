import React from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import BreadCrumb from "../../../Components/Common/BreadCrumb";
import { useTranslation } from "react-i18next";

const PrivacyPolicy = () => {
  const { t } = useTranslation();

  document.title = "Privacy Policy | Zentra Msg";

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Privacy Policy" pageTitle="Pages" />

          <Row className="justify-content-center mt-4">
            <Col lg={10}>
              <Card>
                <CardBody className="p-4">
                  <div className="text-center mb-4">
                    <h4 className="fw-semibold fs-22">
                      🛡️ {t("Privacy Policy")}
                    </h4>
                  </div>

                  <div className="privacy-policy-content">
                    <h5 className="fw-semibold mb-3">{t("Introduction")}</h5>
                    <p>
                      {t(
                        "At ZentraMSG, we respect your privacy and are committed to protecting your personal data in accordance with applicable laws and regulations. We are fully transparent about how your data is handled."
                      )}
                    </p>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Data We Collect")}
                    </h5>
                    <ul className="list-unstyled vstack gap-2">
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t(
                              "Contact information: name, email, phone number."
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
                              "Technical information: IP address, device and browser type, timestamps, visited pages."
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
                              "Session information: We do not store or read any message content or attachments. Messages are processed only through your active session."
                            )}
                          </div>
                        </div>
                      </li>
                    </ul>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Message and Media Privacy")}
                    </h5>
                    <ul className="list-unstyled vstack gap-2">
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t(
                              "We do not read or store any message content or media (images, videos, files)."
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
                              "All media is encrypted end-to-end by WhatsApp."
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
                              "ZentraMSG functions solely as a technical intermediary between the user's device and WhatsApp, with no access to message content."
                            )}
                          </div>
                        </div>
                      </li>
                    </ul>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("How We Use Your Data")}
                    </h5>
                    <ul className="list-unstyled vstack gap-2">
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t("To provide and manage ZentraMSG services.")}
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
                              "To enhance user experience and system performance."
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
                            {t("To send important updates and notifications.")}
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t("To ensure security and prevent misuse.")}
                          </div>
                        </div>
                      </li>
                    </ul>

                    <h5 className="fw-semibold mb-3 mt-4">{t("Cookies")}</h5>
                    <p>
                      {t(
                        "We use cookies to enhance performance. You can manage your cookie preferences through your browser settings."
                      )}
                    </p>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Data Sharing")}
                    </h5>
                    <p>
                      {t(
                        "We do not share your data except in the following cases:"
                      )}
                    </p>
                    <ul className="list-unstyled vstack gap-2">
                      <li>
                        <div className="d-flex">
                          <div className="flex-shrink-0 text-success me-1">
                            <i className="ri-checkbox-circle-fill fs-15 align-middle"></i>
                          </div>
                          <div className="flex-grow-1">
                            {t(
                              "With payment service providers for billing purposes."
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
                              "With legal authorities when officially required."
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
                              "To protect the system and prevent malicious activity."
                            )}
                          </div>
                        </div>
                      </li>
                    </ul>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("Data Protection")}
                    </h5>
                    <p>
                      {t(
                        "We implement strong technical and organizational measures to safeguard your data against unauthorized access."
                      )}
                    </p>

                    <h5 className="fw-semibold mb-3 mt-4">
                      {t("User Rights")}
                    </h5>
                    <p>
                      {t(
                        "You have the right to access, correct, or request deletion of your personal data at any time by contacting us at:"
                      )}
                    </p>
                    <p>
                      <strong>{t("Email")}:</strong>{" "}
                      <a href="mailto:info@zentramsg.com">info@zentramsg.com</a>
                    </p>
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

export default PrivacyPolicy;

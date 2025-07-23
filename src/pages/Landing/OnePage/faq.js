import React, { useState } from "react";
import { Col, Container, Row, Collapse } from "reactstrap";
import classnames from "classnames";
import { useTranslation } from "react-i18next";
import useLangDirection from "../../../hooks/useLangDirection";

const Faqs = () => {
  const { t } = useTranslation();
  const { direction } = useLangDirection();

  const [col1, setcol1] = useState(true);
  const [col2, setcol2] = useState(false);
  const [col3, setcol3] = useState(false);
  const [col4, setcol4] = useState(false);
  const [col5, setcol5] = useState(false);
  const [col6, setcol6] = useState(false);

  const [col9, setcol9] = useState(false);
  const [col10, setcol10] = useState(true);
  const [col11, setcol11] = useState(false);
  const [col12, setcol12] = useState(false);

  const t_col1 = () => {
    setcol1(!col1);
    setcol2(false);
    setcol3(false);
    setcol4(false);
    setcol5(false);
    setcol6(false);
  };

  const t_col2 = () => {
    setcol2(!col2);
    setcol1(false);
    setcol3(false);
    setcol4(false);
    setcol5(false);
    setcol6(false);
  };

  const t_col3 = () => {
    setcol3(!col3);
    setcol1(false);
    setcol2(false);
    setcol4(false);
    setcol5(false);
    setcol6(false);
  };

  const t_col4 = () => {
    setcol4(!col4);
    setcol1(false);
    setcol2(false);
    setcol3(false);
    setcol5(false);
    setcol6(false);
  };

  const t_col5 = () => {
    setcol5(!col5);
    setcol1(false);
    setcol2(false);
    setcol3(false);
    setcol4(false);
    setcol6(false);
  };

  const t_col6 = () => {
    setcol6(!col6);
    setcol1(false);
    setcol2(false);
    setcol3(false);
    setcol4(false);
    setcol5(false);
  };

  const t_col7 = () => {
    setcol9(!col9);
    setcol10(false);
    setcol11(false);
    setcol12(false);
  };

  const t_col8 = () => {
    setcol10(!col10);
    setcol11(false);
    setcol12(false);
    setcol9(false);
  };

  const t_col9 = () => {
    setcol11(!col11);
    setcol9(false);
    setcol10(false);
    setcol12(false);
  };

  const t_col10 = () => {
    setcol12(!col12);
    setcol9(false);
    setcol10(false);
    setcol11(false);
  };

  return (
    <React.Fragment>
      <section className="section">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="text-center mb-5">
                <h3 className="mb-3 fw-semibold">
                  {t("Frequently Asked Questions")}
                </h3>
                <p className="text-muted mb-4 ff-secondary">
                  {t(
                    "If you can not find answer to your question in our FAQ, you can always contact us or email us. We will answer you shortly!"
                  )}
                </p>

                <div className="hstack gap-2 justify-content-center">
                  <button
                    type="button"
                    style={{ backgroundColor: "#102f50", color: "white" }}
                    className="btn btn-label rounded-pill me-1"
                  >
                    <i className="ri-mail-line label-icon align-middle rounded-pill fs-16 me-2"></i>{" "}
                    <a className="text-white" href="mailto:info@zentramsg.com">
                      {t("Email Us")}
                    </a>
                  </button>
                </div>
              </div>
            </Col>
          </Row>

          <Row className="g-lg-5 g-4">
            <Col lg={6}>
              <div className="d-flex align-items-center mb-2">
                <div className="flex-shrink-0 me-1">
                  <i className="ri-question-line fs-24 align-middle text-success me-1"></i>
                </div>
                <div className="flex-grow-1">
                  <h5 className="mb-0 fw-semibold">{t("General Questions")}</h5>
                </div>
              </div>
              <div
                className="accordion custom-accordionwithicon custom-accordion-border accordion-border-box"
                id="genques-accordion"
              >
                <div className="accordion-item">
                  <h2 className="accordion-header" id="genques-headingOne">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col1,
                      })}
                      type="button"
                      onClick={t_col1}
                      style={{ cursor: "pointer" }}
                    >
                      {t("What is ZentraMSG?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col1} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "ZentraMSG is a WhatsApp API provider and gateway for sending and receiving business messages. It helps you integrate WhatsApp into your CRM, ERP, or bot systems with ease and flexibility."
                      )}
                    </div>
                  </Collapse>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="genques-headingTwo">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col2,
                      })}
                      type="button"
                      onClick={t_col2}
                      style={{ cursor: "pointer" }}
                    >
                      {t("Does ZentraMSG support auto-replies?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col2} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "Yes! It comes with a smart AI-powered bot that automatically replies based on the customer's message intent — no manual input needed."
                      )}
                    </div>
                  </Collapse>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="genques-headingThree">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col3,
                      })}
                      type="button"
                      onClick={t_col3}
                      style={{ cursor: "pointer" }}
                    >
                      {t("Can I connect ZentraMSG to my own system?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col3} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "Absolutely. You can integrate via HTTP API with any CRM, website, or custom app — or use tools like Zapier and n8n for automation."
                      )}
                    </div>
                  </Collapse>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="genques-headingFour">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col4,
                      })}
                      type="button"
                      onClick={t_col4}
                      style={{ cursor: "pointer" }}
                    >
                      {t("What is the maximum number of messages I can send?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col4} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "ZentraMSG doesn't impose a fixed message limit. We recommend responsible messaging to engaged users to avoid WhatsApp restrictions. Use cases like OTP, reminders, or alerts are fully supported."
                      )}
                    </div>
                  </Collapse>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="genques-headingFive">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col5,
                      })}
                      type="button"
                      onClick={t_col5}
                      style={{ cursor: "pointer" }}
                    >
                      {t("Can I send bulk messages?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col5} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "Yes, but they must target users who interacted with you before. Avoid spamming or mass unsolicited messaging to prevent account bans."
                      )}
                    </div>
                  </Collapse>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="genques-headingSix">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col6,
                      })}
                      type="button"
                      onClick={t_col6}
                      style={{ cursor: "pointer" }}
                    >
                      {t("Is the service stable and secure?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col6} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "Definitely — ZentraMSG runs on a 99.9% uptime infrastructure with smart session management. We offer 24/7 support and continuous performance updates."
                      )}
                    </div>
                  </Collapse>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="d-flex align-items-center mb-2">
                <div className="flex-shrink-0 me-1">
                  <i className="ri-shield-keyhole-line fs-24 align-middle text-success me-1"></i>
                </div>
                <div className="flex-grow-1">
                  <h5 className="mb-0 fw-semibold">
                    {t("Privacy &amp; Security")}
                  </h5>
                </div>
              </div>

              <div
                className="accordion custom-accordionwithicon custom-accordion-border accordion-border-box"
                id="privacy-accordion"
              >
                <div className="accordion-item">
                  <h2 className="accordion-header" id="privacy-headingOne">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col9,
                      })}
                      type="button"
                      onClick={t_col7}
                      style={{ cursor: "pointer" }}
                    >
                      {t("Are my messages secure with ZentraMSG?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col9} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "Yes, all messages are encrypted and transmitted securely between your system and WhatsApp."
                      )}
                    </div>
                  </Collapse>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="privacy-headingTwo">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col10,
                      })}
                      type="button"
                      onClick={t_col8}
                      style={{ cursor: "pointer" }}
                    >
                      {t("Does ZentraMSG store customer data?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col10} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "No, we do not store sensitive customer data unless explicitly required and approved by you."
                      )}
                    </div>
                  </Collapse>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="privacy-headingThree">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col11,
                      })}
                      type="button"
                      onClick={t_col9}
                      style={{ cursor: "pointer" }}
                    >
                      {t("How are WhatsApp sessions protected?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col11} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "Our smart session system ensures automatic reconnection and stability even after internet drops."
                      )}
                    </div>
                  </Collapse>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="privacy-headingFour">
                    <button
                      className={classnames("accordion-button", "fw-medium", {
                        collapsed: !col12,
                      })}
                      type="button"
                      onClick={t_col10}
                      style={{ cursor: "pointer" }}
                    >
                      {t("Is ZentraMSG compliant with WhatsApp's policy?")}
                    </button>
                  </h2>
                  <Collapse isOpen={col12} className="accordion-collapse">
                    <div className="accordion-body ff-secondary">
                      {t(
                        "Absolutely — we follow WhatsApp Business usage guidelines to ensure responsible communication."
                      )}
                    </div>
                  </Collapse>
                </div>
              </div>

              {/* <!--end accordion--> */}
            </Col>
          </Row>
        </Container>
      </section>
    </React.Fragment>
  );
};

export default Faqs;

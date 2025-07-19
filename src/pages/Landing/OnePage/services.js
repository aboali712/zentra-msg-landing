import React from "react";
import { Link } from "react-router-dom";
import { Col, Container, Row } from "reactstrap";
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();
  return (
    <React.Fragment>
      <section className="section" id="services">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="text-center mb-5">
                <h1 className="mb-3 ff-secondary fw-semibold lh-base">
                  {t(
                    "Everything You Need to Power Your WhatsApp — Smart & Simple"
                  )}
                </h1>
                <p className="text-muted">
                  {t(
                    "ZentraMSG combines a professional API, AI-powered smart bot, and advanced messaging tools to help you manage conversations with ease."
                  )}
                </p>
              </div>
            </Col>
          </Row>

          <Row className="g-3">
            <Col lg={4}>
              <div className="d-flex p-3">
                <div className="flex-shrink-0 me-3">
                  <div className="avatar-sm icon-effect">
                    <div className="avatar-title bg-transparent text-success rounded-circle">
                      <i className="ri-whatsapp-line fs-36"></i>
                    </div>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h5 className="fs-18">{t("Full WhatsApp API")}</h5>
                  <p className="text-muted my-3 ff-secondary">
                    {t(
                      "Send and receive WhatsApp messages via simple, powerful HTTP API."
                    )}
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="d-flex p-3">
                <div className="flex-shrink-0 me-3">
                  <div className="avatar-sm icon-effect">
                    <div className="avatar-title bg-transparent text-success rounded-circle">
                      <i className="ri-robot-line fs-36"></i>
                    </div>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h5 className="fs-18">{t("Smart AI Bot")}</h5>
                  <p className="text-muted my-3 ff-secondary">
                    {t(
                      "AI-powered bot replies automatically with the best response to customer messages."
                    )}
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="d-flex p-3">
                <div className="flex-shrink-0 me-3">
                  <div className="avatar-sm icon-effect">
                    <div className="avatar-title bg-transparent text-success rounded-circle">
                      <i className="ri-line-chart-line fs-36"></i>
                    </div>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h5 className="fs-18">{t("Real-time Message Logs")}</h5>
                  <p className="text-muted my-3 ff-secondary">
                    {t(
                      "Monitor sent, failed, or seen statuses with live tracking reports."
                    )}
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="d-flex p-3">
                <div className="flex-shrink-0 me-3">
                  <div className="avatar-sm icon-effect">
                    <div className="avatar-title bg-transparent text-success rounded-circle">
                      <i className="ri-timer-line fs-36"></i>
                    </div>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h5 className="fs-18">{t("Message Scheduling")}</h5>
                  <p className="text-muted my-3 ff-secondary">
                    {t(
                      "Schedule messages to be sent automatically by time, date, or event."
                    )}
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="d-flex p-3">
                <div className="flex-shrink-0 me-3">
                  <div className="avatar-sm icon-effect">
                    <div className="avatar-title bg-transparent text-success rounded-circle">
                      <i className="ri-reply-line fs-36"></i>
                    </div>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h5 className="fs-18">{t("Auto-reply Scenario")}</h5>
                  <p className="text-muted my-3 ff-secondary">
                    {t(
                      "Create smart reply flows based on keywords or conditions."
                    )}
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="d-flex p-3">
                <div className="flex-shrink-0 me-3">
                  <div className="avatar-sm icon-effect">
                    <div className="avatar-title bg-transparent text-success rounded-circle">
                      <i className="ri-message-line fs-36"></i>
                    </div>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h5 className="fs-18">{t("Incoming Message Parser")}</h5>
                  <p className="text-muted my-3 ff-secondary">
                    {t(
                      "Instantly receive and analyze messages via Webhook or internal logic."
                    )}
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="d-flex p-3">
                <div className="flex-shrink-0 me-3">
                  <div className="avatar-sm icon-effect">
                    <div className="avatar-title bg-transparent text-success rounded-circle">
                      <i className="ri-shield-check-line fs-36"></i>
                    </div>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h5 className="fs-18">{t("High-level Security")}</h5>
                  <p className="text-muted my-3 ff-secondary">
                    {t(
                      "Encrypted communication and robust session management."
                    )}
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="d-flex p-3">
                <div className="flex-shrink-0 me-3">
                  <div className="avatar-sm icon-effect">
                    <div className="avatar-title bg-transparent text-success rounded-circle">
                      <i className="ri-plug-line fs-36"></i>
                    </div>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h5 className="fs-18">{t("Easy Integration")}</h5>
                  <p className="text-muted my-3 ff-secondary">
                    {t(
                      "Integrates easily with ERP, CRM, or any custom platform."
                    )}
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </React.Fragment>
  );
};

export default Services;

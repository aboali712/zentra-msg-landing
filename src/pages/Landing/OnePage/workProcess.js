import React from "react";
import { Col, Container, Row } from "reactstrap";

// Import Images
import processArrow from "../../../assets/images/landing/process-arrow-img.png";
import { useTranslation } from "react-i18next";

const WorkProcess = () => {
  const { t } = useTranslation();

  return (
    <React.Fragment>
      <section style={{ paddingTop: "40px" }} className="section">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="text-center mb-5">
                <h3 className="mb-3 fw-semibold">{t("How to use")}</h3>
                <p className="text-muted mb-4 ff-secondary">
                  {t(
                    "Fixed price with no hidden fees, unlimited messages, no cost per message. Start sending in less than 5 minutes."
                  )}
                </p>
              </div>
            </Col>
          </Row>

          <Row className="text-center">
            <Col lg={4}>
              <div className="process-card mt-4">
                <div className="process-arrow-img d-none d-lg-block">
                  <img src={processArrow} alt="" className="img-fluid" />
                </div>
                <div className="avatar-sm icon-effect mx-auto mb-4">
                  <div className="avatar-title bg-transparent text-success rounded-circle h1">
                    <i className="ri-quill-pen-line"></i>
                  </div>
                </div>

                <h5>{t("Create an account")}</h5>
                <p className="text-muted ff-secondary">
                  {t(
                    "Register and create your device to get instance id, token"
                  )}
                </p>
              </div>
            </Col>

            <Col lg={4}>
              <div className="process-card mt-4">
                <div className="process-arrow-img d-none d-lg-block">
                  <img src={processArrow} alt="" className="img-fluid" />
                </div>
                <div className="avatar-sm icon-effect mx-auto mb-4">
                  <div className="avatar-title bg-transparent text-success rounded-circle h1">
                    <i className="ri-user-follow-line"></i>
                  </div>
                </div>

                <h5>{t("Scan the QR code")}</h5>
                <p className="text-muted ff-secondary">
                  {t(
                    "Scan the QR code to authenticate your device to send messages via your WhatsApp number"
                  )}
                </p>
              </div>
            </Col>

            <Col lg={4}>
              <div className="process-card mt-4">
                <div className="avatar-sm icon-effect mx-auto mb-4">
                  <div className="avatar-title bg-transparent text-success rounded-circle h1">
                    <i className="ri-book-mark-line"></i>
                  </div>
                </div>

                <h5>{t("Start sending messages")}</h5>
                <p className="text-muted ff-secondary">
                  {t(
                    "Start sending messages via API in your favorite programming languages."
                  )}
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </React.Fragment>
  );
};

export default WorkProcess;

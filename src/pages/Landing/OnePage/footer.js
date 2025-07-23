import React from "react";
import { Link } from "react-router-dom";
import { Col, Container, Row } from "reactstrap";
import logolight from "../../../assets/images/zentra_logo_high_quality-dark.png";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <React.Fragment>
      <footer
        style={{ backgroundColor: "#102f50" }}
        className="custom-footer py-5 position-relative"
      >
        <Container>
          <Row>
            <Col lg={4} className="mt-4">
              <div>
                <div>
                  <Link className="navbar-brand" to="/index">
                    <img
                      src={logolight}
                      className="card-logo card-logo-dark"
                      alt="logo dark"
                      height="60"
                    />
                    <img
                      src={logolight}
                      className="card-logo card-logo-light"
                      alt="logo light"
                      height="60"
                    />
                  </Link>
                </div>
                <div className="mt-4 fs-13">
                  <p>
                    {t(
                      "offers a full-featured WhatsApp API — send and receive messages seamlessly from any system."
                    )}
                  </p>
                  <p className="ff-secondary">
                    {t(
                      "Activate your platform in minutes and start sending and receiving WhatsApp messages seamlessly via HTTP API."
                    )}
                  </p>
                </div>
              </div>
            </Col>

            <Col lg={7} className="ms-lg-auto">
              <Row>
                <Col sm={4} className="mt-4">
                  <h5 className="text-white mb-0">{t("navigation")}</h5>
                  <div className="text-muted mt-3">
                    <ul className="list-unstyled ff-secondary footer-list">
                      <li>
                        <a href="#hero">{t("home")}</a>
                      </li>
                      <li>
                        <a href="#services">{t("services")}</a>
                      </li>
                      <li>
                        <a href="#plans">{t("plans")}</a>
                      </li>
                    </ul>
                  </div>
                </Col>
                <Col sm={4} className="mt-4">
                  <h5 className="text-white mb-0">{t("help pages")}</h5>
                  <div className="text-muted mt-3">
                    <ul className="list-unstyled ff-secondary footer-list">
                      <li>
                        <Link
                          target="_blank"
                          className="fs-14"
                          href="https://blog.zentramsg.com"
                        >
                          {t("blog")}
                        </Link>
                      </li>
                      <li>
                        <Link
                          target="_blank"
                          className="fs-14"
                          href="https://doc.zentramsg.com"
                        >
                          {t("explanations")}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </Col>
                <Col sm={4} className="mt-4">
                  <h5 className="text-white mb-0">{t("support")}</h5>
                  <div className="text-muted mt-3">
                    <ul className="list-unstyled ff-secondary footer-list">
                      <li>
                        <a href="#contact">{t("contact")}</a>
                      </li>
                      <li>
                        <Link to="/privacy-policy">{t("privacy policy")}</Link>
                      </li>
                      <li>
                        <Link to="/terms-conditions">
                          {t("terms of service")}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>

          <Row className="text-center text-sm-start align-items-center mt-5">
            <Col sm={6}>
              <div>
                <p className="copy-rights mb-0">
                  {new Date().getFullYear()} © Zentra Msg
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>
    </React.Fragment>
  );
};

export default Footer;

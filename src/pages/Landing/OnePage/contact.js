import React from "react";
import { Col, Container, Row } from "reactstrap";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <React.Fragment>
      <section className="section bg-light py-5" id="contact">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="text-center">
                <h2 className="display-5 fw-bold text-dark mb-4">
                  {t("Do you have a question? Stay in touch.")}
                </h2>
                <p
                  className="lead text-muted mb-4 mx-auto"
                  style={{ maxWidth: "600px" }}
                >
                  {t("We always listen to our customers' opinions.")}
                  <br />
                  {t(
                    "This is why Zenter Message is distinguished by its professional interfaces and features, while at the same time being easy to use. If you have any needs, do not hesitate to contact us."
                  )}
                </p>
              </div>
            </Col>
          </Row>

          <Row className="justify-content-center">
            <Col lg={6} md={8}>
              <div className="text-center">
                <a
                  href="https://wa.me/201030025254"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    backgroundColor: "#199f74",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "fit-content",
                    margin: "0 auto",
                  }}
                >
                  {t("Contact Us")}{" "}
                  <i className="ri-whatsapp-line align-middle ms-1"></i>
                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </React.Fragment>
  );
};

export default Contact;

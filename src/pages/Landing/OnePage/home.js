import React from "react";
import { Col, Container, Row } from "reactstrap";
import { Link } from "react-router-dom";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import { useTranslation } from "react-i18next";
import useLangDirection from "../../../hooks/useLangDirection";

const Home = () => {
  const { t, i18n } = useTranslation();
  const { direction } = useLangDirection();

  return (
    <React.Fragment>
      <section className="section pb-8 hero-section" id="hero">
        <div className="bg-overlay bg-overlay-pattern"></div>
        <Container>
          <Row className="justify-content-center">
            <Col lg={8} sm={10}>
              <div className="text-center mt-lg-5 pt-5">
                <h1 className="display-6 fw-semibold mb-3 lh-base">
                  <span className="text-success">ZentraMSG</span>{" "}
                  {t(
                    "offers a full-featured WhatsApp API — send and receive messages seamlessly from any system."
                  )}
                </h1>
                <p className="lead text-muted lh-base">
                  {t(
                    "Activate your platform in minutes and start sending and receiving WhatsApp messages seamlessly via HTTP API."
                  )}
                </p>

                <div className="d-flex gap-2 justify-content-center mt-4">
                  <Link
                    target="_blank"
                    to="https://zentra-msg-one.vercel.app/"
                    className="btn"
                    style={{ backgroundColor: "#102f50", color: "white" }}
                  >
                    {t("Get Started")}{" "}
                    {direction === "rtl" ? (
                      <i className="ri-arrow-left-line align-middle ms-1"></i>
                    ) : (
                      <i className="ri-arrow-right-line align-middle ms-1"></i>
                    )}
                  </Link>
                  <a
                    href="#plans"
                    className="btn"
                    style={{ backgroundColor: "#199f74", color: "white" }}
                  >
                    {t("View Plans")}{" "}
                    <i className="ri-eye-line align-middle ms-1"></i>
                  </a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </React.Fragment>
  );
};

export default Home;

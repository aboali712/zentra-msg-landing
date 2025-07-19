import React, { useState } from "react";
import { Card, CardBody, Col, Container, Row, Spinner } from "reactstrap";
import { usePlans } from "../../../hooks/usePlans";
import { useTranslation } from "react-i18next";
import useLangDirection from "../../../hooks/useLangDirection";

const Plans = () => {
  const { t } = useTranslation();
  const { direction } = useLangDirection();
  const [isMonthly, setIsMonthly] = useState(true);
  const durationType = isMonthly ? "month" : "year";
  const { data: plansData, isLoading } = usePlans(durationType);

  const handleGetStarted = () => {
    window.location.href = "https://zentra-msg-one.vercel.app/pages-pricing";
  };

  if (isLoading) {
    return (
      <div className="text-center">
        <Spinner />
      </div>
    );
  }

  const plans = plansData?.data || [];

  return (
    <React.Fragment>
      <section className="section bg-light" id="plans">
        <div className="bg-overlay bg-overlay-pattern"></div>
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="text-center mb-5">
                <h3 className="mb-3 fw-semibold">
                  {t("Choose the plan that's right for you")}
                </h3>
                <p className="text-muted mb-4">{t("describtionforprice")}</p>

                <div className="d-flex justify-content-center align-items-center">
                  <div>
                    <h5 className="fs-14 mb-0">{t("Month")}</h5>
                  </div>
                  <div
                    className={`form-check form-switch fs-20 ms-3 ${
                      direction === "rtl" ? "p-0" : ""
                    }`}
                    onClick={() => setIsMonthly(!isMonthly)}
                  >
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="plan-switch"
                      checked={!isMonthly}
                      onChange={() => {}}
                    />
                    <label
                      className="form-check-label"
                      htmlFor="plan-switch"
                    ></label>
                  </div>
                  <div>
                    <h5 className="fs-14 mb-0">{t("Annual")}</h5>
                  </div>
                </div>
              </div>
            </Col>
          </Row>

          <Row className="gy-4">
            {plans.map((plan) => (
              <Col lg={4} key={plan.id}>
                <Card
                  className={`plan-box mb-0 ${
                    plan.is_popular ? "ribbon-box right" : ""
                  }`}
                >
                  {plan.is_popular && (
                    <div className="ribbon-two ribbon-two-danger fs-10">
                      <span>{t("Popular")}</span>
                    </div>
                  )}
                  <CardBody className="p-4 m-2">
                    <div className="d-flex align-items-center">
                      <div className="flex-grow-1">
                        <h5 className="mb-1 fw-semibold">{plan.name}</h5>
                        <p className="text-muted mb-0">
                          {plan.duration_type === "month"
                            ? t("Monthly Plan")
                            : t("Annual Plan")}
                        </p>
                      </div>
                      {/* <div className="avatar-sm">
                        <div className="avatar-title bg-light rounded-circle text-primary">
                          <i
                            className={`ri-${
                              plan.duration_type === "month"
                                ? "book-mark"
                                : "stack"
                            }-fill fs-20`}
                          ></i>
                        </div>
                      </div> */}
                      <div className="flex-shrink-0 me-3">
                        <div className="avatar-sm icon-effect">
                          <div className="avatar-title bg-transparent text-success rounded-circle">
                            <i
                              className={`ri-${
                                plan.duration_type === "month"
                                  ? "book-mark"
                                  : "stack"
                              }-fill fs-36`}
                            ></i>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="py-4 text-center">
                      <h1 className="month">
                        <sup>
                          <small>$</small>
                        </sup>
                        <span className="ff-secondary fw-bold">
                          {plan.price}
                        </span>{" "}
                        <span className="fs-13 text-muted">
                          /
                          {plan.duration_type === "month"
                            ? t("Month")
                            : t("Year")}
                        </span>
                      </h1>
                    </div>

                    <div>
                      <ul className="list-unstyled text-muted vstack gap-3 ff-secondary">
                        {plan.features.map((feature) => (
                          <li key={feature.key}>
                            <div className="d-flex">
                              <div
                                className={`flex-shrink-0 text-${
                                  feature.value ? "success" : "danger"
                                } me-1`}
                              >
                                <i
                                  className={`ri-${
                                    feature.value ? "checkbox" : "close"
                                  }-circle-fill fs-15 align-middle`}
                                ></i>
                              </div>
                              <div className="flex-grow-1">{feature.label}</div>
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4">
                        <button
                          onClick={handleGetStarted}
                          className="btn btn-soft-success w-100"
                        >
                          {t("Get Started")}
                        </button>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </React.Fragment>
  );
};

export default Plans;

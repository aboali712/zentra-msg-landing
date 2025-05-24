import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import BreadCrumb from "../../../Components/Common/BreadCrumb";
import { useTranslation } from "react-i18next";

const PaymentResult = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const subscriptionId = searchParams.get("subscriptionId");
  const isSuccess = window.location.pathname.includes("payment-success");

  document.title = isSuccess
    ? t("Payment Successful | Zentra Msg")
    : t("Payment Failed | Zentra Msg");

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb
            title={isSuccess ? "Payment Successful" : "Payment Failed"}
            pageTitle="Payment"
          />

          <Row className="justify-content-center">
            <Col md={8} lg={6} xl={5}>
              <Card className="mt-4">
                <CardBody className="p-4 text-center">
                  <div className="avatar-lg mx-auto mt-2">
                    <div
                      className={`avatar-title bg-light text-${
                        isSuccess ? "success" : "danger"
                      } display-3 rounded-circle`}
                    >
                      <i
                        className={`ri-${
                          isSuccess
                            ? "checkbox-circle-fill"
                            : "close-circle-fill"
                        }`}
                      ></i>
                    </div>
                  </div>
                  <div className="mt-4 pt-2">
                    <h4>
                      {isSuccess
                        ? t("Payment Successful!")
                        : t("Payment Failed!")}
                    </h4>
                    <p className="text-muted mx-4">
                      {isSuccess
                        ? t(
                            "Your subscription payment was processed successfully. You can now enjoy all the features of your plan."
                          )
                        : t(
                            "We couldn't process your payment. Please try again or contact support if the problem persists."
                          )}
                    </p>
                    {subscriptionId && (
                      <p className="text-muted">
                        {t("Subscription ID")}:{" "}
                        <span className="fw-medium">{subscriptionId}</span>
                      </p>
                    )}
                    <div className="mt-4 hstack gap-2 justify-content-center">
                      <Link to="/dashboard" className="btn btn-primary">
                        {t("Go to Dashboard")}
                      </Link>
                      {!isSuccess && (
                        <Link
                          to="/pages-pricing"
                          className="btn btn-soft-danger"
                        >
                          {t("Try Again")}
                        </Link>
                      )}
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

export default PaymentResult;

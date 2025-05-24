import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardBody,
  Col,
  Container,
  Nav,
  NavItem,
  NavLink,
  Row,
  Spinner,
  Button,
  Alert,
} from "reactstrap";
import BreadCrumb from "../../../Components/Common/BreadCrumb";
import classnames from "classnames";
import { usePlans } from "../../../hooks/usePlans";
import { useTranslation } from "react-i18next";
import { useSubscription } from "../../../hooks/useSubscription";
import { usePlanSubscription } from "../../../hooks/usePlanSubscription";
import { usePlanRenewal } from "../../../hooks/usePlanRenewal";

const Pricing = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("1");
  const [loadingPlanId, setLoadingPlanId] = useState(null);

  const toggleTab = (tab) => {
    if (activeTab !== tab) {
      setActiveTab(tab);
    }
  };

  const {
    data: subscription,
    isLoading: subscriptionLoading,
    error: subscriptionError,
  } = useSubscription();

  // Fetch plans based on active tab
  const durationType = activeTab === "1" ? "month" : "year";
  const { data: plansData, isLoading: plansLoading } = usePlans(durationType);

  console.log("plansData", plansData);

  // Use both mutations
  const {
    mutate: subscribeToPlan,
    isLoading: isSubscribing,
    error: subscribeError,
  } = usePlanSubscription();

  const {
    mutate: renewPlan,
    isLoading: isRenewing,
    error: renewError,
  } = usePlanRenewal();

  document.title = t("Plans | Zentra Msg");

  if (subscriptionLoading || plansLoading) {
    return (
      <div className="page-content">
        <Container fluid>
          <div className="text-center">
            <Spinner />
          </div>
        </Container>
      </div>
    );
  }

  const plans = plansData?.data || [];

  // Function to handle plan button click
  const handlePlanClick = async (planId) => {
    // Set loading state for this specific plan
    setLoadingPlanId(planId);

    subscribeToPlan(planId, {
      onSuccess: (response) => {
        if (response.success && response.data.paymentLink) {
          window.location.href = response.data.paymentLink;
        } else {
          // Reset loading state if there's no redirect
          setLoadingPlanId(null);
        }
      },
      onError: () => {
        // Reset loading state on error
        setLoadingPlanId(null);
      },
    });
  };

  // Function to handle renewal
  const handleRenewal = async () => {
    setLoadingPlanId("renewal");

    renewPlan(undefined, {
      onSuccess: (response) => {
        if (response.success && response.data.paymentLink) {
          window.location.href = response.data.paymentLink;
        } else {
          setLoadingPlanId(null);
        }
      },
      onError: () => {
        setLoadingPlanId(null);
      },
    });
  };

  // Check user's subscription status
  const hasActivePlan =
    subscription?.data?.hasPlan && subscription?.data?.isActive;
  const currentPlanId = hasActivePlan ? subscription?.data?.plan?.id : null;
  const isExpired =
    subscription?.data?.hasPlan && !subscription?.data?.isActive;

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Plans" pageTitle="Pages" />

          {(subscribeError || renewError) && (
            <Alert color="danger" className="mb-4">
              {(subscribeError || renewError)?.msg ||
                t("An error occurred. Please try again.")}
            </Alert>
          )}

          <Row className="justify-content-center mt-4">
            <Col lg={5}>
              <div className="text-center mb-4">
                <h4 className="fw-semibold fs-22">{t("Plans & Pricing")}</h4>
                <p className="text-muted mb-4 fs-15">
                  {t(
                    "Simple pricing. No hidden fees. Advanced features for you business."
                  )}
                </p>

                <div className="d-inline-flex">
                  <Nav
                    className="nav-pills arrow-navtabs plan-nav rounded mb-3 p-1"
                    id="pills-tab"
                    role="tablist"
                  >
                    <NavItem>
                      <NavLink
                        href="#"
                        className={classnames(
                          { active: activeTab === "1" },
                          "fw-semibold"
                        )}
                        onClick={() => {
                          toggleTab("1");
                        }}
                      >
                        {t("Monthly")}
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink
                        href="#"
                        className={classnames(
                          { active: activeTab === "2" },
                          "fw-semibold"
                        )}
                        onClick={() => {
                          toggleTab("2");
                        }}
                      >
                        {t("Annually")}
                      </NavLink>
                    </NavItem>
                  </Nav>
                </div>
              </div>
            </Col>
          </Row>

          <Row className="justify-content-center">
            {plans.map((plan) => {
              const isCurrentPlan = currentPlanId === plan.id;
              const isPlanLoading = loadingPlanId === plan.id;
              const isRenewalLoading =
                isExpired &&
                subscription?.data?.plan?.id === plan.id &&
                loadingPlanId === "renewal";

              return (
                <Col xxl={4} lg={6} key={plan.id}>
                  <Card
                    className={`pricing-box ribbon-box right ${
                      plan.is_popular ? "border-primary" : ""
                    }`}
                  >
                    {plan.is_popular && (
                      <div className="ribbon-two ribbon-two-danger">
                        <span>{t("Popular")}</span>
                      </div>
                    )}
                    <CardBody className="bg-light m-2 p-4">
                      <div className="d-flex align-items-center mb-3">
                        <div className="flex-grow-1">
                          <h5 className="mb-0 fw-semibold">{plan.name}</h5>
                        </div>
                        <div className="ms-auto">
                          <h2 className="mb-0">
                            ${plan.price}{" "}
                            <small className="fs-13 text-muted">
                              /
                              {plan.duration_type === "month"
                                ? t("Month")
                                : t("Year")}
                            </small>
                          </h2>
                        </div>
                      </div>

                      <p className="text-muted">
                        {t("Perfect for growing businesses")}
                      </p>

                      <ul className="list-unstyled vstack gap-3">
                        {plan.features.map((feature) => (
                          <li key={feature.key}>
                            <div className="d-flex align-items-center">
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

                      <div className="mt-3 pt-2">
                        {isCurrentPlan ? (
                          <Button className={`btn btn-primary w-100`} disabled>
                            {t("Your Current Plan")}
                          </Button>
                        ) : isExpired &&
                          subscription?.data?.plan?.id === plan.id ? (
                          <Button
                            className={`btn btn-primary w-100`}
                            onClick={handleRenewal}
                            disabled={isRenewalLoading}
                          >
                            {isRenewalLoading ? (
                              <>
                                <Spinner size="sm" className="me-2" />
                                {t("Processing...")}
                              </>
                            ) : (
                              t("Renew Plan")
                            )}
                          </Button>
                        ) : (
                          <Button
                            className={`btn btn-primary w-100`}
                            onClick={() => handlePlanClick(plan.id)}
                            disabled={isPlanLoading}
                          >
                            {isPlanLoading ? (
                              <>
                                <Spinner size="sm" className="me-2" />
                                {t("Processing...")}
                              </>
                            ) : hasActivePlan ? (
                              t("Change Plan")
                            ) : (
                              t("Subscribe")
                            )}
                          </Button>
                        )}
                      </div>
                    </CardBody>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Pricing;

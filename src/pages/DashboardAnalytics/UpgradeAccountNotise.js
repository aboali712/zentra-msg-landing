import React from "react";
import { Alert, Card, CardBody, Col, Row, Spinner } from "reactstrap";
import FeatherIcon from "feather-icons-react";
import illustrator from "../../assets/images/user-illustarator-2.png";
import { Link } from "react-router-dom";
import { useSubscription } from "../../hooks/useSubscription";
import { useTranslation } from "react-i18next";

const UpgradeAccountNotice = () => {
  const { t } = useTranslation();
  const { data: subscription, isLoading, error } = useSubscription();

  console.log("subscription", subscription);

  if (isLoading) {
    return (
      <div className="text-center">
        <Spinner size="sm" />
      </div>
    );
  }

  if (error) {
    return null;
  }

  // Determine subscription status
  const hasSubscriptionData = subscription?.data;
  const hasPlan =
    hasSubscriptionData?.hasPlan || hasSubscriptionData?.is_has_plan;
  const isActive =
    hasSubscriptionData?.isActive || hasSubscriptionData?.subscription_status;
  const planName = hasSubscriptionData?.plan?.name;
  const expireInfo = hasSubscriptionData?.expire_info;

  // Determine which case we're in
  const isSubscribed = hasPlan && isActive;
  const isExpired = hasPlan && !isActive;
  const noSubscription = !hasPlan;

  // Content based on subscription status
  const getAlertMessage = () => {
    if (isSubscribed) {
      return t("activePlanAlert", {
        planName: planName,
        expireInfo: expireInfo,
      });
    } else if (isExpired) {
      return t("expiredPlanAlert");
    } else {
      return t("noSubscriptionAlert");
    }
  };

  const getMainMessage = () => {
    if (isSubscribed) {
      return t("upgradePlanMessage");
    } else if (isExpired) {
      return t("renewPlanMessage");
    } else {
      return t("subscribePlanMessage");
    }
  };

  const getButtonText = () => {
    if (isSubscribed) {
      return t("upgradeButton");
    } else if (isExpired) {
      return t("renewButton");
    } else {
      return t("subscribeButton");
    }
  };

  const getLinkText = () => {
    return isExpired ? t("planRenewalLink") : t("plansLink");
  };

  return (
    <React.Fragment>
      <Row>
        <Col xs={12}>
          <Card>
            <CardBody className="p-0">
              <Alert
                className="alert alert-warning border-0 rounded-0 m-0 d-flex align-items-center"
                role="alert"
              >
                <FeatherIcon
                  icon="alert-triangle"
                  className="text-warning me-2 icon-sm"
                />
                <div className="flex-grow-1 text-truncate">
                  {getAlertMessage()}
                </div>
                <div className="flex-shrink-0">
                  <Link
                    to="/pages-pricing"
                    className="text-reset text-decoration-underline"
                  >
                    <b>{getLinkText()}</b>
                  </Link>
                </div>
              </Alert>

              <Row className="align-items-end">
                <Col sm={8}>
                  <div className="p-3">
                    <p className="fs-15 lh-base">{getMainMessage()}</p>
                    <div className="mt-3">
                      <Link to="/pages-pricing" className="btn btn-success">
                        {getButtonText()}
                      </Link>
                    </div>
                  </div>
                </Col>
                <Col sm={4}>
                  <div className="px-3">
                    <img src={illustrator} className="img-fluid" alt="" />
                  </div>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default UpgradeAccountNotice;

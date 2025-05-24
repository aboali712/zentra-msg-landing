import { useTranslation } from "react-i18next";
import React from "react";
import { Col, Container, Row } from "reactstrap";
import Section from "./Section";
import UpgradeAccountNotise from "../DashboardAnalytics/UpgradeAccountNotise";
import Widget from "./Widgets";
import RecentOrders from "./RecentOrders";
import StoreVisits from "./StoreVisits";

const Dashboard = () => {
  const { t } = useTranslation();

  document.title = t("Dashboard | Zentra Msg");

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <Row>
            <Col>
              <div className="h-100">
                <Section />
                <Row>
                  <Col xl={4}>
                    <UpgradeAccountNotise />
                  </Col>
                  <Widget />
                </Row>
                <Row>
                  <StoreVisits />
                  <RecentOrders />
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Dashboard;

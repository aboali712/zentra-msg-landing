import React from "react";
import { Container } from "reactstrap";
import BreadCrumb from "../../Components/Common/BreadCrumb";

const ScheduledMessages = () => {
  document.title = "Scheduled Messages | Zentra";

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Scheduled Messages" pageTitle="Communication" />
          {/* Add your messages content here */}
        </Container>
      </div>
    </React.Fragment>
  );
};

export default ScheduledMessages;

import React from "react";
import { Container } from "reactstrap";
import BreadCrumb from "../../Components/Common/BreadCrumb";

const MessagesLog = () => {
  document.title = "Messages Log | Zentra";

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Messages Log" pageTitle="Communication" />
          {/* Add your messages content here */}
        </Container>
      </div>
    </React.Fragment>
  );
};

export default MessagesLog;

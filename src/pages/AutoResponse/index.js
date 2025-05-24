import React from "react";
import { Container } from "reactstrap";
import BreadCrumb from "../../Components/Common/BreadCrumb";

const AutoResponse = () => {
  document.title = "Auto Response | Zentra";

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Auto Response" pageTitle="Communication" />
          {/* Add your auto response content here */}
        </Container>
      </div>
    </React.Fragment>
  );
};

export default AutoResponse;

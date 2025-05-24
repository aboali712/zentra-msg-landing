import React from "react";
import { Container } from "reactstrap";
import BreadCrumb from "../../Components/Common/BreadCrumb";

const APIs = () => {
  document.title = "APIs | Zentra";

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="APIs" pageTitle="System" />
          {/* Add your APIs content here */}
        </Container>
      </div>
    </React.Fragment>
  );
};

export default APIs;

import React from "react";
import { Container } from "reactstrap";
import BreadCrumb from "../../Components/Common/BreadCrumb";

const Queue = () => {
  document.title = "Queue | Zentra";

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Queue" pageTitle="System" />
          {/* Add your queue content here */}
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Queue;

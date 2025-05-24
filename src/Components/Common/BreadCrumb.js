import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Col, Row } from "reactstrap";
import useLangDirection from "../../hooks/useLangDirection";

const BreadCrumb = ({ title, pageTitle }) => {
  const { t } = useTranslation();
  const { direction } = useLangDirection();

  return (
    <React.Fragment>
      <Row>
        <Col xs={12}>
          <div className="page-title-box d-sm-flex align-items-center justify-content-between">
            <h4 className="mb-sm-0">{t(title)}</h4>

            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">
                  <Link to="#">{t(pageTitle)}</Link>
                </li>
                {direction === "rtl" ? (
                  <i className="ri-arrow-left-s-line mx-1"></i>
                ) : (
                  <i className="ri-arrow-right-s-line mx-1"></i>
                )}
                <li className="breadcrumb-item active">{t(title)}</li>
              </ol>
            </div>
          </div>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default BreadCrumb;

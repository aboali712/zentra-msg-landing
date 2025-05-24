import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  Col,
  Container,
  Row,
  Form,
  FormFeedback,
  Label,
  Input,
  Spinner,
} from "reactstrap";
import logoLight from "../../../assets/images/zentra_logo_high_quality.png";

// Formik
import { useFormik } from "formik";
import * as Yup from "yup";
import LanguageDropdownRectangle from "../../../Components/Common/LanguageDropdownRectangle";
import { useTranslation } from "react-i18next"; // Import useTranslation hook
import useLangDirection from "../../../hooks/useLangDirection";
import { setLanguage } from "../../../helpers/api_helper";
import { useDispatch, useSelector } from "react-redux";
import { resendOTP, resetVerifyFlags } from "../../../slices/auth/verify/thunk";
import { createSelector } from "reselect";

const CoverPasswReset = () => {
  const { t, i18n } = useTranslation(); // Use the translation hook
  const { direction } = useLangDirection();
  const dispatch = useDispatch();

  document.title = t("Reset Password | Zentra Msg"); // Translate document title

  let router = useNavigate();

  const selectLayoutState = (state) => state;
  const verifyData = createSelector(selectLayoutState, (state) => ({
    error: state.Verify.error,
    loading: state.Verify.loading,
  }));

  const { error, loading } = useSelector(verifyData);

  useEffect(() => {
    if (error) {
      dispatch(resetVerifyFlags());
    }
  }, [dispatch, error]);

  const validation = useFormik({
    enableReinitialize: true,

    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().required(t("Please Enter Your Email")), // Translate validation message
    }),
    onSubmit: async (values) => {
      const success = await dispatch(resendOTP(values.email));
      if (success) {
        sessionStorage.setItem("verificationEmail", values.email);
        router("/reset-password");
      }
    },
  });

  // Set language header when component mounts and when language changes
  useEffect(() => {
    setLanguage(i18n.language);
  }, [i18n.language]);

  return (
    <React.Fragment>
      <style>
        {`
          .text-end::placeholder {
            text-align: right;
          }
          .text-start::placeholder {
            text-align: left;
          }
        `}
      </style>
      <div className="auth-page-wrapper auth-bg-cover py-0 d-flex justify-content-center align-items-center min-vh-100">
        <div className="bg-overlay"></div>
        <div className="auth-page-content overflow-hidden pt-lg-5 pb-0">
          <Container>
            <Row className="justify-content-center">
              <Col lg={6}>
                <Card className="overflow-hidden">
                  <Row className="justify-content-center g-0">
                    <Col lg={12}>
                      <div className="px-lg-5 p-4">
                        <div className="text-center">
                          <Link to="/dashboard" className="d-block">
                            <img src={logoLight} alt="" height="70" />
                          </Link>
                        </div>
                        <LanguageDropdownRectangle />

                        <div className="mt-2 text-center">
                          <lord-icon
                            src="https://cdn.lordicon.com/rhvddzym.json"
                            trigger="loop"
                            colors="primary:#19A075"
                            className="avatar-xl"
                            style={{ width: "120px", height: "120px" }}
                          ></lord-icon>
                        </div>

                        <div
                          className="alert border-0 alert-warning text-center mb-2 mx-2"
                          role="alert"
                        >
                          {t(
                            "Enter your email and instructions will be sent to you!"
                          )}{" "}
                          {/* Translated alert message */}
                        </div>
                        <div className="p-2">
                          <Form onSubmit={validation.handleSubmit}>
                            <div className="mb-4">
                              <Label className="form-label">
                                {t("Email")}{" "}
                                <span className="text-danger">*</span>
                              </Label>
                              <Input
                                type="email"
                                id="email"
                                placeholder={t("Enter email address")}
                                name="email"
                                value={validation.values.email}
                                onBlur={validation.handleBlur}
                                onChange={validation.handleChange}
                                className={`form-control ${
                                  direction === "rtl"
                                    ? "text-end"
                                    : "text-start"
                                }`}
                                invalid={
                                  validation.errors.email &&
                                  validation.touched.email
                                    ? true
                                    : false
                                }
                                disabled={loading}
                              />
                              {validation.errors.email &&
                              validation.touched.email ? (
                                <FormFeedback type="invalid">
                                  {validation.errors.email}
                                </FormFeedback>
                              ) : null}
                            </div>

                            <div className="text-center mt-4">
                              <Button
                                color="success"
                                className="w-100"
                                type="submit"
                                disabled={loading}
                              >
                                {loading ? (
                                  <>
                                    <Spinner size="sm" className="me-2" />
                                    {t("Sending...")}
                                  </>
                                ) : (
                                  t("Send OTP")
                                )}
                              </Button>
                            </div>
                          </Form>
                        </div>

                        <div className="mt-3 text-center">
                          <p className="mb-0">
                            {t("Wait, I remember my password...")}{" "}
                            <Link
                              to="/login"
                              className="fw-bold text-primary text-decoration-underline"
                            >
                              {t("Click here")}
                            </Link>{" "}
                          </p>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </Card>
              </Col>
            </Row>
          </Container>
        </div>
        <footer className="footer">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="text-center">
                  <p className="mb-0">
                    © {new Date().getFullYear()} ZentraMsg. Crafted with{" "}
                    <i className="mdi mdi-heart text-danger"></i>{" "}
                    {t("by ZentraMsg Team")}
                  </p>
                </div>
              </Col>
            </Row>
          </Container>
        </footer>
      </div>
    </React.Fragment>
  );
};

export default CoverPasswReset;

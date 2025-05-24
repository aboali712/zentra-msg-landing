import React from "react";
import { Link } from "react-router-dom";
import {
  Card,
  Col,
  Container,
  Input,
  Label,
  Row,
  Button,
  Form,
  FormFeedback,
  Spinner,
} from "reactstrap";
import logoLight from "../../../assets/images/zentra_logo_high_quality.png";

import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { loginUser } from "../../../slices/auth/login/thunk";
import withRouter from "../../../Components/Common/withRouter";
import { createSelector } from "reselect";
import LanguageDropdownRectangle from "../../../Components/Common/LanguageDropdownRectangle";
import { useTranslation } from "react-i18next";
import useLangDirection from "../../../hooks/useLangDirection";

// Add custom styles for RTL placeholder
const rtlInputStyles = {
  ".text-end::placeholder": {
    textAlign: "right",
  },
  ".text-start::placeholder": {
    textAlign: "left",
  },
};

const CoverSignIn = (props) => {
  const { t, i18n } = useTranslation();
  const { direction } = useLangDirection();
  const dispatch = useDispatch();

  const selectLayoutState = (state) => state;
  const loginpageData = createSelector(selectLayoutState, (state) => ({
    error: state.Login.error,
    loading: state.Login.loading,
    errorMsg: state.Login.errorMsg,
  }));

  const { error, loading, errorMsg } = useSelector(loginpageData);
  const [showPassword, setShowPassword] = React.useState(false);

  const validation = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email(t("Please enter a valid email"))
        .required(t("Please Enter Your Email")),
      password: Yup.string()
        .min(8, t("Password must be at least 8 characters"))
        .required(t("Please Enter Your Password")),
    }),
    onSubmit: async (values) => {
      dispatch(loginUser(values, props.router.navigate));
    },
  });

  document.title = t("SignIn | Zentra Msg");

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
        <div className="auth-page-content d-flex align-items-center justify-content-center overflow-hidden pb-0">
          <Container>
            <Row className="justify-content-center">
              <Col lg={6}>
                <Card className="overflow-hidden">
                  <Row className="g-0">
                    {/* <AuthSlider /> */}
                    <Col lg={12}>
                      <div className="px-lg-5 p-4">
                        <div className="text-center">
                          <Link to="/dashboard" className="d-block">
                            <img src={logoLight} alt="" height="70" />
                          </Link>
                        </div>
                        <LanguageDropdownRectangle />

                        <div>
                          <Form
                            onSubmit={(e) => {
                              e.preventDefault();
                              validation.handleSubmit();
                              return false;
                            }}
                          >
                            <div className="mb-3">
                              <Label htmlFor="email" className="form-label">
                                {t("Email")}
                              </Label>
                              <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder={t("Enter email")}
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.email}
                                className={`${
                                  direction === "rtl"
                                    ? "text-end"
                                    : "text-start"
                                }`}
                                invalid={
                                  !!(
                                    validation.touched.email &&
                                    validation.errors.email
                                  )
                                }
                                disabled={loading}
                              />
                              {validation.touched.email &&
                                validation.errors.email && (
                                  <FormFeedback type="invalid">
                                    {validation.errors.email}
                                  </FormFeedback>
                                )}
                            </div>

                            <div className="mb-3">
                              <div className="float-end">
                                <Link
                                  to="/forgot-password"
                                  className="text-muted"
                                >
                                  {t("Forgot password?")}
                                </Link>
                              </div>
                              <Label htmlFor="password" className="form-label">
                                {t("Password")}
                              </Label>
                              <div className="position-relative auth-pass-inputgroup mb-3">
                                <Input
                                  id="password"
                                  name="password"
                                  type={showPassword ? "text" : "password"}
                                  placeholder={t("Enter password")}
                                  onChange={validation.handleChange}
                                  onBlur={validation.handleBlur}
                                  value={validation.values.password}
                                  className={`pe-5 ${
                                    direction === "rtl"
                                      ? "text-end"
                                      : "text-start"
                                  }`}
                                  invalid={
                                    !!(
                                      validation.touched.password &&
                                      validation.errors.password
                                    )
                                  }
                                  disabled={loading}
                                />
                                <button
                                  type="button"
                                  className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted password-addon"
                                  onClick={() => setShowPassword(!showPassword)}
                                >
                                  <i className="ri-eye-fill align-middle"></i>
                                </button>
                                {validation.touched.password &&
                                  validation.errors.password && (
                                    <FormFeedback type="invalid">
                                      {validation.errors.password}
                                    </FormFeedback>
                                  )}
                              </div>
                            </div>

                            <div className="form-check">
                              <Input
                                type="checkbox"
                                className="form-check-input"
                                id="auth-remember-check"
                              />
                              <Label
                                className="form-check-label"
                                htmlFor="auth-remember-check"
                              >
                                {t("Remember me")}
                              </Label>
                            </div>

                            <div className="mt-4">
                              <Button
                                color="success"
                                disabled={loading}
                                className="w-100"
                                type="submit"
                              >
                                {loading ? (
                                  <>
                                    <Spinner size="sm" className="me-2" />
                                    {t("Signing in...")}
                                  </>
                                ) : (
                                  t("Sign In")
                                )}
                              </Button>
                            </div>
                          </Form>
                        </div>

                        <div className="mt-3 text-center">
                          <p className="mb-0">
                            {t("Don't have an account ?")}{" "}
                            <Link
                              to="/signup"
                              className="fw-semibold text-primary text-decoration-underline"
                            >
                              {t("Signup")}
                            </Link>
                          </p>
                          <div className="mt-3">
                            <p className="mb-0 text-muted">
                              {t(
                                "By continuing, you're confirming that you've read our"
                              )}{" "}
                              <Link
                                to="/terms-and-conditions"
                                className="text-decoration-underline"
                              >
                                {t("Terms & Conditions")}
                              </Link>{" "}
                              {t("and")}{" "}
                              <Link
                                to="/privacy-policy"
                                className="text-decoration-underline"
                              >
                                {t("Privacy Policy")}
                              </Link>
                              .
                            </p>
                          </div>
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
                    {t("©")} {new Date().getFullYear()} ZentraMsg.{" "}
                    {t("Crafted with")}{" "}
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

export default withRouter(CoverSignIn);

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  Col,
  Container,
  Row,
  FormFeedback,
  Input,
  Button,
  Label,
  Form,
  Alert,
  Spinner,
} from "reactstrap";
import toast from "react-hot-toast";
import logoLight from "../../../assets/images/zentra_logo_high_quality.png";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { APIClient, setLanguage } from "../../../helpers/api_helper";
import { useTranslation } from "react-i18next"; // Import useTranslation hook
import useLangDirection from "../../../hooks/useLangDirection";
import withRouter from "../../../Components/Common/withRouter";
import { useDispatch, useSelector } from "react-redux";
import {
  registerUser,
  resetRegisterFlags,
} from "../../../slices/auth/register/thunk";
import { createSelector } from "reselect";

// Formik
import { useFormik } from "formik";
import * as Yup from "yup";
import LanguageDropdownRectangle from "../../../Components/Common/LanguageDropdownRectangle";

// Initialize API Client
const api = new APIClient();

const phoneInputStyles = `
  .react-tel-input {
    direction: ltr !important;
  }
  .react-tel-input .form-control {
    text-align: left !important;
    padding-left: 48px !important;
    direction: ltr !important;
  }
  .react-tel-input .flag-dropdown {
    left: 0 !important;
    right: auto !important;
  }
  .react-tel-input .selected-flag {
    padding-left: 11px !important;
  }
  .react-tel-input .country-list {
    text-align: left !important;
    left: 0 !important;
    right: auto !important;
  }
  .react-tel-input input {
    width: 100%;
  }
    .country-list .search {
    display: flex;
    align-items: center;
    }
`;

const CoverSignUp = (props) => {
  const { t, i18n } = useTranslation(); // Destructure t() function to access translations
  const { direction } = useLangDirection();
  const dispatch = useDispatch();
  document.title = t("SignUp | Zentra Msg"); // Translated page title

  // Set language header when component mounts and when language changes
  useEffect(() => {
    setLanguage(i18n.language);
  }, [i18n.language]);

  const selectLayoutState = (state) => state;
  const registerpageData = createSelector(selectLayoutState, (state) => ({
    error: state.Account.error,
    success: state.Account.success,
    loading: state.Account.loading,
  }));

  const { error, success, loading } = useSelector(registerpageData);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(resetRegisterFlags());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      dispatch(resetRegisterFlags());
    }
  }, [dispatch, success]);

  // Local state for form submission
  const [passwordShow, setPasswordShow] = useState(false);

  // Formik validation schema
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      email: "",
      username: "",
      password: "",
      phone: "",
      terms: false,
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email(t("Please enter a valid email"))
        .required(t("Please enter your email")),
      username: Yup.string().required(t("Please enter your username")),
      password: Yup.string()
        .min(8, t("Password must be at least 8 characters"))
        .matches(RegExp("(.*[a-z].*)"), t("At least lowercase letter"))
        .matches(RegExp("(.*[A-Z].*)"), t("At least uppercase letter"))
        .matches(RegExp("(.*[0-9].*)"), t("At least one number"))
        .required(t("This field is required")),
      phone: Yup.string().required(t("Please enter your phone number")),
      terms: Yup.boolean()
        .oneOf([true], t("You must agree to the terms and conditions"))
        .required(t("You must agree to the terms and conditions")),
    }),
    onSubmit: (values) => {
      dispatch(registerUser(values, props.router.navigate));
    },
  });

  // Check if password field meets criteria
  const checkPasswordCriteria = (password) => {
    return {
      length: password.length >= 8,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
    };
  };

  const passwordCriteria = checkPasswordCriteria(validation.values.password);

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
          ${phoneInputStyles}
        `}
      </style>
      <div className="auth-page-wrapper auth-bg-cover d-flex justify-content-center align-items-center min-vh-100">
        <div className="bg-overlay"></div>
        <div className="auth-page-content overflow-hidden pb-0">
          <Container>
            <Row className="justify-content-center">
              <Col lg={6}>
                <Card className="overflow-hidden m-0">
                  <Row className="justify-content-center g-0">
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
                            onSubmit={validation.handleSubmit}
                            className="needs-validation"
                          >
                            <div className="mb-3">
                              <Label htmlFor="useremail" className="form-label">
                                {t("Email")}{" "}
                                <span className="text-danger">*</span>
                              </Label>
                              <Input
                                type="email"
                                id="useremail"
                                name="email"
                                placeholder={t("Enter email address")}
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
                              />
                              {validation.touched.email &&
                                validation.errors.email && (
                                  <FormFeedback>
                                    {validation.errors.email}
                                  </FormFeedback>
                                )}
                            </div>

                            <div className="mb-3">
                              <Label htmlFor="username" className="form-label">
                                {t("Username")}{" "}
                                <span className="text-danger">*</span>
                              </Label>
                              <Input
                                type="text"
                                id="username"
                                name="username"
                                placeholder={t("Enter username")}
                                onChange={validation.handleChange}
                                onBlur={validation.handleBlur}
                                value={validation.values.username}
                                className={`${
                                  direction === "rtl"
                                    ? "text-end"
                                    : "text-start"
                                }`}
                                invalid={
                                  !!(
                                    validation.touched.username &&
                                    validation.errors.username
                                  )
                                }
                              />
                              {validation.touched.username &&
                                validation.errors.username && (
                                  <FormFeedback>
                                    {validation.errors.username}
                                  </FormFeedback>
                                )}
                            </div>

                            <div className="mb-3">
                              <Label htmlFor="phone" className="form-label">
                                {t("Phone Number")}{" "}
                                <span className="text-danger">*</span>
                              </Label>
                              <div
                                className={
                                  validation.touched.phone &&
                                  validation.errors.phone
                                    ? "is-invalid"
                                    : ""
                                }
                              >
                                <PhoneInput
                                  country="sa"
                                  value={validation.values.phone}
                                  onChange={(phone) =>
                                    validation.setFieldValue("phone", phone)
                                  }
                                  onBlur={() =>
                                    validation.setFieldTouched("phone", true)
                                  }
                                  enableSearch={true}
                                  searchPlaceholder={t("Search")}
                                  searchNotFound={t("No entries to show")}
                                  inputProps={{
                                    required: true,
                                    className: "text-start form-control w-100",
                                    id: "phone",
                                    name: "phone",
                                    dir: "ltr",
                                    style: {
                                      textAlign: "left",
                                    },
                                  }}
                                  containerClass={`${
                                    validation.touched.phone &&
                                    validation.errors.phone
                                      ? "is-invalid"
                                      : ""
                                  }`}
                                  preferredCountries={[
                                    "sa",
                                    "ae",
                                    "eg",
                                    "kw",
                                    "bh",
                                    "qa",
                                    "om",
                                  ]}
                                  inputStyle={{
                                    width: "100%",
                                    height: "40px",
                                    fontSize: "14px",
                                    textAlign: "left",
                                    direction: "ltr",
                                  }}
                                />
                              </div>
                              {validation.touched.phone &&
                                validation.errors.phone && (
                                  <div className="invalid-feedback d-block">
                                    {validation.errors.phone}
                                  </div>
                                )}
                            </div>

                            <div className="mb-3">
                              <Label
                                className="form-label"
                                htmlFor="password-input"
                              >
                                {t("Password")}
                              </Label>
                              <div className="position-relative auth-pass-inputgroup">
                                <Input
                                  type={passwordShow ? "text" : "password"}
                                  className={`form-control pe-5 password-input ${
                                    direction === "rtl"
                                      ? "text-end"
                                      : "text-start"
                                  }`}
                                  placeholder={t("Enter password")}
                                  id="password-input"
                                  name="password"
                                  value={validation.values.password}
                                  onBlur={validation.handleBlur}
                                  onChange={validation.handleChange}
                                  invalid={
                                    !!(
                                      validation.touched.password &&
                                      validation.errors.password
                                    )
                                  }
                                />
                                {validation.touched.password &&
                                  validation.errors.password && (
                                    <FormFeedback type="invalid">
                                      {validation.errors.password}
                                    </FormFeedback>
                                  )}
                                <Button
                                  color="link"
                                  onClick={() => setPasswordShow(!passwordShow)}
                                  className="position-absolute end-0 top-0 text-decoration-none text-muted password-addon"
                                  type="button"
                                  id="password-addon"
                                >
                                  <i className="ri-eye-fill align-middle"></i>
                                </Button>
                              </div>
                            </div>

                            <div className="mb-4">
                              <div className="form-check">
                                <Input
                                  type="checkbox"
                                  className="form-check-input"
                                  id="auth-remember-check"
                                  name="terms"
                                  checked={validation.values.terms}
                                  onChange={validation.handleChange}
                                  invalid={
                                    !!(
                                      validation.touched.terms &&
                                      validation.errors.terms
                                    )
                                  }
                                />
                                <Label
                                  className="form-check-label"
                                  htmlFor="auth-remember-check"
                                >
                                  {t("I Agree to Terms & Conditions")}
                                </Label>
                                {validation.touched.terms &&
                                  validation.errors.terms && (
                                    <div className="invalid-feedback d-block">
                                      {validation.errors.terms}
                                    </div>
                                  )}
                              </div>
                            </div>

                            <div
                              id="password-contain"
                              className="p-3 bg-light mb-2 rounded"
                            >
                              <h5 className="fs-13">
                                {t("Password must contain:")}
                              </h5>
                              <p
                                id="pass-length"
                                className={`fs-12 mb-2 ${
                                  passwordCriteria.length
                                    ? "text-success"
                                    : "text-danger"
                                }`}
                              >
                                {t("Minimum 8 characters")}
                              </p>
                              <p
                                id="pass-lower"
                                className={`fs-12 mb-2 ${
                                  passwordCriteria.lowercase
                                    ? "text-success"
                                    : "text-danger"
                                }`}
                              >
                                {t("At least lowercase letter (a-z)")}
                              </p>
                              <p
                                id="pass-upper"
                                className={`fs-12 mb-2 ${
                                  passwordCriteria.uppercase
                                    ? "text-success"
                                    : "text-danger"
                                }`}
                              >
                                {t("At least uppercase letter (A-Z)")}
                              </p>
                              <p
                                id="pass-number"
                                className={`fs-12 mb-0 ${
                                  passwordCriteria.number
                                    ? "text-success"
                                    : "text-danger"
                                }`}
                              >
                                {t("At least number (0-9)")}
                              </p>
                            </div>

                            <div className="mt-4">
                              <Button
                                color="success"
                                disabled={loading}
                                className="w-100"
                                type="submit"
                              >
                                {loading && (
                                  <Spinner size="sm" className="me-2" />
                                )}{" "}
                                {t("Sign Up")}
                              </Button>
                            </div>
                          </Form>
                        </div>

                        <div className="mt-3 text-center">
                          <p className="mb-0">
                            {t("Already have an account ?")}{" "}
                            <Link
                              to="/login"
                              className="fw-semibold text-primary text-decoration-underline"
                            >
                              {t("Signin")}
                            </Link>{" "}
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
                              </Link>{" "}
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
            <div className="row">
              <div className="col-lg-12">
                <div className="text-center">
                  <p className="mb-0">
                    {t("©")} {new Date().getFullYear()} ZentraMsg.{" "}
                    {t("Crafted with")}{" "}
                    <i className="mdi mdi-heart text-danger"></i>{" "}
                    {t("by ZentraMsg Team")}
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </footer>
      </div>
    </React.Fragment>
  );
};

export default withRouter(CoverSignUp);

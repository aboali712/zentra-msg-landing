import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Button,
  Card,
  Col,
  Container,
  Row,
  Form,
  Input,
  Alert,
  Spinner,
  Label,
  FormFeedback,
} from "reactstrap";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {
  resetPassword,
  resendOTP,
  resetVerifyFlags,
} from "../../../slices/auth/verify/thunk";
import { createSelector } from "reselect";
import withRouter from "../../../Components/Common/withRouter";
import { setLanguage } from "../../../helpers/api_helper";
import * as Yup from "yup";
import { useFormik } from "formik";

// Add styles for disabled link
const styles = `
  .disabled-link {
    pointer-events: none;
    text-decoration: none !important;
  }
`;

const ResetPassword = (props) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [userEmail, setUserEmail] = useState("");

  const selectLayoutState = (state) => state;
  const verifyData = createSelector(selectLayoutState, (state) => ({
    error: state.Verify.error,
    success: state.Verify.success,
    loading: state.Verify.loading,
  }));

  const { error, success, loading } = useSelector(verifyData);

  document.title = t("Reset Password | Zentra Msg");

  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      newPassword: Yup.string()
        .min(8, t("Password must be at least 8 characters"))
        .required(t("Please Enter New Password")),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword"), null], t("Passwords must match"))
        .required(t("Please Confirm New Password")),
    }),
    onSubmit: (values) => {
      const otp = digits.join("");
      if (otp.length !== 6) {
        toast.error(t("Please enter all digits"));
        return;
      }

      dispatch(
        resetPassword(
          {
            email: userEmail,
            otp: otp,
            newPassword: values.newPassword,
          },
          props.router.navigate
        )
      );
    },
  });

  // Set language header when component mounts and when language changes
  useEffect(() => {
    setLanguage(i18n.language);
  }, [i18n.language]);

  useEffect(() => {
    const email = sessionStorage.getItem("verificationEmail");
    if (!email) {
      toast.error(t("No email found. Please try again."));
      props.router.navigate("/forgot-password");
      return;
    }
    setUserEmail(email);
  }, [props.router, t]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(resetVerifyFlags());
    }
  }, [dispatch, error]);

  // Timer effect
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft]);

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  // Reset the timer and resend OTP
  const handleResendCode = async () => {
    const success = await dispatch(resendOTP(userEmail));
    if (success) {
      setTimeLeft(300); // Reset to 5 minutes
      setDigits(["", "", "", "", "", ""]); // Clear input fields
    }
  };

  // Handle input change
  const handleChange = (index, value) => {
    const newValue = value.slice(-1);
    if (newValue === "" || /^[0-9]$/.test(newValue)) {
      const newDigits = [...digits];
      newDigits[index] = newValue;
      setDigits(newDigits);

      // Move to next field if value is entered
      if (newValue !== "" && index < 5) {
        document.getElementById(`digit${index + 2}-input`).focus();
      }
    }
  };

  // Handle backspace
  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      document.getElementById(`digit${index}-input`).focus();
    }
  };

  return (
    <React.Fragment>
      <style>{styles}</style>
      <div className="auth-page-wrapper auth-bg-cover py-0 d-flex justify-content-center align-items-center min-vh-100">
        <div className="bg-overlay"></div>
        <div className="auth-page-content overflow-hidden pt-lg-5">
          <Container>
            <Row className="justify-content-center">
              <Col lg={6}>
                <Card className="overflow-hidden">
                  <div className="p-lg-5 p-4">
                    <div className="mb-4">
                      <div className="avatar-lg mx-auto">
                        <div className="avatar-title bg-light text-primary display-5 rounded-circle">
                          <i className="ri-mail-line"></i>
                        </div>
                      </div>
                    </div>
                    <div className="text-muted text-center mx-lg-3">
                      <h4>{t("Reset Your Password")}</h4>

                      <p>
                        {t("Please enter the 6 digit code sent to")}{" "}
                        <span className="fw-semibold">{userEmail}</span>
                      </p>
                      {/* Timer display */}
                      <p className="mt-2">
                        {timeLeft > 0 ? (
                          <span className="text-muted">
                            {t("Code expires in")}{" "}
                            <span className="fw-semibold text-danger">
                              {formatTime(timeLeft)}
                            </span>
                          </span>
                        ) : (
                          <span className="text-danger fw-semibold">
                            {t("Code has expired. Please request a new one.")}
                          </span>
                        )}
                      </p>
                    </div>

                    <Form onSubmit={validation.handleSubmit} className="mt-4">
                      <Row>
                        {digits.map((digit, index) => (
                          <Col xs={2} key={index}>
                            <div className="mb-3">
                              <Input
                                type="text"
                                className="form-control bg-light border-light text-center"
                                maxLength="1"
                                id={`digit${index + 1}-input`}
                                value={digit}
                                onChange={(e) =>
                                  handleChange(index, e.target.value)
                                }
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                disabled={loading}
                                style={{ fontSize: "1.5rem" }}
                              />
                            </div>
                          </Col>
                        ))}
                      </Row>

                      <div className="mb-3">
                        <Label className="form-label">
                          {t("New Password")}{" "}
                          <span className="text-danger">*</span>
                        </Label>
                        <Input
                          type="password"
                          id="newPassword"
                          placeholder={t("Enter new password")}
                          name="newPassword"
                          value={validation.values.newPassword}
                          onBlur={validation.handleBlur}
                          onChange={validation.handleChange}
                          invalid={
                            validation.errors.newPassword &&
                            validation.touched.newPassword
                              ? true
                              : false
                          }
                          disabled={loading}
                        />
                        {validation.errors.newPassword &&
                        validation.touched.newPassword ? (
                          <FormFeedback type="invalid">
                            {validation.errors.newPassword}
                          </FormFeedback>
                        ) : null}
                      </div>

                      <div className="mb-3">
                        <Label className="form-label">
                          {t("Confirm Password")}{" "}
                          <span className="text-danger">*</span>
                        </Label>
                        <Input
                          type="password"
                          id="confirmPassword"
                          placeholder={t("Confirm new password")}
                          name="confirmPassword"
                          value={validation.values.confirmPassword}
                          onBlur={validation.handleBlur}
                          onChange={validation.handleChange}
                          invalid={
                            validation.errors.confirmPassword &&
                            validation.touched.confirmPassword
                              ? true
                              : false
                          }
                          disabled={loading}
                        />
                        {validation.errors.confirmPassword &&
                        validation.touched.confirmPassword ? (
                          <FormFeedback type="invalid">
                            {validation.errors.confirmPassword}
                          </FormFeedback>
                        ) : null}
                      </div>

                      <div className="mt-3">
                        <Button
                          color="success"
                          className="w-100"
                          type="submit"
                          disabled={loading || timeLeft <= 0}
                        >
                          {loading ? (
                            <>
                              <Spinner size="sm" className="me-2" />
                              {t("Resetting Password...")}
                            </>
                          ) : (
                            t("Reset Password")
                          )}
                        </Button>
                      </div>
                    </Form>

                    <div className="mt-5 text-center">
                      <p className="mb-0">
                        {t("Didn't receive a code ?")}{" "}
                        <Link
                          to="#"
                          className={`fw-semibold text-primary text-decoration-underline ${
                            timeLeft > 0 ? "disabled-link" : ""
                          }`}
                          onClick={(e) => {
                            e.preventDefault();
                            if (timeLeft <= 0) {
                              handleResendCode();
                            }
                          }}
                          style={{
                            cursor: timeLeft > 0 ? "not-allowed" : "pointer",
                            opacity: timeLeft > 0 ? 0.5 : 1,
                          }}
                        >
                          {t("Resend")}
                        </Link>
                      </p>
                    </div>
                  </div>
                </Card>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </React.Fragment>
  );
};

export default withRouter(ResetPassword);

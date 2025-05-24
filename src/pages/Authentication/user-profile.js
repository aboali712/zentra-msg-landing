"use client";

import React, { useEffect, useRef } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Alert,
  CardBody,
  Button,
  Label,
  Input,
  FormFeedback,
  Form,
  CardHeader,
  Spinner,
} from "reactstrap";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useSelector, useDispatch } from "react-redux";
import { createSelector } from "reselect";
import { editProfile, fetchUserProfile } from "../../slices/auth/profile/thunk";
import { reset } from "../../slices/auth/profile/reducer";
import { useTranslation } from "react-i18next";

const UserProfile = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const selectLayoutState = (state) => state.Profile;
  const userprofileData = createSelector(selectLayoutState, (state) => ({
    user: state.user,
    success: state.success,
    error: state.error,
    loading: state.loading,
  }));

  const { user, success, error, loading } = useSelector(userprofileData);
  console.log("user", user);

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  // Reset success and error states after 3 seconds
  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        dispatch(reset());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, error, dispatch]);

  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: user?.name || "",
      phone: user?.phone || "",
      password: "",
      image: null,
    },
    validationSchema: Yup.object({
      name: Yup.string().required(t("Please Enter Your Name")),
      phone: Yup.string().required(t("Please Enter Your Phone")),
      password: Yup.string()
        .nullable()
        .transform((value) => (value === "" ? null : value))
        .test(
          "password-validation",
          t("Invalid password format"),
          function (value) {
            // If value is null or undefined, validation passes
            if (!value) return true;

            // If password is provided, apply all validations
            return (
              value.length >= 8 &&
              /[A-Z]/.test(value) &&
              /[a-z]/.test(value) &&
              /[0-9]/.test(value)
            );
          }
        ),
    }),
    onSubmit: (values) => {
      dispatch(editProfile(values));
    },
  });

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      validation.setFieldValue("image", file);
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  document.title = t("Profile | Zentra Msg");

  if (loading) {
    return (
      <div className="page-content">
        <Container fluid>
          <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: "400px" }}
          >
            <div className="text-center">
              <Spinner color="primary" className="mb-2">
                {t("Loading...")}
              </Spinner>
              <p className="text-muted">{t("Loading profile...")}</p>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <Row className="mb-4">
            <Col lg="12">
              {error && (
                <Alert
                  color="danger"
                  className="bg-danger text-white border-0 fade show"
                >
                  <i className="mdi mdi-alert-circle-outline me-2"></i>
                  {error}
                </Alert>
              )}
              {success && (
                <Alert
                  color="success"
                  className="bg-success text-white border-0 fade show"
                >
                  <i className="mdi mdi-check-circle-outline me-2"></i>
                  {t("Profile Updated Successfully")}
                </Alert>
              )}

              <Card className="overflow-hidden">
                <div
                  style={{ height: "100px", backgroundColor: "#102F50" }}
                ></div>
                <CardBody className="pt-0">
                  <Row className="align-items-end">
                    <Col xs="auto" style={{ marginTop: "-50px" }}>
                      <div
                        className="img-thumbnail rounded-circle avatar-xl border-3 shadow overflow-hidden"
                        style={{ cursor: "pointer", position: "relative" }}
                        onClick={handleImageClick}
                      >
                        <img
                          src={user?.image ? `${user.image}` : ""}
                          alt=""
                          className="img-fluid rounded-circle object-fit-cover w-100 h-100"
                        />

                        <input
                          type="file"
                          ref={fileInputRef}
                          className="d-none"
                          accept="image/*"
                          onChange={handleImageChange}
                        />
                      </div>
                    </Col>
                    <Col>
                      <div
                        className="ps-3 d-flex flex-column"
                        style={{ marginTop: "10px" }}
                      >
                        <h4 className="font-size-18 mb-2">
                          {user?.name || t("User")}
                        </h4>
                        <div className="text-muted">
                          <div className="d-flex align-items-center mb-2">
                            <i className="mdi mdi-phone-outline font-size-16 me-2"></i>
                            <span>{user?.phone || "01066183226"}</span>
                          </div>
                          <div className="d-flex align-items-center">
                            <i className="mdi mdi-account-check-outline font-size-16 me-2"></i>
                            <span>{t("Status")}: </span>
                            <div className="ms-1">
                              <span
                                className={`badge ${
                                  user?.is_active ? "bg-success" : "bg-danger"
                                }`}
                              >
                                {user?.is_active ? t("Active") : t("Inactive")}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </CardBody>
              </Card>
            </Col>
          </Row>

          <Card className="shadow-sm">
            <CardHeader className="bg-transparent border-bottom">
              <h5 className="mb-0 ">
                <i className="mdi mdi-account-edit-outline me-2"></i>
                {t("Edit Profile")}
              </h5>
            </CardHeader>
            <CardBody>
              <Form
                className="form-horizontal"
                onSubmit={(e) => {
                  e.preventDefault();
                  validation.handleSubmit();
                  return false;
                }}
              >
                <Row>
                  <Col md={6}>
                    <div className="form-group mb-4">
                      <Label className="form-label fw-medium">
                        {t("Name")}
                      </Label>
                      <div className="input-group">
                        <span className="input-group-text bg-light text-muted">
                          <i className="mdi mdi-account-outline"></i>
                        </span>
                        <Input
                          name="name"
                          className="form-control"
                          placeholder={t("Enter Name")}
                          type="text"
                          onChange={validation.handleChange}
                          onBlur={validation.handleBlur}
                          value={validation.values.name || ""}
                          invalid={
                            validation.touched.name && validation.errors.name
                          }
                        />
                        {validation.touched.name && validation.errors.name && (
                          <FormFeedback type="invalid">
                            {validation.errors.name}
                          </FormFeedback>
                        )}
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="form-group mb-4">
                      <Label className="form-label fw-medium">
                        {t("Phone")}
                      </Label>
                      <div className="input-group">
                        <span className="input-group-text bg-light text-muted">
                          <i className="mdi mdi-phone-outline"></i>
                        </span>
                        <Input
                          name="phone"
                          className="form-control"
                          placeholder={t("Enter Phone")}
                          type="text"
                          onChange={validation.handleChange}
                          onBlur={validation.handleBlur}
                          value={validation.values.phone || ""}
                          invalid={
                            validation.touched.phone && validation.errors.phone
                          }
                        />
                        {validation.touched.phone &&
                          validation.errors.phone && (
                            <FormFeedback type="invalid">
                              {validation.errors.phone}
                            </FormFeedback>
                          )}
                      </div>
                    </div>
                  </Col>
                </Row>

                <div className="form-group mb-4">
                  <Label className="form-label fw-medium">
                    {t("Password")}
                  </Label>
                  <div className="input-group">
                    <span className="input-group-text bg-light text-muted">
                      <i className="mdi mdi-lock-outline"></i>
                    </span>
                    <Input
                      name="password"
                      className="form-control"
                      placeholder={t("Enter Password")}
                      type="password"
                      onChange={validation.handleChange}
                      onBlur={validation.handleBlur}
                      value={validation.values.password || ""}
                      invalid={
                        validation.touched.password &&
                        validation.errors.password
                      }
                    />
                    {validation.touched.password &&
                      validation.errors.password && (
                        <FormFeedback type="invalid">
                          {validation.errors.password}
                        </FormFeedback>
                      )}
                  </div>
                </div>

                <div className="text-center mt-4">
                  <Button
                    type="submit"
                    color="primary"
                    className="btn-rounded px-4 shadow-sm "
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        {t("Updating...")}
                      </>
                    ) : (
                      <>
                        <i className="mdi mdi-content-save-outline me-1"></i>
                        {t("Update Profile")}
                      </>
                    )}
                  </Button>
                </div>
              </Form>
            </CardBody>
          </Card>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default UserProfile;

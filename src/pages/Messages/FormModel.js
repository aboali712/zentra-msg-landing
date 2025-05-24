import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalHeader,
  Form,
  ModalBody,
  Label,
  Input,
  FormFeedback,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Row,
  Col,
} from "reactstrap";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useMessageMutations } from "../../hooks/useMessageMutations";
import { useDevices } from "../../hooks/useDevices";
import { useContactGroups } from "../../hooks/useContactGroups";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";
import Loader from "../../Components/Common/Loader";

// Import React FilePond
import { FilePond, registerPlugin } from "react-filepond";
// Import FilePond styles
import "filepond/dist/filepond.min.css";
import FilePondPluginImageExifOrientation from "filepond-plugin-image-exif-orientation";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css";
// Register the plugins
registerPlugin(FilePondPluginImageExifOrientation, FilePondPluginImagePreview);

const arabTimezones = [
  "UTC",
  // North Africa
  "Africa/Algiers", // Algeria
  "Africa/Cairo", // Egypt
  "Africa/Tripoli", // Libya
  "Africa/Nouakchott", // Mauritania
  "Africa/Casablanca", // Morocco
  "Africa/Khartoum", // Sudan
  "Africa/Tunis", // Tunisia

  // Levant
  "Asia/Baghdad", // Iraq
  "Asia/Amman", // Jordan
  "Asia/Beirut", // Lebanon
  "Asia/Gaza", // Palestine (Gaza)
  "Asia/Hebron", // Palestine (West Bank)
  "Asia/Damascus", // Syria

  // Gulf
  "Asia/Bahrain", // Bahrain
  "Asia/Kuwait", // Kuwait
  "Asia/Muscat", // Oman
  "Asia/Qatar", // Qatar
  "Asia/Riyadh", // Saudi Arabia
  "Asia/Dubai", // United Arab Emirates
  "Asia/Aden", // Yemen
];

const FormModel = ({ isOpen, toggle }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("manual");
  const [selectedMessageType, setSelectedMessageType] = useState("text");
  const [files, setFiles] = useState([]);

  // Get devices and contact groups
  const {
    data: devicesData,
    isLoading: devicesLoading,
    error: devicesError,
  } = useDevices();

  const {
    data: contactGroupsData,
    isLoading: contactGroupsLoading,
    error: contactGroupsError,
  } = useContactGroups(true);

  // Get mutations
  const { createMessage } = useMessageMutations();

  // Form validation schema
  const validation = useFormik({
    enableReinitialize: false,
    validateOnMount: false,
    validateOnChange: false,
    validateOnBlur: true,
    initialValues: {
      device_uuid: "",
      text_message: "",
      type_message: "text",
      type_contact: activeTab === "manual" ? "numbers" : "group",
      ids: "",
      time_to_send: "",
      timezone: "UTC",
    },
    validate: (values) => {
      const errors = {};

      if (!values.device_uuid) {
        errors.device_uuid = t("Please select a device");
      }

      if (!values.ids) {
        errors.ids = t("Please enter numbers or select contact groups");
      }

      if (values.type_message === "text" && !values.text_message) {
        errors.text_message = t("Please enter message");
      }

      if (
        values.type_message !== "text" &&
        !values.text_message &&
        files.length === 0
      ) {
        errors.text_message = t("Either message or media file is required");
      }

      return errors;
    },
    onSubmit: async (values) => {
      try {
        const formData = new FormData();

        formData.append("device_uuid", values.device_uuid);
        formData.append("type_message", values.type_message);
        formData.append("type_contact", values.type_contact);
        formData.append("ids", values.ids);

        if (values.text_message && values.text_message.trim() !== "") {
          formData.append("text_message", values.text_message);
        }

        if (values.time_to_send && values.time_to_send.trim() !== "") {
          try {
            const [datePart, timePart] = values.time_to_send.split(" ");
            const [year, month, day] = datePart.split("-");
            const [hour, minute] = timePart.split(":");
            const timeString = `${year}-${month}-${day} ${hour}:${minute}:00`;
            formData.append("time_to_send", timeString);
          } catch (error) {
            console.error("Error formatting date:", error);
          }
        }

        if (values.timezone) {
          formData.append("timezone", values.timezone);
        }

        if (files.length > 0 && files[0].file) {
          formData.append("media", files[0].file);
        }

        await createMessage.mutateAsync(formData);
        validation.resetForm();
        setFiles([]);
        toggle();
      } catch (error) {
        console.error("Form submission error:", error);
      }
    },
  });

  // Update type_contact when tab changes
  useEffect(() => {
    validation.setFieldValue(
      "type_contact",
      activeTab === "manual" ? "numbers" : "group"
    );
  }, [activeTab]);

  // Handle file selection
  const handleFileChange = (e) => {
    if (e.target.files?.[0]) {
      validation.setFieldValue("media", e.target.files[0]);
    }
  };

  if (devicesLoading || contactGroupsLoading) {
    return <Loader />;
  }

  if (devicesError || contactGroupsError) {
    return (
      <div className="page-content">
        <Container fluid>
          <div className="alert alert-danger">
            {t("Error loading contacts:")}{" "}
            {devicesError?.message || contactGroupsError?.message}
          </div>
        </Container>
      </div>
    );
  }

  return (
    <Modal id="showModal" isOpen={isOpen} toggle={toggle} centered size="lg">
      <ModalHeader className="bg-light p-3" toggle={toggle}>
        {t("Send Message")}
      </ModalHeader>
      <Form
        className="tablelist-form"
        onSubmit={(e) => {
          e.preventDefault();
          console.log("Form submit triggered");
          validation.handleSubmit();
          return false;
        }}
      >
        <ModalBody>
          <div className="mb-3">
            <Label htmlFor="device-field" className="form-label">
              {t("WhatsApp Profile")}
            </Label>
            <Input
              type="select"
              name="device_uuid"
              id="device-field"
              onChange={validation.handleChange}
              onBlur={validation.handleBlur}
              value={validation.values.device_uuid}
              invalid={
                validation.touched.device_uuid && validation.errors.device_uuid
              }
            >
              <option value="" disabled>
                {t("Select WhatsApp Profile")}
              </option>
              {devicesData?.data?.map((device) => (
                <option key={device.uuid} value={device.uuid}>
                  {device.name}
                </option>
              ))}
            </Input>
            {validation.touched.device_uuid &&
              validation.errors.device_uuid && (
                <FormFeedback type="invalid">
                  {validation.errors.device_uuid}
                </FormFeedback>
              )}
          </div>

          <div className="mb-3">
            <Nav tabs>
              <NavItem>
                <NavLink
                  className={activeTab === "manual" ? "active" : ""}
                  onClick={() => setActiveTab("manual")}
                >
                  {t("Manual Numbers")}
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  className={activeTab === "group" ? "active" : ""}
                  onClick={() => setActiveTab("group")}
                >
                  {t("Contact Groups")}
                </NavLink>
              </NavItem>
            </Nav>
            <TabContent activeTab={activeTab} className="mt-2">
              <TabPane tabId="manual">
                <div className="mb-3">
                  <Label htmlFor="numbers-field" className="form-label">
                    {t("Enter Contact Numbers")}
                  </Label>
                  <Input
                    type="textarea"
                    name="ids"
                    id="numbers-field"
                    placeholder={t("Enter comma-separated numbers")}
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    value={validation.values.ids}
                    invalid={validation.touched.ids && validation.errors.ids}
                  />
                  <small className="text-muted">
                    {t("Note: Please add Country code in number.")}
                  </small>
                  {validation.touched.ids && validation.errors.ids && (
                    <FormFeedback type="invalid">
                      {validation.errors.ids}
                    </FormFeedback>
                  )}
                </div>
              </TabPane>
              <TabPane tabId="group">
                <div className="mb-3">
                  <Label htmlFor="group-field" className="form-label">
                    {t("Contact Group")}
                  </Label>
                  <Input
                    type="select"
                    name="ids"
                    id="group-field"
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    value={validation.values.ids}
                    invalid={validation.touched.ids && validation.errors.ids}
                  >
                    <option value="" disabled>
                      {t("Select Group")}
                    </option>
                    {contactGroupsData?.data?.data?.map((group) => (
                      <option key={group.id} value={group.id}>
                        {group.name}
                      </option>
                    ))}
                  </Input>
                  {validation.touched.ids && validation.errors.ids && (
                    <FormFeedback type="invalid">
                      {validation.errors.ids}
                    </FormFeedback>
                  )}
                </div>
              </TabPane>
            </TabContent>
          </div>

          <Row>
            <Col>
              <div className="message-type-buttons mb-3">
                <button
                  type="button"
                  className={`btn ${
                    selectedMessageType === "text" ? "btn-primary" : "btn-light"
                  } me-2`}
                  onClick={() => {
                    setSelectedMessageType("text");
                    validation.setFieldValue("type_message", "text");
                    validation.validateForm();
                  }}
                >
                  {t("Text")}
                </button>
                <button
                  type="button"
                  className={`btn ${
                    selectedMessageType === "image"
                      ? "btn-primary"
                      : "btn-light"
                  } me-2`}
                  onClick={() => {
                    setSelectedMessageType("image");
                    validation.setFieldValue("type_message", "image");
                    validation.validateForm();
                  }}
                >
                  {t("Image")}
                </button>
                <button
                  type="button"
                  className={`btn ${
                    selectedMessageType === "video"
                      ? "btn-primary"
                      : "btn-light"
                  } me-2`}
                  onClick={() => {
                    setSelectedMessageType("video");
                    validation.setFieldValue("type_message", "video");
                    validation.validateForm();
                  }}
                >
                  {t("Video")}
                </button>
                <button
                  type="button"
                  className={`btn ${
                    selectedMessageType === "doc" ? "btn-primary" : "btn-light"
                  }`}
                  onClick={() => {
                    setSelectedMessageType("doc");
                    validation.setFieldValue("type_message", "doc");
                    validation.validateForm();
                  }}
                >
                  {t("Document")}
                </button>
              </div>
            </Col>
          </Row>

          {selectedMessageType === "text" ? (
            <div className="mb-3">
              <Label htmlFor="message-field" className="form-label">
                {t("Enter message")}
              </Label>
              <Input
                type="textarea"
                name="text_message"
                id="message-field"
                onChange={validation.handleChange}
                onBlur={validation.handleBlur}
                value={validation.values.text_message}
                invalid={
                  validation.touched.text_message &&
                  validation.errors.text_message
                }
              />
              {validation.touched.text_message &&
                validation.errors.text_message && (
                  <FormFeedback type="invalid">
                    {validation.errors.text_message}
                  </FormFeedback>
                )}
            </div>
          ) : (
            <div className="mb-3">
              <Label htmlFor="media-field" className="form-label">
                {t("Upload media file")}
              </Label>
              <FilePond
                files={files}
                onupdatefiles={(fileItems) => {
                  setFiles(fileItems);
                  // Re-validate form when files change
                  validation.validateForm();
                }}
                allowMultiple={false}
                maxFiles={1}
                name="media"
                labelIdle={t(
                  'Drag & Drop your files or <span class="filepond--label-action">Browse</span>'
                )}
                acceptedFileTypes={
                  selectedMessageType === "image"
                    ? ["image/*"]
                    : selectedMessageType === "video"
                    ? ["video/*"]
                    : [
                        "application/*",
                        ".pdf",
                        ".doc",
                        ".docx",
                        ".xls",
                        ".xlsx",
                      ]
                }
                className="filepond filepond-input-multiple"
              />

              {/* For non-text messages, also show a text field for caption */}
              <div className="mt-3">
                <Label htmlFor="caption-field" className="form-label">
                  {t("Caption (optional)")}
                </Label>
                <Input
                  type="textarea"
                  name="text_message"
                  id="caption-field"
                  placeholder={t("Add a caption...")}
                  onChange={validation.handleChange}
                  onBlur={validation.handleBlur}
                  value={validation.values.text_message}
                  invalid={
                    validation.touched.text_message &&
                    validation.errors.text_message
                  }
                />
                {validation.touched.text_message &&
                  validation.errors.text_message && (
                    <FormFeedback type="invalid">
                      {validation.errors.text_message}
                    </FormFeedback>
                  )}
              </div>
            </div>
          )}

          <Row>
            <Col md={6}>
              <div className="mb-3">
                <Label htmlFor="time-field" className="form-label">
                  {t("Time to send")}
                </Label>
                <Input
                  type="datetime-local"
                  name="time_to_send"
                  id="time-field"
                  onChange={(e) => {
                    if (!e.target.value) {
                      validation.setFieldValue("time_to_send", "");
                      return;
                    }

                    try {
                      // Format in YYYY-MM-DD HH:mm:ss
                      const formattedDate =
                        e.target.value.replace("T", " ") + ":00";
                      validation.setFieldValue("time_to_send", formattedDate);
                    } catch (error) {
                      console.error("Error formatting date:", error);
                      validation.setFieldValue("time_to_send", "");
                    }
                  }}
                  onBlur={validation.handleBlur}
                  value={
                    validation.values.time_to_send
                      ? validation.values.time_to_send.replace(" ", "T")
                      : ""
                  }
                />
                <small className="text-muted d-block">
                  {t(
                    "Leave empty to send immediately. Scheduled messages may be delivered with a slight delay (usually a few seconds) due to processing time."
                  )}
                </small>
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <Label htmlFor="timezone-field" className="form-label">
                  {t("Timezone")}
                </Label>
                <Input
                  type="select"
                  name="timezone"
                  id="timezone-field"
                  onChange={validation.handleChange}
                  onBlur={validation.handleBlur}
                  value={validation.values.timezone}
                >
                  {arabTimezones.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </Input>
              </div>
            </Col>
          </Row>
        </ModalBody>
        <div className="modal-footer">
          <div className="hstack gap-2 justify-content-end">
            <button type="button" className="btn btn-light" onClick={toggle}>
              {t("Close")}
            </button>
            <button
              type="submit"
              className="btn btn-success"
              disabled={createMessage.isPending}
            >
              {createMessage.isPending ? t("Sending...") : t("Send Message")}
            </button>
          </div>
        </div>
      </Form>
    </Modal>
  );
};

export default FormModel;

import React from "react";
import {
  Modal,
  ModalHeader,
  Form,
  ModalBody,
  Label,
  Input,
  FormFeedback,
} from "reactstrap";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useDeviceMutations } from "../../hooks/useDeviceMutations";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";

const FormModel = ({
  isOpen,
  toggle,
  selectedDevice = null,
  plan = null,
  showQrCode,
}) => {
  const { t } = useTranslation();
  const { createDevice, updateDevice } = useDeviceMutations(showQrCode);
  const isEdit = Boolean(selectedDevice);

  // Check if webhook is supported in the plan
  const hasWebhookSupport = plan?.data?.plan?.features?.some(
    (feature) => feature.key === "webhook_support" && feature.value === true
  );

  // validation
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: selectedDevice?.name || "",
      webhook_url: selectedDevice?.webhook_url || "",
      enable_notification_phone:
        selectedDevice?.enable_notification_phone || false,
    },
    validationSchema: Yup.object({
      name: Yup.string().required(t("Please Enter Device Name")),
      webhook_url: hasWebhookSupport
        ? Yup.string().url(t("Please enter a valid URL"))
        : Yup.string(),
      enable_notification_phone: Yup.boolean(),
    }),
    onSubmit: async (values) => {
      try {
        // Only include webhook_url if it's supported and has a value
        const submitData = {
          name: values.name,
          enable_notification_phone: values.enable_notification_phone,
          ...(hasWebhookSupport && values.webhook_url
            ? { webhook_url: values.webhook_url }
            : {}),
        };

        if (isEdit) {
          await updateDevice.mutateAsync({
            uuid: selectedDevice.uuid,
            data: submitData,
          });
        } else {
          await createDevice.mutateAsync(submitData);
        }
        validation.resetForm();
        toggle();
      } catch (error) {
        // Error is handled by the mutation
      }
    },
  });

  return (
    <Modal id="showModal" isOpen={isOpen} toggle={toggle} centered>
      <ModalHeader className="bg-light p-3" toggle={toggle}>
        {isEdit ? t("Edit Device") : t("Add Device")}
      </ModalHeader>
      <Form
        className="tablelist-form"
        onSubmit={(e) => {
          e.preventDefault();
          validation.handleSubmit();
          return false;
        }}
      >
        <ModalBody>
          <div className="mb-3">
            <Label htmlFor="name-field" className="form-label">
              {t("Device Name")}
            </Label>
            <Input
              name="name"
              id="name-field"
              className="form-control"
              placeholder={t("Enter Device Name")}
              type="text"
              onChange={validation.handleChange}
              onBlur={validation.handleBlur}
              value={validation.values.name}
              invalid={validation.touched.name && validation.errors.name}
            />
            {validation.touched.name && validation.errors.name && (
              <FormFeedback type="invalid">
                {validation.errors.name}
              </FormFeedback>
            )}
          </div>

          <div className="mb-3">
            <Label htmlFor="webhook-field" className="form-label">
              {t("Webhook URL")}{" "}
              {!hasWebhookSupport && (
                <span className="text-muted">
                  ({t("Upgrade your plan to enable webhook support")})
                </span>
              )}
            </Label>
            <Input
              name="webhook_url"
              id="webhook-field"
              className="form-control"
              placeholder={
                hasWebhookSupport
                  ? t("Enter Webhook URL")
                  : t("Webhook not available in current plan")
              }
              type="url"
              onChange={validation.handleChange}
              onBlur={validation.handleBlur}
              value={validation.values.webhook_url}
              invalid={
                validation.touched.webhook_url && validation.errors.webhook_url
              }
              disabled={!hasWebhookSupport}
            />
            {validation.touched.webhook_url &&
              validation.errors.webhook_url && (
                <FormFeedback type="invalid">
                  {validation.errors.webhook_url}
                </FormFeedback>
              )}
          </div>

          <div className="mb-3">
            <div className="form-check form-switch">
              <Input
                type="switch"
                role="switch"
                className="form-check-input"
                id="notification-field"
                name="enable_notification_phone"
                onChange={validation.handleChange}
                checked={validation.values.enable_notification_phone}
              />
              <Label className="form-check-label" htmlFor="notification-field">
                {t("Enable Phone Notifications")}
              </Label>
            </div>
          </div>
        </ModalBody>
        <div className="modal-footer">
          <div className="hstack gap-2 justify-content-end">
            <button type="button" className="btn btn-light" onClick={toggle}>
              {t("Close")}
            </button>
            <button
              type="submit"
              className="btn btn-success"
              disabled={createDevice.isPending || updateDevice.isPending}
            >
              {createDevice.isPending || updateDevice.isPending
                ? isEdit
                  ? t("Updating...")
                  : t("Adding...")
                : isEdit
                ? t("Update Device")
                : t("Add Device")}
            </button>
          </div>
        </div>
      </Form>
    </Modal>
  );
};

export default FormModel;

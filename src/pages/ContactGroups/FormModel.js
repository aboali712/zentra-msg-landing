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
import { useContactGroupMutations } from "../../hooks/useContactGroupMutations";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";

const FormModel = ({ isOpen, toggle, selectedGroup = null }) => {
  const { t } = useTranslation();
  const { createContactGroup, updateContactGroup } = useContactGroupMutations();
  const isEdit = Boolean(selectedGroup);

  // validation
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: selectedGroup?.name || "",
      status: selectedGroup?.status ?? true,
    },
    validationSchema: Yup.object({
      name: Yup.string().required(t("Please Enter Group Name")),
      status: Yup.boolean(),
    }),
    onSubmit: async (values) => {
      try {
        if (isEdit) {
          await updateContactGroup.mutateAsync({
            id: selectedGroup.id,
            data: values,
          });
        } else {
          await createContactGroup.mutateAsync(values);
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
        {isEdit ? t("Edit Contact Group") : t("Add Contact Group")}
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
              {t("Group Name")}
            </Label>
            <Input
              name="name"
              id="name-field"
              className="form-control"
              placeholder={t("Enter Group Name")}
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
            <div className="form-check form-switch">
              <Input
                type="switch"
                role="switch"
                className="form-check-input"
                id="status-field"
                name="status"
                onChange={validation.handleChange}
                checked={validation.values.status}
              />
              <Label className="form-check-label" htmlFor="status-field">
                {t("Active")}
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
              disabled={
                createContactGroup.isPending || updateContactGroup.isPending
              }
            >
              {createContactGroup.isPending || updateContactGroup.isPending
                ? isEdit
                  ? t("Updating...")
                  : t("Adding...")
                : isEdit
                ? t("Update Contact Group")
                : t("Add Contact Group")}
            </button>
          </div>
        </div>
      </Form>
    </Modal>
  );
};

export default FormModel;

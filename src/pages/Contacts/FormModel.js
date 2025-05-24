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
import { useContactsMutations } from "../../hooks/useContactsMutations";
import { useContactGroups } from "../../hooks/useContactGroups";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";

const FormModel = ({ isOpen, toggle, selectedContact = null }) => {
  const { t } = useTranslation();
  const { createContact, updateContact } = useContactsMutations();
  const { data: contactGroupsData } = useContactGroups(true);
  const isEdit = Boolean(selectedContact);

  // validation
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: selectedContact?.name || "",
      number: selectedContact?.number || "",
      group_id: selectedContact?.group_id || "",
      is_blocked: selectedContact?.is_blocked ?? false,
    },
    validationSchema: Yup.object({
      name: Yup.string(),
      number: Yup.string().required(t("Please Enter Phone Number")),
      group_id: Yup.number().required(t("Please Select a Group")),
      is_blocked: Yup.boolean(),
    }),
    onSubmit: async (values) => {
      try {
        if (isEdit) {
          await updateContact.mutateAsync({
            id: selectedContact.id,
            data: values,
          });
        } else {
          await createContact.mutateAsync({
            ...values,
            group_id: Number(values.group_id),
          });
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
        {isEdit ? t("Edit Contact") : t("Add Contact")}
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
              {t("Contact Name")}
            </Label>
            <Input
              name="name"
              id="name-field"
              className="form-control"
              placeholder={t("Enter Contact Name")}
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
            <Label htmlFor="number-field" className="form-label">
              {t("Phone Number")}
            </Label>
            <Input
              name="number"
              id="number-field"
              className="form-control"
              placeholder={t("Enter Phone Number")}
              type="text"
              onChange={validation.handleChange}
              onBlur={validation.handleBlur}
              value={validation.values.number}
              invalid={validation.touched.number && validation.errors.number}
            />
            {validation.touched.number && validation.errors.number && (
              <FormFeedback type="invalid">
                {validation.errors.number}
              </FormFeedback>
            )}
          </div>

          <div className="mb-3">
            <Label htmlFor="group-field" className="form-label">
              {t("Contact Group")}
            </Label>
            <Input
              type="select"
              name="group_id"
              id="group-field"
              className="form-control"
              onChange={validation.handleChange}
              onBlur={validation.handleBlur}
              value={validation.values.group_id}
              invalid={
                validation.touched.group_id && validation.errors.group_id
              }
            >
              <option value="">{t("Select Group")}</option>
              {contactGroupsData?.data?.data?.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </Input>
            {validation.touched.group_id && validation.errors.group_id && (
              <FormFeedback type="invalid">
                {validation.errors.group_id}
              </FormFeedback>
            )}
          </div>

          <div className="mb-3">
            <div className="form-check form-switch">
              <Input
                type="switch"
                role="switch"
                className="form-check-input"
                id="blocked-field"
                name="is_blocked"
                onChange={validation.handleChange}
                checked={validation.values.is_blocked}
              />
              <Label className="form-check-label" htmlFor="blocked-field">
                {t("Blocked")}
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
              disabled={createContact.isPending || updateContact.isPending}
            >
              {createContact.isPending || updateContact.isPending
                ? isEdit
                  ? t("Updating...")
                  : t("Adding...")
                : isEdit
                ? t("Update Contact")
                : t("Add Contact")}
            </button>
          </div>
        </div>
      </Form>
    </Modal>
  );
};

export default FormModel;

import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row,
  ButtonGroup,
  Button,
  Nav,
  NavItem,
  NavLink,
} from "reactstrap";
import BreadCrumb from "../../Components/Common/BreadCrumb";
import { useTranslation } from "react-i18next";
import { useContacts } from "../../hooks/useContacts";
import { useContactsMutations } from "../../hooks/useContactsMutations";
import Loader from "../../Components/Common/Loader";
import TableContainer from "../../Components/Common/TableContainer";
import { ToastContainer } from "react-toastify";
import FormModel from "./FormModel";
import { useContactGroups } from "../../hooks/useContactGroups";
import { Link } from "react-router-dom";
import classnames from "classnames";

const Contacts = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState(null);

  document.title = t("Contacts | Zentra");

  const { data: contactGroupsData, isLoading: isLoadingGroups } =
    useContactGroups(true);

  const toggleModal = () => {
    if (isModalOpen) {
      setSelectedContact(null);
    }
    setIsModalOpen(!isModalOpen);
  };

  const handleEditContact = (contact) => {
    setSelectedContact(contact);
    setIsModalOpen(true);
  };

  const { deleteContact } = useContactsMutations();

  const handleDelete = async (id, name) => {
    if (
      window.confirm(
        t(
          `Are you sure you want to delete contact "${name}"? This action cannot be undone.`
        )
      )
    ) {
      await deleteContact.mutateAsync(id);
    }
  };

  const {
    data: contactsData,
    isLoading: isLoadingContacts,
    error,
  } = useContacts(selectedGroupId, selectedStatus);

  const columns = [
    {
      header: t("ID"),
      accessorKey: "id",
      enableColumnFilter: false,
    },
    {
      header: t("Name"),
      accessorKey: "name",
      enableColumnFilter: false,
    },
    {
      header: t("Phone Number"),
      accessorKey: "number",
      enableColumnFilter: false,
    },
    {
      header: t("Group"),
      accessorKey: "group_id",
      enableColumnFilter: false,
      cell: (cell) => {
        const groupId = cell.getValue();
        const group = contactGroupsData?.data?.data?.find(
          (g) => g.id === groupId
        );
        return group?.name || "-";
      },
    },
    {
      header: t("Status"),
      accessorKey: "is_blocked",
      enableColumnFilter: false,
      cell: (cell) => {
        const isBlocked = cell.getValue();
        return (
          <span className={`badge bg-${isBlocked ? "danger" : "success"}`}>
            {isBlocked ? t("Blocked") : t("Active")}
          </span>
        );
      },
    },
    {
      header: t("Actions"),
      enableColumnFilter: false,
      cell: (cellProps) => {
        const contact = cellProps.row.original;
        return (
          <ul className="list-inline hstack gap-2 mb-0">
            <li className="list-inline-item">
              <Link
                to="#"
                className="text-primary d-inline-block"
                title={t("Edit Contact")}
                onClick={() => handleEditContact(contact)}
              >
                <i className="ri-pencil-fill align-bottom" />
              </Link>
            </li>
            <li className="list-inline-item">
              <Link
                to="#"
                className="text-danger d-inline-block"
                title={t("Delete Contact")}
                onClick={() => handleDelete(contact.id, contact.name)}
              >
                <i className="ri-delete-bin-2-line align-bottom" />
              </Link>
            </li>
          </ul>
        );
      },
    },
  ];

  if (isLoadingGroups) {
    return <Loader />;
  }

  if (!contactGroupsData?.data?.data?.length) {
    return (
      <div className="page-content">
        <Container fluid>
          <div className="alert alert-warning">
            {t("Please create a contact group first")}
          </div>
        </Container>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-content">
        <Container fluid>
          <div className="alert alert-danger">
            {t("Error loading contacts:")} {error.message}
          </div>
        </Container>
      </div>
    );
  }

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Contacts" pageTitle="Contacts" />
          <Row>
            <Col lg={12}>
              <Card id="contactList">
                <CardHeader className="border-0">
                  <Row className="align-items-center gy-3">
                    <div className="col-sm">
                      <h5 className="card-title mb-0">{t("Contacts")}</h5>
                    </div>

                    <div className="col-sm-auto">
                      <div className="d-flex gap-2 flex-wrap">
                        <button
                          type="button"
                          className="btn btn-success add-btn"
                          id="create-btn"
                          onClick={toggleModal}
                        >
                          <i className="ri-add-line align-bottom me-1"></i>{" "}
                          {t("Add Contact")}
                        </button>
                      </div>
                    </div>
                  </Row>
                </CardHeader>

                <CardBody className="pt-0">
                  <div className="d-flex align-items-center gap-2">
                    <Nav className="nav-tabs nav-tabs-custom nav-success">
                      <NavItem>
                        <NavLink
                          className={classnames({
                            active: !selectedStatus,
                          })}
                          onClick={() => setSelectedStatus(false)}
                          href="#"
                        >
                          <i className="ri-checkbox-circle-line me-1 align-bottom"></i>{" "}
                          {t("Active")}
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          className={classnames({
                            active: selectedStatus === true,
                          })}
                          onClick={() => setSelectedStatus(true)}
                          href="#"
                        >
                          <i className="ri-close-circle-line me-1 align-bottom"></i>{" "}
                          {t("Blocked")}
                        </NavLink>
                      </NavItem>
                    </Nav>

                    <select
                      className="form-select w-auto"
                      value={selectedGroupId || ""}
                      onChange={(e) =>
                        setSelectedGroupId(
                          e.target.value ? Number(e.target.value) : null
                        )
                      }
                    >
                      <option value="">{t("All Groups")}</option>
                      {contactGroupsData?.data?.data?.map((group) => (
                        <option key={group.id} value={group.id}>
                          {group.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {isLoadingContacts ? (
                    <Loader />
                  ) : (
                    contactsData?.data && (
                      <TableContainer
                        columns={columns}
                        data={contactsData.data?.data || []}
                        isGlobalFilter={true}
                        isDeviceListFilter={false}
                        customPageSize={10}
                        divClass="table-responsive table-card mb-1"
                        tableClass="align-middle table-nowrap"
                        theadClass="table-light text-muted"
                        SearchPlaceholder={t("Search for contacts...")}
                      />
                    )
                  )}
                  <FormModel
                    isOpen={isModalOpen}
                    toggle={toggleModal}
                    selectedContact={selectedContact}
                  />
                  <ToastContainer closeButton={false} limit={1} />
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Contacts;

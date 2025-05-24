import React, { useState, useMemo } from "react";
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
import { Link } from "react-router-dom";
import BreadCrumb from "../../Components/Common/BreadCrumb";
import { useTranslation } from "react-i18next";
import { useContactGroups } from "../../hooks/useContactGroups";
import { useContactGroupMutations } from "../../hooks/useContactGroupMutations";
import Loader from "../../Components/Common/Loader";
import TableContainer from "../../Components/Common/TableContainer";
import { ToastContainer } from "react-toastify";
import FormModel from "./FormModel";
import classnames from "classnames";

const ContactGroups = () => {
  const { t } = useTranslation();
  document.title = t("Contact Groups | Zentra");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);

  const toggleModal = () => {
    if (isModalOpen) {
      setSelectedGroup(null);
    }
    setIsModalOpen(!isModalOpen);
  };

  const handleEditGroup = (group) => {
    setSelectedGroup(group);
    setIsModalOpen(true);
  };

  const { deleteContactGroup } = useContactGroupMutations();

  const handleDelete = async (id, name) => {
    if (
      window.confirm(
        t(
          `Are you sure you want to delete group "${name}"? This action cannot be undone.`
        )
      )
    ) {
      await deleteContactGroup.mutateAsync(id);
    }
  };

  const {
    data: contactGroupsData,
    isLoading,
    error,
  } = useContactGroups(selectedStatus);

  const filteredData = useMemo(() => {
    if (!contactGroupsData?.data?.data) return [];
    return contactGroupsData.data.data;
  }, [contactGroupsData]);

  const columns = useMemo(
    () => [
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
        header: t("Status"),
        accessorKey: "status",
        enableColumnFilter: false,
        cell: (cell) => {
          const status = cell.getValue();
          return (
            <span className={`badge bg-${status ? "success" : "danger"}`}>
              {status ? t("Active") : t("Inactive")}
            </span>
          );
        },
      },
      {
        header: t("Actions"),
        enableColumnFilter: false,
        cell: (cellProps) => {
          const group = cellProps.row.original;
          return (
            <ul className="list-inline hstack gap-2 mb-0">
              <li className="list-inline-item">
                <Link
                  to="#"
                  className="text-primary d-inline-block"
                  title={t("Edit Group")}
                  onClick={() => handleEditGroup(group)}
                >
                  <i className="ri-pencil-fill fs-16"></i>
                </Link>
              </li>
              <li className="list-inline-item">
                <Link
                  to="#"
                  className="text-danger d-inline-block"
                  title={t("Delete Group")}
                  onClick={() => handleDelete(group.id, group.name)}
                >
                  <i className="ri-delete-bin-5-fill fs-16"></i>
                </Link>
              </li>
            </ul>
          );
        },
      },
    ],
    []
  );

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="page-content">
        <Container fluid>
          <div className="alert alert-danger">
            {t("Error loading contact groups:")} {error.message}
          </div>
        </Container>
      </div>
    );
  }

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Contact Groups" pageTitle="Contacts" />
          <Row>
            <Col lg={12}>
              <Card id="contactGroupList">
                <CardHeader className="border-0">
                  <Row className="align-items-center gy-3">
                    <div className="col-sm">
                      <h5 className="card-title mb-0">{t("Contact Groups")}</h5>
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
                          {t("Add Contact Group")}
                        </button>
                      </div>
                    </div>
                  </Row>
                </CardHeader>

                <CardBody className="pt-0">
                  <Nav className="nav-tabs nav-tabs-custom nav-success">
                    <NavItem>
                      <NavLink
                        className={classnames({
                          active: selectedStatus === null,
                        })}
                        onClick={() => setSelectedStatus(null)}
                        href="#"
                      >
                        <i className="ri-list-check me-1 align-bottom"></i>{" "}
                        {t("All")}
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
                        <i className="ri-checkbox-circle-line me-1 align-bottom"></i>{" "}
                        {t("Active")}
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink
                        className={classnames({
                          active: selectedStatus === false,
                        })}
                        onClick={() => setSelectedStatus(false)}
                        href="#"
                      >
                        <i className="ri-close-circle-line me-1 align-bottom"></i>{" "}
                        {t("Inactive")}
                      </NavLink>
                    </NavItem>
                  </Nav>
                  {contactGroupsData?.data && (
                    <TableContainer
                      columns={columns}
                      data={filteredData}
                      isGlobalFilter={true}
                      isDeviceListFilter={false}
                      customPageSize={10}
                      divClass="table-responsive table-card mb-1"
                      tableClass="align-middle table-nowrap"
                      theadClass="table-light text-muted"
                      SearchPlaceholder={t("Search for contact groups...")}
                    />
                  )}
                  <FormModel
                    isOpen={isModalOpen}
                    toggle={toggleModal}
                    selectedGroup={selectedGroup}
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

export default ContactGroups;

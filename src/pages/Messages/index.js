import React, { useState, useMemo } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import BreadCrumb from "../../Components/Common/BreadCrumb";
import { useTranslation } from "react-i18next";
import FormModel from "./FormModel";
import { ToastContainer } from "react-toastify";
import SimpleTableContainer from "../../Components/Common/SimpleTableContainer";
import { useMessages } from "../../hooks/useMessages";

const Messages = () => {
  const { t } = useTranslation();

  document.title = t("Messages | Zentra");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);

  const {
    data: messagesData,
    isLoading,
    error,
    currentPage,
    totalPages,
    setPagination,
    filters,
    setFilters,
  } = useMessages();

  console.log(messagesData);

  const toggleModal = () => {
    if (isModalOpen) {
      setSelectedGroup(null);
    }
    setIsModalOpen(!isModalOpen);
  };

  const handlePageChange = (newPage) => {
    setPagination((prev) => ({
      ...prev,
      page: newPage,
    }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Reset to first page when filters change
    setPagination((prev) => ({
      ...prev,
      page: 1,
    }));
  };

  const columns = useMemo(
    () => [
      {
        header: t("ID"),
        accessorKey: "id",
        cell: (cell) => <div className="text-center">{cell.getValue()}</div>,
      },
      {
        header: t("Message"),
        accessorKey: "text_message",
        cell: (cell) => {
          const text = cell.getValue();
          return <div className="text-center text-truncate">{text}</div>;
        },
      },
      {
        header: t("Type"),
        accessorKey: "type_message",
        cell: (cell) => {
          const type = cell.getValue();
          return <div className="text-center text-capitalize">{type}</div>;
        },
      },
      {
        header: t("Device Name"),
        accessorKey: "device.name",
        cell: (cell) => {
          const device = cell.row.original.device;
          return (
            <div className="text-center">{device ? device.name : "-"}</div>
          );
        },
      },
      {
        header: t("Type Contact"),
        accessorKey: "type_contact",
        cell: (cell) => {
          const type = cell.getValue();
          return <div className="text-center text-capitalize">{type}</div>;
        },
      },
      {
        header: t("Recipients"),
        accessorKey: "ids",
        cell: (cell) => {
          const ids = cell.getValue();
          const typeContact = cell.row.original.type_contact;

          if (!ids || ids.length === 0) {
            return <div className="text-center">-</div>;
          }

          // Helper function to format phone numbers
          const formatPhoneNumber = (number) => {
            // Remove any non-digit characters and format
            const cleaned = number.replace(/\D/g, "");
            if (cleaned.length >= 10) {
              // Format as +XX XXX XXX XXXX or similar
              return `+${cleaned.slice(0, -10)} ${cleaned.slice(
                -10,
                -7
              )} ${cleaned.slice(-7, -4)} ${cleaned.slice(-4)}`;
            }
            return number;
          };

          return (
            <div className="text-center">
              {typeContact === "group" ? (
                // Group display
                <div className="d-flex flex-column align-items-center gap-1">
                  <div className="d-flex align-items-center gap-1">
                    <i className="ri-group-line text-primary"></i>
                  </div>
                  <div className="d-flex flex-wrap gap-1 justify-content-center">
                    {ids.map((id, index) => (
                      <span
                        key={index}
                        className="badge bg-light text-dark border"
                        style={{ fontSize: "0.75rem" }}
                      >
                        ID: {id}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                // Numbers display
                <div className="d-flex flex-column align-items-center gap-1">
                  <div className="d-flex align-items-center gap-1">
                    <i className="ri-phone-line text-success"></i>
                    <span className="">{ids.length}</span>
                  </div>
                  <div className="d-flex flex-column gap-1">
                    {ids.slice(0, 3).map((number, index) => (
                      <span
                        key={index}
                        className="badge bg-light text-dark border d-flex align-items-center gap-1"
                        style={{ fontSize: "0.75rem", fontFamily: "monospace" }}
                      >
                        {formatPhoneNumber(number)}
                      </span>
                    ))}
                    {ids.length > 3 && (
                      <span
                        className="badge bg-secondary-subtle text-secondary"
                        style={{ fontSize: "0.7rem" }}
                        title={`Additional numbers: ${ids.slice(3).join(", ")}`}
                      >
                        +{ids.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        },
      },
      {
        header: t("Media"),
        accessorKey: "media_url",
        cell: (cell) => {
          const mediaUrl = cell.getValue();
          const type = cell.row.original.type_message;

          if (!mediaUrl) return <div className="text-center">-</div>;

          const fullUrl = process.env.REACT_APP_API_IMG_URL + mediaUrl;

          return (
            <div className="text-center">
              {(() => {
                switch (type) {
                  case "image":
                    return (
                      <img
                        src={fullUrl}
                        alt="Media"
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                          borderRadius: "5px",
                        }}
                      />
                    );
                  case "doc":
                    return (
                      <a
                        href={fullUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="ri-file-pdf-line ri-2x text-danger"></i>
                      </a>
                    );
                  case "video":
                    return (
                      <a
                        href={fullUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="ri-video-line ri-2x text-primary"></i>
                      </a>
                    );
                  default:
                    return (
                      <a
                        href={fullUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="ri-file-line ri-2x"></i>
                      </a>
                    );
                }
              })()}
            </div>
          );
        },
      },
      {
        header: t("Status"),
        accessorKey: "status",
        cell: (cell) => {
          const status = cell.getValue();
          return (
            <div className="text-center">
              <span
                className={`badge bg-${
                  status === "pending"
                    ? "warning"
                    : status === "completed"
                    ? "success"
                    : status === "failed"
                    ? "danger"
                    : "secondary"
                }`}
              >
                {status}
              </span>
            </div>
          );
        },
      },
      {
        header: t("Time to Send"),
        accessorKey: "time_to_send",
        cell: (cell) => {
          const time = cell.getValue();
          return (
            <div className="text-center">
              {time ? new Date(time).toLocaleString() : "-"}
            </div>
          );
        },
      },
      {
        header: t("Device Time Zone"),
        accessorKey: "device_time_zone",
        cell: (cell) => <div className="text-center">{cell.getValue()}</div>,
      },
    ],
    [t]
  );

  if (isLoading) {
    return <div className="text-center">Loading...</div>;
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        {t("Error loading messages:")} {error.message}
      </div>
    );
  }

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="Messages" pageTitle="Communication" />
          <Row>
            <Col lg={12}>
              <Card id="messagesList">
                <CardHeader className="border-0">
                  <Row className="align-items-center gy-3">
                    <div className="col-sm">
                      <h5 className="card-title mb-0">{t("Messages")}</h5>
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
                          {t("Add Message")}
                        </button>
                      </div>
                    </div>
                  </Row>
                </CardHeader>

                <CardBody className="pt-0">
                  {messagesData?.data && (
                    <SimpleTableContainer
                      columns={columns}
                      data={messagesData.data.data || []}
                      isGlobalFilter={true}
                      divClass="table-responsive table-card mb-1"
                      tableClass="align-middle table-nowrap"
                      theadClass="table-light text-muted text-center"
                      SearchPlaceholder={t("Search for messages...")}
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                      customFilters={
                        <Row className="mb-0">
                          <Col sm={3}>
                            <FormGroup className="mb-0">
                              <Label for="type_message">{t("Type")}</Label>
                              <Input
                                type="select"
                                name="type_message"
                                id="type_message"
                                value={filters.type_message}
                                onChange={handleFilterChange}
                                className="form-control form-control-sm"
                              >
                                <option value="">{t("All Types")}</option>
                                <option value="text">{t("Text")}</option>
                                <option value="image">{t("Image")}</option>
                                <option value="video">{t("Video")}</option>
                                <option value="doc">{t("Document")}</option>
                              </Input>
                            </FormGroup>
                          </Col>
                          <Col sm={3}>
                            <FormGroup className="mb-0">
                              <Label for="isScheduled">{t("Scheduled")}</Label>
                              <Input
                                type="select"
                                name="isScheduled"
                                id="isScheduled"
                                value={filters.isScheduled}
                                onChange={handleFilterChange}
                                className="form-control form-control-sm"
                              >
                                <option value="">{t("All")}</option>
                                <option value="true">{t("Scheduled")}</option>
                                <option value="false">
                                  {t("Not Scheduled")}
                                </option>
                              </Input>
                            </FormGroup>
                          </Col>
                          <Col sm={3}>
                            <FormGroup className="mb-0">
                              <Label for="messagestatus">{t("Status")}</Label>
                              <Input
                                type="select"
                                name="status"
                                id="messagestatus"
                                value={filters.status}
                                onChange={handleFilterChange}
                                className="form-control form-control-sm"
                              >
                                <option value="">{t("All Status")}</option>
                                <option value="pending">{t("Pending")}</option>
                                <option value="completed">
                                  {t("Completed")}
                                </option>
                                <option value="failed">{t("Failed")}</option>
                              </Input>
                            </FormGroup>
                          </Col>
                        </Row>
                      }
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

export default Messages;

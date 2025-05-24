import React, { useState, useMemo } from "react";
import { Card, CardBody, Col, Container, CardHeader, Row } from "reactstrap";
import { Link } from "react-router-dom";
import BreadCrumb from "../../Components/Common/BreadCrumb";
import { useDevices } from "../../hooks/useDevices";
import { useDeviceMutations } from "../../hooks/useDeviceMutations";
import Loader from "../../Components/Common/Loader";
import TableContainer from "../../Components/Common/TableContainer";
import { ToastContainer } from "react-toastify";
import FormModel from "./FormModel";
import QRCodeModal from "./QRCodeModal";
import { useSubscription } from "../../hooks/useSubscription";
import { useTranslation } from "react-i18next";

const WhatsappProfile = () => {
  const { t } = useTranslation();
  document.title = t("WhatsApp Profile | Zentra");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [qrModalData, setQrModalData] = useState({
    isOpen: false,
    qrCode: null,
    deviceName: "",
    deviceUuid: null,
  });

  const toggleModal = () => {
    if (isModalOpen) {
      setSelectedDevice(null);
    }
    setIsModalOpen(!isModalOpen);
  };

  const toggleQrModal = () => {
    setQrModalData((prev) => ({ ...prev, isOpen: !prev.isOpen }));
  };

  const handleEditDevice = (device) => {
    setSelectedDevice(device);
    setIsModalOpen(true);
  };

  // Function to show QR code modal
  const showQrCode = (qrCode, deviceName, deviceUuid) => {
    setQrModalData({
      isOpen: true,
      qrCode,
      deviceName,
      deviceUuid,
    });
  };

  const {
    data: myplan,
    isLoading: myplanLoading,
    error: myplanError,
  } = useSubscription();

  const { data: devicesData, isLoading, error } = useDevices();

  const { logoutDevice, reconnectDevice, deleteDevice } =
    useDeviceMutations(showQrCode);

  const handleDisconnect = async (uuid) => {
    if (window.confirm(t("Are you sure you want to disconnect this device?"))) {
      await logoutDevice.mutateAsync(uuid);
    }
  };

  const handleReconnect = async (uuid) => {
    if (window.confirm(t("Are you sure you want to reconnect this device?"))) {
      await reconnectDevice.mutateAsync(uuid);
    }
  };

  const handleDelete = async (uuid, deviceName) => {
    if (
      window.confirm(
        t(
          'Are you sure you want to delete device "${deviceName}"? This action cannot be undone.'
        )
      )
    ) {
      await deleteDevice.mutateAsync(uuid);
    }
  };

  const columns = useMemo(
    () => [
      {
        header: t("UUID"),
        accessorKey: "uuid",
        enableColumnFilter: false,
      },
      {
        header: t("Device Name"),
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
            <span
              className={`badge bg-${
                status === "pending"
                  ? "warning"
                  : status === "connected"
                  ? "success"
                  : status === "disconnected"
                  ? "danger"
                  : "secondary"
              }`}
            >
              {status}
            </span>
          );
        },
      },

      {
        header: t("Webhook URL"),
        accessorKey: "webhook_url",
        enableColumnFilter: false,
        cell: (cell) => {
          const webhookUrl = cell.getValue();
          return (
            <span className="text-truncate">
              {webhookUrl ? webhookUrl : "_"}
            </span>
          );
        },
      },
      {
        header: t("Actions"),
        enableColumnFilter: false,
        cell: (cellProps) => {
          const device = cellProps.row.original;
          return (
            <ul className="list-inline hstack gap-2 mb-0">
              <li className="list-inline-item">
                <Link
                  to="#"
                  className="text-primary d-inline-block"
                  title={t("Edit Device")}
                  onClick={() => handleEditDevice(device)}
                >
                  <i className="ri-pencil-fill fs-16"></i>
                </Link>
              </li>
              {device.status === "connected" && (
                <li className="list-inline-item">
                  <Link
                    to="#"
                    className="text-danger d-inline-block"
                    title={t("Disconnect Device")}
                    onClick={() => handleDisconnect(device.uuid)}
                  >
                    <i className="ri-logout-box-r-line fs-16"></i>
                  </Link>
                </li>
              )}
              {device.status === "disconnected" && (
                <li className="list-inline-item">
                  <Link
                    to="#"
                    className="text-success d-inline-block"
                    title={t("Reconnect Device")}
                    onClick={() => handleReconnect(device.uuid)}
                  >
                    <i className="ri-refresh-line fs-16"></i>
                  </Link>
                </li>
              )}
              {device.status === "pending" && (
                <li className="list-inline-item">
                  <Link
                    to="#"
                    className="text-primary d-inline-block"
                    title={t("Scan QR Code")}
                    onClick={() =>
                      showQrCode(device.qr, device.name, device.uuid)
                    }
                  >
                    <i className="ri-qr-code-line fs-16"></i>
                  </Link>
                </li>
              )}
              <li className="list-inline-item">
                <Link
                  to="#"
                  className="text-danger d-inline-block"
                  title={t("Delete Device")}
                  onClick={() => handleDelete(device.uuid, device.name)}
                >
                  <i className="ri-delete-bin-5-fill fs-16"></i>
                </Link>
              </li>
            </ul>
          );
        },
      },
    ],
    [
      handleEditDevice,
      showQrCode,
      handleDisconnect,
      handleReconnect,
      handleDelete,
    ]
  );

  if (isLoading || myplanLoading) {
    return <Loader />;
  }

  if (error || myplanError) {
    return (
      <div className="page-content">
        <Container fluid>
          <div className="alert alert-danger">
            {t("Error loading devices:")} {error.message}
          </div>
        </Container>
      </div>
    );
  }

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid>
          <BreadCrumb title="WhatsApp Profile" pageTitle="WhatsApp" />
          <Row>
            <Col lg={12}>
              <Card id="deviceList">
                <CardHeader className="border-0">
                  <Row className="align-items-center gy-3">
                    <div className="col-sm">
                      <h5 className="card-title mb-0">{t("Devices")}</h5>
                    </div>
                    <div className="col-sm-auto">
                      <div className="d-flex gap-1 flex-wrap">
                        <button
                          type="button"
                          className="btn btn-success add-btn"
                          id="create-btn"
                          onClick={toggleModal}
                        >
                          <i className="ri-add-line align-bottom me-1"></i>{" "}
                          {t("Add Device")}
                        </button>
                      </div>
                    </div>
                  </Row>
                </CardHeader>

                <CardBody className="pt-0">
                  {devicesData?.data && (
                    <TableContainer
                      columns={columns}
                      data={devicesData.data || []}
                      isGlobalFilter={true}
                      isDeviceListFilter={false}
                      customPageSize={10}
                      divClass="table-responsive table-card mb-1"
                      tableClass="align-middle table-nowrap"
                      theadClass="table-light text-muted"
                      SearchPlaceholder={t("Search for devices...")}
                    />
                  )}
                  <FormModel
                    isOpen={isModalOpen}
                    toggle={toggleModal}
                    selectedDevice={selectedDevice}
                    plan={myplan}
                    showQrCode={showQrCode}
                  />
                  <QRCodeModal
                    isOpen={qrModalData.isOpen}
                    toggle={toggleQrModal}
                    qrCode={qrModalData.qrCode}
                    deviceName={qrModalData.deviceName}
                    deviceUuid={qrModalData.deviceUuid}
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

export default WhatsappProfile;

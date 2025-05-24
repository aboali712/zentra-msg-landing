import React, { useEffect, useState } from "react";
import { Modal, ModalHeader, ModalBody, Row, Col } from "reactstrap";
import { QRCodeSVG } from "qrcode.react";
import { deviceService } from "../../services/devices";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

const QRCodeModal = ({
  isOpen,
  toggle,
  qrCode: initialQrCode,
  deviceName,
  deviceUuid,
}) => {
  const [qrCode, setQrCode] = useState(initialQrCode);
  const [isLoading, setIsLoading] = useState(false);
  const queryClient = useQueryClient();
  const { i18n, t } = useTranslation();

  useEffect(() => {
    let intervalId;

    const checkDeviceStatus = async () => {
      try {
        setIsLoading(true);
        const response = await deviceService.getDeviceByUuid(deviceUuid);
        console.log("Device status check:", response);

        // Update the devices cache with the new device data
        queryClient.setQueryData(["devices", i18n.language], (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            data: oldData.data.map((device) =>
              device.uuid === deviceUuid ? response.data : device
            ),
          };
        });

        if (response.data.status === "connected") {
          // If device is connected, clear interval and close modal
          clearInterval(intervalId);
          toggle();
        } else if (response.data.qr) {
          // Update QR code if a new one is provided
          if (response.data.qr !== qrCode) {
            setQrCode(response.data.qr);
          }
        }
      } catch (error) {
        console.error("Error checking device status:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isOpen && deviceUuid) {
      // Initial check
      checkDeviceStatus();
      // Set up polling every 5 seconds
      intervalId = setInterval(checkDeviceStatus, 5000);
    }

    // Cleanup interval on modal close or component unmount
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isOpen, deviceUuid, qrCode, toggle, queryClient, i18n.language]);

  return (
    <Modal isOpen={isOpen} toggle={toggle} centered size="lg">
      <ModalHeader className="bg-light p-3" toggle={toggle}>
        {t("Scan QR Code for")} {deviceName}
      </ModalHeader>
      <ModalBody className="p-4">
        <Row className="align-items-center">
          <Col md={6} className="text-center mb-3 mb-md-0">
            {qrCode ? (
              <div>
                <QRCodeSVG
                  value={qrCode}
                  size={256}
                  level="H"
                  marginSize={1}
                  className="mx-auto"
                />
                <p className="text-muted mt-2">
                  {t("Scan this QR code with your WhatsApp mobile app")}
                </p>
              </div>
            ) : (
              <div className="text-muted">{t("No QR code available")}</div>
            )}
          </Col>
          <Col md={6}>
            <div className="guide-section">
              <h5 className="mb-3">{t("How to Connect WhatsApp")}</h5>
              <div
                className="video-container"
                style={{
                  position: "relative",
                  paddingBottom: "56.25%",
                  height: 0,
                }}
              >
                <video
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    borderRadius: "8px",
                  }}
                  autoPlay
                  playsInline
                  muted
                  loop
                >
                  <source src="/whatapp-guide.mp4" type="video/mp4" />
                  {t("Your browser does not support the video tag.")}
                </video>
              </div>
              <div className="mt-3">
                <ol className="text-muted small ps-3 mb-0">
                  <li>{t("Open WhatsApp on your phone")}</li>
                  <li>{t("Tap Menu or Settings and select Linked Devices")}</li>
                  <li>
                    {t(
                      "Point your phone to this screen to capture the QR code"
                    )}
                  </li>
                </ol>
              </div>
            </div>
          </Col>
        </Row>
      </ModalBody>
    </Modal>
  );
};

export default QRCodeModal;

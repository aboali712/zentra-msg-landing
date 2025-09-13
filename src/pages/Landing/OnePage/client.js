import React, { useEffect, useRef } from "react";

import { Col, Container, Row } from "reactstrap";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Images
import client1 from "../../../assets/images/clients/client1.jpeg";
import client2 from "../../../assets/images/clients/client2.jpeg";
import client3 from "../../../assets/images/clients/client3.jpeg";
import client4 from "../../../assets/images/clients/client4.jpeg";
import client5 from "../../../assets/images/clients/client5.jpeg";
import client6 from "../../../assets/images/clients/client6.jpeg";
import { useTranslation } from "react-i18next";
import useLangDirection from "../../../hooks/useLangDirection";

const Client = () => {
  const { t } = useTranslation();
  const { direction, currentLang } = useLangDirection();
  const swiperRef = useRef(null);

  useEffect(() => {
    // Force Swiper to update when language changes
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.changeLanguageDirection(direction);
      swiperRef.current.swiper.update();
    }
  }, [currentLang]);

  return (
    <React.Fragment>
      <div className="">
        <Container>
          <Row>
            <Col lg={12}>
              <div className="text-center mt-5">
                <h5 className="fs-20">
                  {t("The trusted choice")}{" "}
                  <span className="text-primary text-decoration-underline">
                    {t("of")}
                  </span>{" "}
                  {t("leading brands and businesses")}
                </h5>
                <Swiper
                  dir={direction}
                  ref={swiperRef}
                  key={currentLang}
                  slidesPerView={4}
                  spaceBetween={30}
                  pagination={false}
                  breakpoints={{
                    576: {
                      slidesPerView: 2,
                    },
                    768: {
                      slidesPerView: 3,
                    },
                    1024: {
                      slidesPerView: 4,
                    },
                  }}
                  loop={true}
                  autoplay={{ delay: 1000, disableOnInteraction: false }}
                  modules={[Pagination, Autoplay]}
                  className="mySwiper swiper trusted-client-slider mt-sm-5 mt-4 mb-sm-5 mb-4"
                >
                  <SwiperSlide>
                    <div className="client-images">
                      <img
                        src={client1}
                        alt="client-img"
                        className="mx-auto img-fluid d-block"
                      />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="client-images">
                      <img
                        src={client2}
                        alt="client-img"
                        className="mx-auto img-fluid d-block"
                      />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="client-images">
                      <img
                        src={client3}
                        alt="client-img"
                        className="mx-auto img-fluid d-block"
                      />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="client-images">
                      <img
                        src={client4}
                        alt="client-img"
                        className="mx-auto img-fluid d-block"
                      />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="client-images">
                      <img
                        src={client5}
                        alt="client-img"
                        className="mx-auto img-fluid d-block"
                      />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="client-images">
                      <img
                        src={client6}
                        alt="client-img"
                        className="mx-auto img-fluid d-block"
                      />
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Client;

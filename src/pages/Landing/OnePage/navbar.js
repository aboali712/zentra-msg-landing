import React, { useState, useEffect } from "react";
import { Collapse, Container, NavbarToggler, NavLink } from "reactstrap";
import Scrollspy from "react-scrollspy";
import { Link } from "react-router-dom";

// Import Images
import logodark from "../../../assets/images/zentra_logo_high_quality.png";
import logolight from "../../../assets/images/logo-light.png";
import LanguageDropdown from "../../../Components/Common/LanguageDropdown";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const [isOpenMenu, setisOpenMenu] = useState(false);
  const [navClass, setnavClass] = useState("");
  const { t } = useTranslation();

  const toggle = () => setisOpenMenu(!isOpenMenu);

  useEffect(() => {
    window.addEventListener("scroll", scrollNavigation, true);
  });

  const [activeLink, setActiveLink] = useState();

  useEffect(() => {
    const activation = (event) => {
      const target = event.target;
      if (target) {
        target.classList.add("active");
        setActiveLink(target);
        if (activeLink && activeLink !== target) {
          activeLink.classList.remove("active");
        }
      }
    };
    const defaultLink = document.querySelector(".navbar li a.active");
    if (defaultLink) {
      defaultLink?.classList.add("active");
      setActiveLink(defaultLink);
    }
    const links = document.querySelectorAll(".navbar a");
    links.forEach((link) => {
      link.addEventListener("click", activation);
    });
    return () => {
      links.forEach((link) => {
        link.removeEventListener("click", activation);
      });
    };
  }, [activeLink]);

  function scrollNavigation() {
    var scrollup = document.documentElement.scrollTop;
    if (scrollup > 50) {
      setnavClass("is-sticky");
    } else {
      setnavClass("");
    }
  }

  return (
    <React.Fragment>
      <nav
        className={
          "navbar navbar-expand-lg navbar-landing fixed-top " + navClass
        }
        id="navbar"
      >
        <Container>
          <Link className="navbar-brand" to="/index">
            <img
              src={logodark}
              className="card-logo card-logo-dark"
              alt="logo dark"
              height="60"
            />
            <img
              src={logolight}
              className="card-logo card-logo-light"
              alt="logo light"
              height="60"
            />
          </Link>

          <NavbarToggler
            className="navbar-toggler py-0 fs-20 text-body"
            onClick={toggle}
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="mdi mdi-menu"></i>
          </NavbarToggler>

          <Collapse
            isOpen={isOpenMenu}
            className="navbar-collapse"
            id="navbarSupportedContent"
          >
            <Scrollspy
              offset={-18}
              items={[
                "hero",
                "blog",
                "explanations",
                "services",
                "plans",
                "contact",
              ]}
              currentClassName="active"
              className="navbar-nav mx-auto mt-2 mt-lg-0"
              id="navbar-example"
            >
              <li className="nav-item">
                <NavLink className="fs-14 active" href="#hero">
                  {t("home")}
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="fs-14" href="#services">
                  {t("services")}
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="fs-14" href="#plans">
                  {t("plans")}
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  target="_blank"
                  className="fs-14"
                  href="https://blog.zentramsg.com"
                >
                  {t("blog")}
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  target="_blank"
                  className="fs-14"
                  href="https://doc.zentramsg.com"
                >
                  {t("explanations")}
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="fs-14" href="#contact">
                  {t("contact")}
                </NavLink>
              </li>
            </Scrollspy>

            <div className="d-flex align-items-center gap-2">
              <LanguageDropdown />
              <Link
                target="_blank"
                to="https://zentra-msg-one.vercel.app/login"
                className="btn btn-link fw-medium text-decoration-none text-body"
              >
                {t("sign_in")}
              </Link>
              <Link
                target="_blank"
                to="https://zentra-msg-one.vercel.app/signup"
                className="btn"
                style={{ backgroundColor: "#199F74", color: "white" }}
              >
                {t("sign_up")}
              </Link>
            </div>
          </Collapse>
        </Container>
      </nav>
    </React.Fragment>
  );
};

export default Navbar;

/* eslint-disable @next/next/no-img-element */
import React from "react";
import { useRouter } from "next/router";
import Split from "../../Split";
import Link from "next/link";
import appData from "../../../data/app.json";
import navigation, { isCurrent } from "../../../data/navigation";
import handleFullScreenNavbar from "../../../common/handleFullScreenNavbar";

const NavbarFullMenu = ({ theme }) => {
  const router = useRouter();

  React.useEffect(() => {
    handleFullScreenNavbar();
  }, []);
  return (
    <>
      <div
        id="navi"
        className={`topnav ${theme ? (theme === "light" ? "light" : "") : ""}`}
      >
        <div className="container-fluid">
          <div className="logo">
            <Link href="/">
              <a className="d-flex">
                {theme ? (
                  theme === "light" ? (
                    <img src={`${appData.darkLogo}`} alt="WeMaAd" />
                  ) : (
                    <img src={`${appData.lightLogo}`} alt="WeMaAd" />
                  )
                ) : (
                  <img src={`${appData.lightLogo}`} alt="WeMaAd" />
                )}
                <h3>WeMaAd</h3>
              </a>
            </Link>
          </div>
          <div className="menu-icon">
            <span className="icon">
              <i></i>
              <i></i>
            </span>
            <Split>
              <span className="text" data-splitting>
                <span className="menu-text">Menu</span>
              </span>
            </Split>
          </div>
        </div>
      </div>

      <div className="hamenu">
        <div className="container">
          <div className="row">
            <div className="col-lg-9 col-md-8">
              <div className="menu-links">
                <ul className="main-menu">
                  {navigation.map((item, index) => {
                    const active = isCurrent(router.asPath, item.href);
                    const number = String(index + 1).padStart(2, "0");
                    return (
                      <li
                        key={item.href}
                        className={item.cta ? "menu-cta-item" : undefined}
                      >
                        <div className="o-hidden">
                          <Link href={item.href}>
                            <a
                              className={`link${item.cta ? " menu-cta" : ""}${
                                active ? " active" : ""
                              }`}
                              aria-current={active ? "page" : undefined}
                            >
                              <span className="nm">{number}.</span>
                              {item.label}
                            </a>
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-4">
              <div className="cont-info">
                <div className="item">
                  <h6>Phone :</h6>
                  <p>
                    <a href={`tel:${appData.phone}`}>{appData.phoneDisplay}</a>
                  </p>
                </div>
                <div className="item">
                  <h6>Email :</h6>
                  <p>
                    <a href={`mailto:${appData.email}`}>{appData.emailDisplay}</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavbarFullMenu;

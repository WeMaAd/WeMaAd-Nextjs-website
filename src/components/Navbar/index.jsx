/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import appData from "../../data/app.json";
import navigation, { isCurrent } from "../../data/navigation";
import { handleMobileDropdown } from "../../common/navbar";

const Navbar = ({ lr, nr, theme }) => {
  const router = useRouter();

  return (
    <nav
      ref={nr}
      className={`navbar navbar-expand-lg change ${
        theme === "themeL" ? "light" : ""
      }`}
    >
      <div className="container">
        <Link href="/">
          <a className="logo d-flex">
            {theme ? (
              theme === "themeL" ? (
                <img ref={lr} src={`${appData.darkLogo}`} alt="WeMaAd" />
              ) : (
                <img ref={lr} src={`${appData.lightLogo}`} alt="WeMaAd" />
              )
            ) : (
              <img ref={lr} src={`${appData.lightLogo}`} alt="WeMaAd" />
            )}
            <h3>WeMaAd</h3>
          </a>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={handleMobileDropdown}
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="icon-bar">
            <i className="fas fa-bars"></i>
          </span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ml-auto">
            {navigation.map((item) => {
              const active = isCurrent(router.asPath, item.href);
              return (
                <li className="nav-item" key={item.href}>
                  <Link href={item.href}>
                    <a
                      className={`nav-link${item.cta ? " nav-cta" : ""}${
                        active ? " active" : ""
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

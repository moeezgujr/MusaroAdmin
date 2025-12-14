/*!

=========================================================
* Light Bootstrap Dashboard React - v2.0.1
=========================================================

* Product Page: https://www.creative-tim.com/product/light-bootstrap-dashboard-react
* Copyright 2022 Creative Tim (https://www.creative-tim.com)
* Licensed under MIT (https://github.com/creativetimofficial/light-bootstrap-dashboard-react/blob/master/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
import React, { Component } from "react";
import { useLocation } from "react-router-dom";
import { Navbar, Container, Nav, Dropdown, Button } from "react-bootstrap";
import iconsun from "../../assets/img/headersunlogo.png";
import routes from "routes.js";

function Header() {
  const location = useLocation();
  const mobileSidebarToggle = (e) => {
    e.preventDefault();
    document.documentElement.classList.toggle("nav-open");
    var node = document.createElement("div");
    node.id = "bodyClick";
    node.onclick = function () {
      this.parentElement.removeChild(this);
      document.documentElement.classList.toggle("nav-open");
    };
    document.body.appendChild(node);
  };

  const getBrandText = () => {
    for (let i = 0; i < routes.length; i++) {
      if (location.pathname.indexOf(routes[i].layout + routes[i].path) !== -1) {
        return routes[i].name;
      }
    }
    return "Brand";
  };

  const userData = JSON.parse(localStorage.getItem("userData") || "{}");
  const name = userData?.data?.user?.name || 'Faris';
  const accountType = userData?.accountType || "admin";

  const logout = () => {
    localStorage.removeItem("userData");
  };
  return (
    <Navbar bg="white" expand="lg" style={{ height: "16%" }} className="">
      <Container fluid style={{ maxWidth: "100%", padding: "0 15px" }}>
        <div className="d-flex justify-content-center align-items-center ml-2 ml-lg-0" style={{ flex: "1 1 auto", minWidth: 0 }}>
          <Button
            variant="dark"
            className="d-lg-none btn-fill d-flex justify-content-center align-items-center rounded-circle p-2"
            onClick={mobileSidebarToggle}
          >
            <i className="fas fa-ellipsis-v"></i>
          </Button>
          <Navbar.Brand
            href="#home"
            onClick={(e) => e.preventDefault()}
            className="mr-2"
            style={{ minWidth: 0, flex: "1 1 auto" }}
          >
            <div className="d-flex mt-4" style={{ minWidth: 0 }}>
              {/* <img src={iconsun} height={30} className="mt-4 mr-3" /> */}
              <div className="mb-4" style={{ minWidth: 0, overflow: "hidden" }}>
                <h3 className="userintrotext ms-4" style={{ fontSize: "clamp(16px, 4vw, 24px)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Campaign Dashboard</h3>
                <p className="ms-4" style={{ fontSize: "clamp(12px, 2.5vw, 14px)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginBottom: 0 }}>Monitor and manage your compaings</p>
                {/* <h3 className="userintrotext">Welcome back, {name}</h3> */}
                {/* <p>Hope you are having good day</p> */}
              </div>
            </div>
          </Navbar.Brand>
        </div>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="mr-2">
          <span className="navbar-toggler-bar burger-lines"></span>
          <span className="navbar-toggler-bar burger-lines"></span>
          <span className="navbar-toggler-bar burger-lines"></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto" navbar style={{ flexShrink: 0 }}>
            {accountType === "trader" && (
              <Nav.Item>
                <Button
                  className="addaccountBtn"
                  onClick={() => window.location.href = '/campaignmain'}
                  style={{
                    padding: "8px 16px",
                    fontSize: "14px",
                    fontWeight: "500",
                    borderRadius: "8px",
                    whiteSpace: "nowrap"
                  }}
                >
                  Create Campaign
                </Button>

              </Nav.Item>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;

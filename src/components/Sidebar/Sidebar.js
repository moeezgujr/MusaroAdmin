import React, { useEffect } from "react";
import { useLocation, NavLink, useHistory } from "react-router-dom";

import { Nav } from "react-bootstrap";

import logo from "assets/img/reactlogo.png";
import { ReactComponent as Dashboardicon } from "../../assets/img/dashboard-cion.svg";
import { ReactComponent as UserSidebaricon } from "../../assets/img/user-sidebar-icon.svg";
import { ReactComponent as ContentIcon } from "../../assets/img/Contenticon.svg";
import { ReactComponent as AnalyticsIcon } from "../../assets/img/Anayltics.svg";
import { ReactComponent as UserIcon } from "../../assets/img/user.svg";
import { ReactComponent as SubscriptionIcon } from "../../assets/img/subscription.svg";
import { ReactComponent as ReportIcon } from "../../assets/img/reports.svg";
import { ReactComponent as SupportIcon } from "../../assets/img/supporticon.svg";

import { ReactComponent as SettingIcon } from "../../assets/img/settingicon.svg";

function Sidebar({ color, image, routes }) {
  const history = useHistory();
  const location = useLocation();
  const activeRoute = (routeName) => {
    return location.pathname.indexOf(routeName) > -1 ? "active" : "";
  };
  
  const userData = JSON.parse(localStorage.getItem("userData") || "{}");
  const userPermissions = userData?.data?.user?.permissions || [];
  const accountType = userData?.accountType || "admin";
  
  // Define trader-specific permissions
  const traderPermissions = ["TraderDashboard", "TraderAnalytics", "TraderCampaigns"];

  const handleLogout = () => {
    localStorage.removeItem("userData");
    history.push("/");
  };
  
  // Filter routes based on account type
  const getFilteredRoutes = () => {
    if (accountType === "trader") {
      return routes.filter(route => 
        traderPermissions.includes(route.key) || !route.key
      );
    }
    return routes;
  };

  return (
    <div 
      className="sidebar" 
      style={{ 
        background: 'white', 
        borderRight: '1px solid #eee'
      }} 
      data-image={image} 
      data-color={color}
    >
      <div className="sidebar-background" style={{ background: 'white' }} />
      <div style={{ background: 'white', width:'100%', display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', position: 'relative' }} className="sidebar-wrapper">
        <div className="logo d-flex align-items-center justify-content-center">
    
            <div className="logo-img">
              <img src={require("assets/img/musarologowhite.jpg")} alt="logo" />
            </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <Nav>
            {getFilteredRoutes().map((prop, key) => {
              if (!prop.redirect && !prop.isNotAvailable && (!prop.key || userPermissions.includes(prop.key) || (accountType === "trader" && traderPermissions.includes(prop.key)))) {
                const isActive = activeRoute(prop.layout + prop.path) === "active";
                return (
                  <li
                    style={{ color: 'black' }}
                    className={
                      prop.upgrade
                        ? "active active-pro"
                        : activeRoute(prop.layout + prop.path)
                    }
                    key={key}
                  >
                    <NavLink
                      to={prop.layout + prop.path}
                      style={{ 
                        color: isActive ? '#D4A756' : 'black',
                        backgroundColor: isActive ? '#FFF8E7' : 'transparent',
                        borderRadius: '8px',
                        margin: '4px 8px',
                        padding: '10px 16px'
                      }}
                      className="nav-link"
                      activeClassName="active"
                    >
                      {prop.icon === "dashboard" && (
                        <Dashboardicon style={{ color: isActive ? '#D4A756' : 'black' }} className="mr-2" />
                      )}
                      {prop.icon === "user" && (
                        <UserSidebaricon style={{ color: isActive ? '#D4A756' : 'black' }} className="mr-2" />
                      )}
                      {prop.icon === "content" && (
                        <ContentIcon style={{ color: isActive ? '#D4A756' : 'black' }} className="mr-2" />
                      )}
                      {prop.icon === "anaylticsreporting" && (
                        <AnalyticsIcon style={{ color: isActive ? '#D4A756' : 'black' }} className="mr-2" />
                      )}
                      {prop.icon === "customer" && (
                        <UserIcon style={{ color: isActive ? '#D4A756' : 'black' }} className="mr-2" />
                      )}
                      {prop.icon === "subscriptions" && (
                        <SubscriptionIcon style={{ color: isActive ? '#D4A756' : 'black' }} className="mr-2" />
                      )}
                      {prop.icon === "revenuereport" && (
                        <ReportIcon style={{ color: isActive ? '#D4A756' : 'black' }} className="mr-2" />
                      )}
                      {prop.icon === "settings" && (
                        <SettingIcon style={{ color: isActive ? '#D4A756' : 'black' }} className="mr-2" />
                      )}
                      {prop.icon === "support" && (
                        <SupportIcon  style={{ color: isActive ? '#D4A756' : 'black' }} className="mr-2" />
                      )}
                      <p style={{ color: isActive ? '#D4A756' : 'black', margin: 0 }}
                      >{prop.name}</p>
                    </NavLink>
                  </li>
                );
              }
              return null;
            })}
          </Nav>
        </div>
        <Nav
  style={{
    position:'absolute',
    bottom: '0',
    left: '0',
    right: '0',
    padding: '5px',
    borderTop: "1px solid #eee",
  }}
>
  <li
    className="nav-item"
    onClick={handleLogout}
    style={{ cursor: "pointer", width: "100%" }}
  >
    <a className="nav-link" style={{ display: "flex", alignItems: "center" }}>
      <i className="nc-icon nc-button-power mr-2" style={{ color: "black" }} />
      <p style={{ color: "black", margin: 0 }}>Logout</p>
    </a>
  </li>
</Nav>
      </div>
    </div>
  );
}

export default Sidebar;

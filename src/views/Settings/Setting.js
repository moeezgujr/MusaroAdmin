import React, { useEffect, useState } from "react";
import ".././ContentManagement/Professionform.css"; // Import your CSS file for styling
import { Container, Form, Row, Col } from "react-bootstrap";
import Header from "views/UserManagement/TableHeader";
import { patchUser } from "Apis/User";
import { toast } from "react-toastify";
import { resetPassword } from "Apis/Auth";

const Setting = ({ goBack }) => {
  const [fname, setfname] = useState("");
  const [lname, setlname] = useState("");

  const [username, setusername] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const handleTitleChange = (e) => {
    // setTitle(e.target.value);
  };

  const handleusernameChange = (e) => {
    setusername(e.target.value);
  };

  const handleFnameChange = (e) => {
    setfname(e.target.value);
  };
  const handleLnameChange = (e) => {
    setlname(e.target.value);
  };

  const handleOldPasswordChange = (e) => {
    setOldPassword(e.target.value);
  };

  const handleNewPasswordChange = (e) => {
    setNewPassword(e.target.value);
  };

  const handleConfirmNewPasswordChange = (e) => {
    setConfirmNewPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = {
      username,
      name: fname + " " + lname,
      // oldPassword,
      // newPassword,
    };
    const res = await patchUser(form);
    if (res.message === "Success") {
      toast.success("User updated successfully");
    } else {
      toast.error("Error occurred while updating user");
    }
    if (
      newPassword &&
      confirmNewPassword &&
      newPassword !== confirmNewPassword
    ) {
      toast.error("New password and confirm password do not match");
    }
    if (
      newPassword &&
      confirmNewPassword &&
      newPassword === confirmNewPassword
    ) {
      const response = await resetPassword({ oldPassword, newPassword });
      if (response.message === "Password updated!") {
        toast.success("Password updated successfully");
      } else {
        toast.error("Error occurred while updating password");
      }
    }
  };

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    setfname(userData.data.user.name.split(" ")[0]);
    setlname(userData.data.user.name.split(" ")[1]);
    setusername(userData.data.user.username);
  }, []);

  return (
    <Container fluid style={{ padding: '0', background: 'rgb(248, 250, 252)', minHeight: '100vh' }}>
      <Header
        btntext={"Save Changes"}
        isSearchHide
        title={"Settings & Integration"}
        onAddAccount={(e) => handleSubmit(e)}
        onSecondarybtnCallback={(e) => {}}
      />
      
      <div style={{ padding: '24px' }}>
        {/* Personal Info Section */}
        <div style={{ marginBottom: '32px' }}>
          <h5 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: '#1a1a1a' }}>
            Personal Info
          </h5>
          <div style={{
            background: '#fff',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid #e7e7e7',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Group>
                  <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#4a5568', marginBottom: '8px' }}>
                    First Name:
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter First Name"
                    value={fname}
                    onChange={handleFnameChange}
                    style={{
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      padding: '10px 14px',
                      fontSize: '14px'
                    }}
                  />
                </Form.Group>
              </Col>
              <Col md={6} className="mb-3">
                <Form.Group>
                  <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#4a5568', marginBottom: '8px' }}>
                    Last Name:
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter Last Name"
                    value={lname}
                    onChange={handleLnameChange}
                    style={{
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      padding: '10px 14px',
                      fontSize: '14px'
                    }}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={12}>
                <Form.Group>
                  <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#4a5568', marginBottom: '8px' }}>
                    User Name:
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter UserName"
                    value={username}
                    onChange={handleusernameChange}
                    style={{
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      padding: '10px 14px',
                      fontSize: '14px'
                    }}
                  />
                </Form.Group>
              </Col>
            </Row>
          </div>
        </div>

        {/* Change Password Section */}
        <div>
          <h5 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: '#1a1a1a' }}>
            Change Password
          </h5>
          <div style={{
            background: '#fff',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid #e7e7e7',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}>
            <Row>
              <Col md={12} className="mb-3">
                <Form.Group>
                  <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#4a5568', marginBottom: '8px' }}>
                    Old Password:
                  </Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your old password"
                    value={oldPassword}
                    onChange={handleOldPasswordChange}
                    style={{
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      padding: '10px 14px',
                      fontSize: '14px'
                    }}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={12} className="mb-3">
                <Form.Group>
                  <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#4a5568', marginBottom: '8px' }}>
                    New Password:
                  </Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={handleNewPasswordChange}
                    style={{
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      padding: '10px 14px',
                      fontSize: '14px'
                    }}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={12}>
                <Form.Group>
                  <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#4a5568', marginBottom: '8px' }}>
                    Confirm New Password:
                  </Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmNewPassword}
                    onChange={handleConfirmNewPasswordChange}
                    style={{
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      padding: '10px 14px',
                      fontSize: '14px'
                    }}
                  />
                </Form.Group>
              </Col>
            </Row>
          </div>
        </div>
      </div>
    </Container>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px",
    borderBottom: "1px solid #ccc",
    width: "100%",
    height: "50px",
    borderBlockEnd: "none",
  },
  container2: {
    display: "flex",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
  },
  search: {
    marginRight: "10px",
  },
  addButton: {
    marginLeft: "auto",
  },
};

export default Setting;

import React, { useState } from "react";

const FormComponents = () => {

  const [users] = useState([
    { userCity: "Nagpur" },
    { userCity: "Delhi" },
    { userCity: "Mumbai" }
  ]);

  const [userMsg, setUserMsg] = useState("");
  const [pwdMsg, setPwdMsg] = useState("");
  const [isUserValid, setUserValid] = useState(false);
  const [capstatus, setcapstatus] = useState(false);

  function verifyUserId(e) {
    const value = e.target.value;

    const userExists = users.some(user => user.userCity === value);

    if (userExists) {
      setUserMsg("UserID Taken");
      setUserValid(false);
    } else {
      setUserMsg("UserID is available");
      setUserValid(true);
    }
  }

  function hideUserMsg() {
    setUserMsg("");
  }

  function verifyPassword(e) {
    const value = e.target.value;

    if (value.match(/(?=.*[A-Z])\w{4,10}/)) {
      setPwdMsg("Strong Password");
    } else if (value.length < 4) 
        {
      setPwdMsg("Poor Password");
    } else {
      setPwdMsg("Weak Password");
    }
  }

  function hidePwdMsg() {
    setPwdMsg("");
  }

  function verifyCaps(e) {
    // Detect uppercase letters (A-Z)
    if (e.keyCode >= 65 && e.keyCode <= 90) {
      setcapstatus(true);
    } else {
      setcapstatus(false);
    }
  }

  return (
    <div>
      <h2>Register Product</h2>
      <dl>
        <dt>Register User</dt>
        <dd>
          <input
            type="text"
            onBlur={hideUserMsg}
            onKeyUp={verifyUserId}
          />
        </dd>
        <dd className={isUserValid ? "text-success" : "text-danger"}>
          {userMsg}
        </dd>

        <dt>Password</dt>
        <dd>
          <input
            type="password"
            onBlur={hidePwdMsg}
            onKeyUp={(e) => {
              verifyPassword(e);
              verifyCaps(e);
            }}
          />
        </dd>

        <dd>{pwdMsg}</dd>

        <dd className={capstatus ? "d-block" : "d-none"}>
          <span className="text-warning">
            <span className="bi bi-exclamation-triangle"></span> CAPS ON
          </span>
        </dd>
      </dl>
    </div>
  );
};

export default FormComponents;

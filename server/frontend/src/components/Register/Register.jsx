import React, { useState } from "react";
import "./Register.css";

const Register = () => {
  const [userName, setUserName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [secret, setSecret] = useState("");
  const [message, setMessage] = useState("");

  const gohome = () => {
    window.location.href = window.location.origin;
  };

  const register = async (e) => {
    e.preventDefault();
    const register_url = window.location.origin + "/djangoapp/register";
    const res = await fetch(register_url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userName: userName,
        password: secret,
        firstName: firstName,
        lastName: lastName,
        email: email,
      }),
    });
    const json = await res.json();
    if (json.status) {
      sessionStorage.setItem("username", json.userName);
      window.location.href = window.location.origin;
    } else if (json.error === "Already Registered") {
      setMessage("The user with same username is already registered");
    }
  };

  return (
    <div className="register_container" style={{ width: "50%", margin: "5% auto" }}>
      <div className="header" style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: "x-large", fontWeight: "bold" }}>Sign Up</span>
        <a href="/" onClick={gohome} style={{ textDecoration: "none" }}>X</a>
      </div>
      <hr />
      <form onSubmit={register}>
        <div className="inputs">
          <div className="input" style={{ margin: "10px 0" }}>
            <input type="text" name="username" placeholder="Username" className="input_field" onChange={(e) => setUserName(e.target.value)} />
          </div>
          <div className="input" style={{ margin: "10px 0" }}>
            <input type="text" name="first_name" placeholder="First Name" className="input_field" onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div className="input" style={{ margin: "10px 0" }}>
            <input type="text" name="last_name" placeholder="Last Name" className="input_field" onChange={(e) => setLastName(e.target.value)} />
          </div>
          <div className="input" style={{ margin: "10px 0" }}>
            <input type="email" name="email" placeholder="Email" className="input_field" onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="input" style={{ margin: "10px 0" }}>
            <input name="psw" type="password" placeholder="Password" className="input_field" onChange={(e) => setSecret(e.target.value)} />
          </div>
        </div>
        <div className="message" style={{ color: "red" }}>{message}</div>
        <div className="submit_panel">
          <input className="submit" type="submit" value="Register" />
        </div>
      </form>
    </div>
  );
};

export default Register;

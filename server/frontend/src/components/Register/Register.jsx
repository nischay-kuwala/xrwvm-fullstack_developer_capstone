import React, { useState } from "react";
import "./Register.css";
import user_icon from "../assets/person.png"
import email_icon from "../assets/email.png"
import password_icon from "../assets/password.png"
import close_icon from "../assets/close.png"

const Register = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setlastName] = useState("");

  const register = async (e) => {
    e.preventDefault();
    const register_url = window.location.origin+"/djangoapp/register";
    const res = await fetch(register_url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, password, firstName, lastName, email }),
    });
    const json = await res.json();
    if (json.status) {
      sessionStorage.setItem('username', json.userName);
      window.location.href = window.location.origin;
    } else if (json.error === "Already Registered") {
      alert("The user with same username is already registered");
      window.location.href = window.location.origin;
    }
  };

  const field = (icon, type, name, label, onChange) => (
    <div className="input">
      <img src={icon} className="img_icon" alt={label} />
      <input type={type} name={name} placeholder={label} className="input_field" onChange={(e) => onChange(e.target.value)} required />
    </div>
  );

  return (
    <div className="register_container" style={{width: "50%"}}>
      <div className="header" style={{display: "flex", flexDirection: "row", justifyContent: "space-between"}}>
        <span className="text" style={{flexGrow: "1"}}>SignUp</span>
        <a href="/"><img style={{width: "1cm"}} src={close_icon} alt="X" /></a>
      </div>
      <hr />
      <form onSubmit={register}>
        <div className="inputs">
          {field(user_icon, "text", "username", "Username", setUserName)}
          {field(user_icon, "text", "first_name", "First Name", setFirstName)}
          {field(user_icon, "text", "last_name", "Last Name", setlastName)}
          {field(email_icon, "email", "email", "Email", setEmail)}
          {field(password_icon, "password", "psw", "Password", setPassword)}
        </div>
        <div className="submit_panel">
          <input className="submit" type="submit" value="Register" />
        </div>
      </form>
    </div>
  );
};

export default Register;

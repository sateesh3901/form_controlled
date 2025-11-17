import { useState } from "react";

export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailerror, setEmailError] = useState("");
  const [passworderror, setPasswordError] = useState("");
  const [validation, setValidation] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (email.includes("@") && password.length >= 6) {
      setValidation("Login Successful");
      setEmailError("");
      setPasswordError("");
    } else if (!email.includes("@") && password.length < 6) {
      setEmailError("must include @");
      setPasswordError("must be at least 6 characters");
      setValidation("");
    } else if (!email.includes("@")) {
      setEmailError("must include @");
      setPasswordError("");
      setValidation("");
    } else {
      setPasswordError("must be at least 6 characters");
      setEmailError("");
      setValidation("");
    }
  };

  function handleEmail(e) {
    setEmail(e.target.value);
  }

  function handlePassword(e) {
    setPassword(e.target.value);
  }

  return (
    <div>
      <h2>Login Form</h2>
      <form onSubmit={submit}>
        <fieldset>
          <legend>Login Form</legend>
          <p>Email</p>
          <input type="text" onChange={handleEmail} />
          {/* <p>{email ? email : ""}</p> */}
          <p style={{ color: "red" }}>{emailerror ? emailerror : ""}</p>
          <p>Password</p>
          <input type="password" onChange={handlePassword} />
          {/* <p>{password ? password : ""}</p> */}
          <p style={{ color: "red" }}>{passworderror ? passworderror : ""}</p>
          <button>Submit Login Form</button>
          <p style={{ color: "green" }}>{validation}</p>
        </fieldset>
      </form>
    </div>
  );
};

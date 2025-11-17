import { useState } from "react";

const RegisterForm = () => {
  const [fullname, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [bio, setBio] = useState("");
  const [nameerror, setNameError] = useState("");
  const [ageerror, setAgeError] = useState("");
  const [bioerror, setBioError] = useState("");
  const [valid, setValid] = useState("");

  function handleFullName(e) {
    const value = e.target.value;
    setFullName(value);
    if (value) {
      setNameError("");
    } else {
      setNameError("Name is required");
    }
  }

  function handleAge(e) {
    let value = Number(e.target.value);
    setAge(value);
    if (value >= 18 && value <= 100) {
      setAgeError("");
    } else {
      setAgeError("Age must be 18 or above");
    }
  }

  function handleGender(e) {
    setGender(e.target.value);
  }

  function handleBio(e) {
    const value = e.target.value;
    setBio(value);
    if (value.length >= 10) {
      setBioError("");
    } else {
      setBioError("Bio must be at least 10 characters");
    }
  }

  const submit = (e) => {
    e.preventDefault();
    if (nameerror || ageerror || bioerror) {
      setValid("");
    } else {
      setValid("Registration Successful!");
    }
  };

  return (
    <div>
      <h2>Registration Form</h2>
      <form onSubmit={submit}>
        <fieldset>
          <legend>Registration Form</legend>
          <p>Full Name</p>
          <input type="text" onChange={handleFullName} />
          <p style={{ color: "red" }}>{nameerror}</p>
          {/* <p>{fullname}</p> */}
          <p>Age</p>
          <input type="number" name="age" value={age} onChange={handleAge} />
          {/* <p>{age}</p> */}
          <p style={{ color: "red" }}>{ageerror}</p>
          <p>Gender</p>
          <select
            style={{ padding: "5px", margin: "5px" }}
            onChange={handleGender}
          >
            <option disabled>Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          {/* <p>{gender}</p> */}
          <p>Bio</p>
          <input type="text" onChange={handleBio} />
          {/* <p>{bio}</p> */}
          <p style={{ color: "red" }}>{bioerror}</p>
          <button>Submit Registration Form</button>
          <p style={{ color: "green" }}>{valid}</p>
        </fieldset>
      </form>
    </div>
  );
};

export default RegisterForm;

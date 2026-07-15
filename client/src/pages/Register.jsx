import { useState } from "react";

function Register({ registerUser }) {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {

    if(
      name === "" ||
      email === "" ||
      password === "" ||
      confirmPassword === ""
    ){

      alert("Please fill all fields");

    }
    else if(password !== confirmPassword){

      alert("Passwords do not match");

    }
    else{

      registerUser({
        name,
        email,
        password,
      });

      alert("Registration Successful");

    }

  };

  return (

    <div className="register-page">

      <div className="register-box">

        <h1>Create Account</h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(e.target.value)
          }
        />

        <button onClick={handleRegister}>
          Register
        </button>

      </div>

    </div>

  );
}

export default Register;
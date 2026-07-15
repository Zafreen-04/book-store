import { useState } from "react";

function Login({ loginUser }) {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = () => {

    const user = loginUser(
      email,
      password
    );

    if(user){

      alert("Login Successful");

    }else{

      alert("Registration not done");

    }

  };

  return (

    <div className="login-page">

      <div className="login-box">

        <h1>Login</h1>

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

        <button onClick={handleLogin}>
          Login
        </button>

      </div>

    </div>

  );
}

export default Login;
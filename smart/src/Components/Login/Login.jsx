import React, { useContext, useState } from 'react';
import './Login.css';
import { StoreContext } from '../../Context/Context';
import axios from 'axios';

const Login = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const [currState, setCurrState] = useState("LOG IN");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState(""); // Message state

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault(); // Prevent page refresh
    let newUrl = url + (currState === "LOG IN" ? "/api/user/login" : "/api/user/register");

    try {
      const response = await axios.post(newUrl, data);
      
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        setShowLogin(false);
      } else {
        setMessage(response.data.message);
      }
    } catch (error) {
      console.error("Request Failed:", error);
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="login-popup">
      <form onSubmit={onLogin} className="login-container">
        <div className="login-title">
          <h2>{currState}</h2>
          <img className="close" onClick={() => setShowLogin(false)} src="cancel.png" alt="Close" />
        </div>

        {message && <p className="error-message">{message}</p>} {/* Display error messages */}

        <div className="login-input">
          {currState !== "LOG IN" && (
            <input name="name" onChange={onChangeHandler} value={data.name} type="text" placeholder="Your name" required />
          )}
          <input name="email" onChange={onChangeHandler} value={data.email} type="email" placeholder="Your email" required />
          <input name="password" onChange={onChangeHandler} value={data.password} type="password" placeholder="Password" required />
        </div>

        <button type="submit">
          {currState === "LOG IN" ? "Login" : "Create account"}
        </button>

        <div className="login-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use & privacy policy</p>
        </div>

        {currState === "LOG IN" ? (
          <p>Create a new account? <span onClick={() => setCurrState("Sign Up")}>Click here</span></p>
        ) : (
          <p>Already have an account? <span onClick={() => setCurrState("LOG IN")}>Login here</span></p>
        )}
      </form>
    </div>
  );
};

export default Login;

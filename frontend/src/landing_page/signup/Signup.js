import React from "react";

function Signup() {
  return (
    <div style={box}>
      <h2>Signup</h2>

      <input type="text" placeholder="Full Name" style={input} />
      <input type="email" placeholder="Email" style={input} />
      <input type="text" placeholder="Mobile" style={input} />
      <input type="password" placeholder="Password" style={input} />

      <button style={btn}>Create Account</button>
    </div>
  );
}

const box = {
  width: "350px",
  margin: "60px auto",
  padding: "30px",
  boxShadow: "0 0 10px #ccc",
  borderRadius: "8px",
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px"
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "#387ed1",
  color: "#fff",
  border: "none",
  cursor: "pointer"
};

export default Signup;

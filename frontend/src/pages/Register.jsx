import { useState } from "react";
import { registerUser } from "../services/api";

function Register() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleRegister = async () => {

    try {

      const response = await registerUser({
        name,
        email,
        password
      });

      alert(response.data.message);

    } catch(error) {
  console.log("FULL ERROR:", error);

  if(error.response){
    console.log("SERVER RESPONSE:", error.response.data);
  }

  alert("Registration Failed");
}
  };

  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh"
    }}>
      <div style={{
        width:"400px",
        padding:"30px",
        boxShadow:"0 0 15px rgba(0,0,0,0.2)"
      }}>

        <h2>Register</h2>

        <input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={{width:"100%",padding:"10px",margin:"10px 0"}}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          style={{width:"100%",padding:"10px",margin:"10px 0"}}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          style={{width:"100%",padding:"10px",margin:"10px 0"}}
        />

        <button
          onClick={handleRegister}
          style={{
            width:"100%",
            padding:"10px"
          }}
        >
          Register
        </button>

      </div>
    </div>
  );
}

export default Register;
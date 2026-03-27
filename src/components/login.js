import React,{useState} from 'react';


function Login() {
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const handleLogin=(e)=>{
        e.preventDefault();
       

        alert("login success");

    }

  return (
    <div className="container">
        <form className="form-box" onSubmit={handleLogin}>
      <h2>login form</h2>

       
      <br/>
      <div className="form-group">
        <label>email:</label><br/>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      </div>
      <br/>
      <div className="form-group">
        <label>password:</label><br/>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
      </div>
      <br/>
      <button  className="btn" type="submit">login</button>
      </form>
    </div>
  )
}

export default Login

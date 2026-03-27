import React,{useState} from 'react';

function Form() {
    const[name,setName]=useState("");
      const[email,setEmail]=useState("");
      const[password,setPassword]=useState("");
      const handleSubmit=(e)=>{
        e.preventDefault();
        alert("sign up sucess");
      };
  return (
    <div className="container">
        <form className="form-box" onSubmit={handleSubmit}>
      <h2>Registration form</h2>

        <div className ="form-group">
        <label>name:</label><br/>
        <input type="text" placeholder="enter your name" value={name} onChange={(e)=>setName(e.target.value)} />
      </div>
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
      <button  className="btn" type="submit">Submit</button>
      </form>
    </div>
  )
}

export default Form

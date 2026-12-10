
import { useState } from "react";
import axios from "axios";
import "./App.css";

export default function App(){
  const [username,setusername]=useState("");
  const [password,setpwd]=useState("");
  const [msg,setMsg]=useState("");

 async function validate()
  {
    const newcred={
      "username":username,
      "password":password
    };
    const url="http://localhost:5000/verify";


    try{
    const response=await axios.post(url,newcred);
    setMsg(response.data.message);
    }
    catch(error)
    {
      setMsg(error.response.data.message);
    }




  }



  return(
    <div className="displaybox">
      <input type="text" placeholder="username" onChange={(e)=>setusername(e.target.value)}></input>
      <input type="text" placeholder="password" onChange={(e)=>setpwd(e.target.value)}></input>
      <button onClick={validate}>SUBMIT</button>
      <h1>{msg}</h1>

    </div>

  );

}

import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import useEcomStore from "../../store/ecom-store";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate()
  const actionLogin = useEcomStore((state)=>state.actionLogin)
  const user = useEcomStore((state)=>state.user)
  console.log('user form zustand', user)

  const [from] = useState({
    email: "",
    password: "",
  });

  const handleOnChange = (e) => {
    // console.log(e.target.name,e.target.value)
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefaule();
    try{
      const res = await actionLogin()
      const role = res.data.payload.role
      console.log('role',role)
      roleRedirect(role)
      toast.success('Welcome Back')
    }catch(err){
      console.log(err)
      const errMsg = err.response?.message
      toast.error(errMsg)
    }
  };

  const roleRedirect = (role)=>{
    if (role === 'admin') {
      navigate('/admin')
    } else {
      navigate('/user')
    }
  }

  return (
    <div>
      Login
      <form onSubmit={handleSubmit}>
        Email
        <input
          className="border"
          onChange={handleOnChange}
          name="email"
          type="email"
        />
        Password
        <input
          className="boder"
          onChange={handleOnChange}
          name="password"
          type="text"
        />
        <button className="bg-blue-500 rounded-md">Register</button>
      </form>
    </div>
  );
};

export default Login;

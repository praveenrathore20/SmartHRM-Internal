import React, { useState } from 'react';
import axios from 'axios';

export default function Login(){
  const [email,setEmail]=useState('admin@smarthrm.local');
  const [pwd,setPwd]=useState('Admin@12345');

  async function submit(e){ e.preventDefault();
    try{
      const res = await axios.post('https://localhost:5001/api/auth/login', { email: email, password: pwd });
      localStorage.setItem('token', res.data.token);
      window.location.reload();
    }catch(err){ alert('Login failed'); }
  }

  return (
    <form onSubmit={submit} style={{padding:20}}>
      <h3>Login</h3>
      <div><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" /></div>
      <div><input value={pwd} onChange={e=>setPwd(e.target.value)} type="password" placeholder="password" /></div>
      <button type="submit">Login</button>
    </form>
  );
}

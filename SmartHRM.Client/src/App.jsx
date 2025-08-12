import React, { useState, useEffect } from 'react';
import Login from './auth/Login';
import { AuthContextProvider, useAuth } from './auth/AuthContext';
import Employees from './employees/Employees';

function AppInner(){
  const { token } = useAuth();
  if(!token) return <Login />;
  return <Employees />;
}

export default function App(){
  return (<AuthContextProvider><AppInner /></AuthContextProvider>);
}

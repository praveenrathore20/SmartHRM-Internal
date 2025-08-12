import React, { createContext, useContext, useState, useEffect } from 'react';
import jwt_decode from 'jwt-decode';

const AuthContext = createContext(null);

export function AuthContextProvider({ children }){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(null);

  useEffect(()=>{
    if(!token){ setRole(null); return; }
    try{
      const payload = jwt_decode(token);
      const roles = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || payload['role'] || payload['roles'];
      // payload may contain role claim as string or array - handle simple cases
      if(Array.isArray(roles)) setRole(roles[0]);
      else setRole(roles);
    }catch{ setRole(null); }
  },[token]);

  return <AuthContext.Provider value={{ token, setToken, role, setRole }}>{children}</AuthContext.Provider>
}

export function useAuth(){ return useContext(AuthContext); }

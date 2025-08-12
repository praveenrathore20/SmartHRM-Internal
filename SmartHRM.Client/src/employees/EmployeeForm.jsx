import React, { useState } from 'react';
import axios from 'axios';

export default function EmployeeForm({ token, initial, onSaved, onCancel }){
  const [form, setForm] = useState(initial || { firstName:'', lastName:'', email:'', department:'', dateOfJoining: new Date().toISOString().slice(0,10), salary:0 });
  const isNew = !initial || !initial.id;

  async function submit(e){ e.preventDefault();
    try{
      if(isNew){
        const res = await axios.post('https://localhost:5001/api/employees', form, { headers:{ Authorization: 'Bearer '+token } });
        onSaved(res.data);
      } else {
        const res = await axios.put('https://localhost:5001/api/employees/'+initial.id, form, { headers:{ Authorization: 'Bearer '+token } });
        onSaved(res.data);
      }
    }catch(err){ alert('Save failed'); }
  }

  return (<form onSubmit={submit} style={{marginTop:10}}>
    <div><input value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})} placeholder="First name" required /></div>
    <div><input value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})} placeholder="Last name" required /></div>
    <div><input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" required /></div>
    <div><input value={form.department} onChange={e=>setForm({...form, department:e.target.value})} placeholder="Department" /></div>
    <div><input type="date" value={form.dateOfJoining?.slice(0,10)} onChange={e=>setForm({...form, dateOfJoining:e.target.value})} /></div>
    <div><input type="number" value={form.salary} onChange={e=>setForm({...form, salary:parseFloat(e.target.value)})} /></div>
    <div><button type="submit">Save</button> <button type="button" onClick={onCancel}>Cancel</button></div>
  </form>);
}

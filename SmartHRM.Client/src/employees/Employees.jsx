import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../auth/AuthContext';
import EmployeeForm from './EmployeeForm';

export default function Employees(){
  const { token, role } = useAuth();
  const [list,setList]=useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(()=>{ if(!token) return; axios.get('https://localhost:5001/api/employees',{ headers:{ Authorization: 'Bearer '+token } }).then(r=>setList(r.data)).catch(()=>setList([])); },[token]);
  async function remove(id){
    if(!confirm('Delete employee?')) return;
    try{ await axios.delete('https://localhost:5001/api/employees/'+id, { headers:{ Authorization: 'Bearer '+token } }); setList(list.filter(l=>l.id!==id)); }catch(err){ alert('Delete failed'); }
  }

  const canEdit = (role==='Admin' || role==='HR');
  const canManage = (role==='Admin' || role==='HR' || role==='Manager');

  return (<div style={{padding:20}}>
    <h2>Employees</h2>
    <div style={{marginBottom:10}}>
      <button disabled={!canEdit} title={!canEdit ? 'You don\'t have permission' : ''} onClick={()=>setEditing({})}>Add Employee</button>
    </div>
    <table border="1" cellPadding="6">
      <thead><tr><th>Name</th><th>Email</th><th>Department</th><th>DOJ</th><th>Salary</th><th>Actions</th></tr></thead>
      <tbody>
        {list.map(e=> <tr key={e.id}>
          <td>{e.firstName} {e.lastName}</td>
          <td>{e.email}</td>
          <td>{e.department}</td>
          <td>{new Date(e.dateOfJoining).toLocaleDateString()}</td>
          <td>{e.salary}</td>
          <td>
            <button disabled={!canEdit} title={!canEdit ? 'You don\'t have permission' : ''} onClick={()=>setEditing(e)}>Edit</button>
            <button disabled={!canEdit} title={!canEdit ? 'You don\'t have permission' : ''} onClick={()=>remove(e.id)}>Delete</button>
          </td>
        </tr>)}
      </tbody>
    </table>
    {editing && <EmployeeForm token={token} initial={editing} onSaved={(item)=>{ setEditing(null); if(item.id){ // refresh list
        axios.get('https://localhost:5001/api/employees',{ headers:{ Authorization: 'Bearer '+token } }).then(r=>setList(r.data)); }}} onCancel={()=>setEditing(null)} />}
  </div>);
}

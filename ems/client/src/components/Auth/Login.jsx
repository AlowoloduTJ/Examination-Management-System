// client/src/components/Auth/Login.jsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import api    from '../../services/api';
import { useHistory } from 'react-router-dom';
import { v4 as uuid } from 'uuid';

const Form = styled.form`
  max-width:360px; margin:5rem auto; padding:2rem; background:#fff;
  box-shadow:0 0 10px rgba(0,0,0,.1);
`;

export default function Login() {
  const [role,setRole]     = useState('student');
  const [email,setEmail]   = useState('');
  const [matric,setMatric] = useState('');
  const [pw,setPw]         = useState('');
  const hist               = useHistory();

  useEffect(()=>{
    if (!localStorage.getItem('deviceId'))
      localStorage.setItem('deviceId', uuid());
  },[]);

  const submit = async e => {
    e.preventDefault();
    const payload = { role, password: pw, deviceId: localStorage.getItem('deviceId') };
    role==='student' ? payload.matric=matric : payload.email=email;
    try {
      const { data } = await api.post('/login', payload);
      localStorage.setItem('jwt', data.token);
      hist.push(role==='admin'?'/admin':'/dashboard');
    } catch(err) {
      alert(err.response.data.message);
    }
  };

  return (
    <Form onSubmit={submit}>
      <h2>EMS Sign In</h2>
      <label>
        <input type="radio" checked={role==='student'} onChange={()=>setRole('student')} />
        Student
      </label>
      <label>
        <input type="radio" checked={role!=='student'} onChange={()=>setRole('teacher')} />
        Staff
      </label>

      {role==='student'
        ? <input placeholder="Matric Number" value={matric} onChange={e=>setMatric(e.target.value)} required/>
        : <input type="email" placeholder="University Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
      }

      <input type="password" placeholder="Password" value={pw} onChange={e=>setPw(e.target.value)} required/>
      <button type="submit">Log In</button>
    </Form>
  );
}
// client/src/components/Admin/ExamForm.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import api    from '../../services/api';

const Container = styled.div`
  max-width:600px; margin:2rem auto; padding:1rem; background:#fff;
  box-shadow:0 0 8px rgba(0,0,0,.1);
`;

export default function ExamForm() {
  const [cfg,setCfg] = useState({
    title:'', type:'cbt', numQuestions:200, duration:60
  });

  const onChange = e => setCfg({ ...cfg, [e.target.name]: e.target.value });
  const createExam=async()=>{
    const pool=Array(300).fill().map((_,i)=>`Q${i+1}`);
    await api.post('/exams', { ...cfg, questionPool:pool });
    alert('Exam created');
  };

  return (
    <Container>
      <h3>Create Exam</h3>
      <input name="title" placeholder="Title" onChange={onChange}/>
      <select name="type" onChange={onChange}>
        <option value="cbt">CBT</option>
        <option value="essay">Essay</option>
      </select>
      <input type="number" name="numQuestions" placeholder="#Questions" onChange={onChange}/>
      <input type="number" name="duration" placeholder="Duration (min)" onChange={onChange}/>
      <button onClick={createExam}>Create</button>
    </Container>
  );
}

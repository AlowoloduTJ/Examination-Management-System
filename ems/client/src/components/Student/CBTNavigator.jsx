// client/src/components/Student/CBTNavigator.jsx
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import api from '../../services/api';
import Calculator from '../Shared/Calculator';

const Layout = styled.div` display:flex; padding:1rem; `;
const Panel  = styled.div` flex:1; `;

export default function CBTNavigator({ examId }) {
  const [qs,setQs] = useState([]);
  const [idx,setIdx]= useState(0);

  useEffect(()=>{
    api.get(`/exams/${examId}/randomize`)
       .then(r=>setQs(r.data))
       .catch(e=>alert(e.response.data.message));
  },[examId]);

  if (!qs.length) return null;

  return (
    <Layout>
      <Calculator style={{ marginRight:20 }}/>
      <Panel>
        <h4>Q{idx+1}:</h4><p>{qs[idx]}</p>
        <textarea rows={4} cols={60} placeholder="Your answer"/>
        <div>
          <button disabled={idx===0} onClick={()=>setIdx(idx-1)}>Previous</button>
          <button disabled={idx===qs.length-1} onClick={()=>setIdx(idx+1)}>Next</button>
        </div>
      </Panel>
    </Layout>
  );
}

// client/src/components/Teacher/EssayMarker.jsx
import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function EssayMarker({ submissionId }) {
  const [pages,setPages]=useState([]);

  useEffect(()=>{
    api.get(`/essays/${submissionId}`)
       .then(r=>setPages(r.data.pages));
  },[submissionId]);

  const mark=(pageNum,status,score=0)=>{
    api.post(`/essays/${submissionId}/mark`,{pageNum,status,score})
       .then(r=>setPages(r.data));
  };

  const finish=()=>{
    api.get(`/essays/${submissionId}/total`)
       .then(r=>alert(`Total Score: ${r.data.total}`));
  };

  return (
    <>
      {pages.map(p=>(
        <div key={p.pageNum} style={{border:'1px solid #ccc',padding:10,margin:10}}>
          <h4>Page {p.pageNum}</h4><pre>{p.text}</pre>
          <button onClick={()=>mark(p.pageNum,'complete',10)}>Complete</button>
          <button onClick={()=>mark(p.pageNum,'not_complete',0)}>Not Complete</button>
        </div>
      ))}
      <button onClick={finish}>Marking Complete</button>
    </>
  );
}
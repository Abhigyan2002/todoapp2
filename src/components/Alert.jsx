import React from 'react'

function Alert(props) {
    const {status,setVisible}=props;
    const borderColor=status==="success"?"green":"red";
    const insideColor=status==="success"?"#9dffa1ff":"#FF6969";
    const message=status==="success"?"Task marked as done":"Task removed!";
    const color=status==="success"?"#777777ff":"#ffffffff";
  return (
    
    <div style={{
        width:"fit-content",
        maxWidth:"90vw",
        border:`solid 1px ${borderColor}`,
        borderRadius:"5px",
        alignSelf:"center",
        backgroundColor:`${insideColor}`,
        color:`${color}`,
        fontSize:"x-large",
        height:"fit-content",
        padding:"10px",
        margin:"20px",
        display:"grid",
        gridTemplateColumns:"1fr 1fr",

        
    }}>
      <span style={{textAlign:"center"}}>{message}</span>
      <button style={{marginLeft:"auto",borderRadius:"5px",border:"None",  background:"None"}} onClick={()=>setVisible(false)} >X</button>
    </div>
  )
}

export default Alert;

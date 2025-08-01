import React from 'react'

function Completed(props) {
    const {completedList}=props;
  return (
    <div style={{
        width:"80vw",
        display:"flex",
        // alignItems:"center",
        flexDirection:"column",
        alignSelf:"center",
        justifySelf:"center"
    }}>
      <h2>Completed Tasks</h2>
      <ol style={{fontWeight:"bolder", fontStyle:"italic", fontSize:"large"}}>
        
      {completedList.length === 0 ? (
        <ol>No completed tasks</ol>
      ) : (
        completedList.map((message, index) => (
          <li key={index}>{message}</li>
        ))
      )}
      </ol>
    </div>
  )
}

export default Completed

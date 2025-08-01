import React from "react";


function TaskCard(props) {
    const {message,index,setTasks,tasks,setVisible,setStatus}=props;
    const {completedList,setCompletedList}=props;


    const done=()=>{
        setCompletedList([...completedList,message]);
        console.log(completedList)
        const updatedTasks=tasks.filter((_, i)=>i!==index);
        setTasks(updatedTasks);
        setStatus("success");
        setVisible(true);

    }
    const deleteTask=()=>{
        const updatedTasks=tasks.filter((_,i)=>i!==index);
        setTasks(updatedTasks);
        setStatus("deleted");
        setVisible(true);
    }
  return (
   
    <div
      style={{
        width: "60vw",
        height: "60px",
        border: "1px solid black",
        // justifySelf: "center",
        alignSelf: "center",
        borderRadius: "5px",
        display: "flex",
        flexDirection: "row",
        padding:"3px",
        marginTop:"5px"
      }}
    >
      <p
        style={{
          alignSelf: "center",
          justifySelf:"flex-start",
          marginLeft:"2em"
        }}
      >
        {message}
      </p>
      <button
        style={{
          width: "3rem",
          alignSelf:"center",
          marginLeft:"auto",
          marginRight:"2em",
          padding:"0.5em",
        }}
        onClick={done}
      >
        Done
      </button>
      <button
      onClick={deleteTask}
        style={{
          
          marginRight:"2em",
          alignSelf: "center",
          padding:"0.5em",
          width:"fit-content"
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskCard;

import React, { useEffect, useState } from "react";

import TaskCard from "./TaskCard";
import Alert from "./Alert";

const Homepage = (props) => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [visible,setVisible]=useState(false);
  const [status,setStatus]=useState("");
  const {completedList,setCompletedList}=props;

  const addTask = () => {
    console.log(tasks);
    if (task.trim() !== "") setTasks([...tasks, task]);
    setTask("");
  };
  const handleInputChange = (event) => {
    setTask(event.target.value);
  };

  useEffect(()=>{
    if (visible){
      const timeout=setTimeout(()=>{
        setVisible(false);
      },1000);
      return ()=>clearTimeout(timeout);
    }
  },[visible]);
  return (
    <div style={{ display: "flex", flexDirection: "column",overflowX:"hidden" }}>
      <h1 style={{ alignSelf: "center" }}>Add Task</h1>
      <input
        type="text"
        name="task"
        value={task}
        id="task"
        onChange={handleInputChange}
        style={{
          width: "50vw",
          height: "3vh",
          border: "2px solid black",
          borderRadius: "5px",
          alignSelf: "center",
        }}
      />
      <button
        style={{
          marginTop: "10px",
          width: "10vw",
          height: "2em",
          borderRadius: "5px",
          border: "1px solid black",
          alignSelf: "center",
        }}
        onClick={addTask}
      >
        Add
      </button>
      <h2
        style={{
          marginLeft: "20%",
        }}
      >
        Upcoming tasks
      </h2>
      {tasks.length === 0 ? (
        <div style={{marginLeft:"20%"}}>
          No tasks
        </div>
      ) : (
        tasks.map((message, index) => (
          <TaskCard
            key={index}
            message={message}
            index={index}
            setTasks={setTasks}
            tasks={tasks}
            visible={visible}
            setVisible={setVisible}
            status={status}
            setStatus={setStatus}
            completedList={completedList}
            setCompletedList={setCompletedList}
            
          />
        ))
      )}
      {visible && <Alert status={status} setVisible={setVisible}/>}
      
    </div>
  );
};

export default Homepage;

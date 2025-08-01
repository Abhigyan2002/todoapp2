
import React,{useState} from "react";
import './App.css';
import Homepage from './components/Homepage';
import Navabr from './components/Navabr';
import { HashRouter,Routes,Route } from "react-router";
import Completed from './components/Completed';

function App() {
  const [completedList,setCompletedList]=useState([]);
  return (
    <div style={{margin:"10px auto"}}>
      <HashRouter>
      <Navabr/>
      <Routes>
      <Route path='/' element={ <Homepage completedList={completedList} setCompletedList={setCompletedList}/>}/>
      <Route path='/completed' element={ <Completed completedList={completedList}/>}/>
      </Routes>
      </HashRouter>
    </div>
  );
}

export default App;

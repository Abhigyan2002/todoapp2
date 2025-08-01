import React from 'react'
import { Link } from "react-router";
function Navabr() {
  return (
    <div className='navbar'>
      <Link to="/">Home</Link>
      <Link to="/completed">Completed Tasks</Link>
    </div>
  )
}

export default Navabr

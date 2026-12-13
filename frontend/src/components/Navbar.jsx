import React from 'react'
import { Volume2 , Moon } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className="nav-left">
            <Link to="/" style={{ textDecoration: "none" }}><span className="nav-logo">EN</span></Link>
        </div>
        <div className="nav-right">
            <Link to="/writeups" className="nav-btn" style={{ textDecoration: "none", borderRadius: "999px", fontSize: "smaller", color: "#77777C" }}>writeups</Link>
            <span className="nav-btn"><Moon className="nav-icon" color={'#77777C'} size={20}/></span>
        </div>
    </div>
  )
}

export default Navbar

import { NavLink} from 'react-router-dom'
import { FaBars } from "react-icons/fa";
import {ImCross} from "react-icons/im" ;
import Hamburger from "hamburger-react"
import { useState } from 'react';
import '../css/navbar.css'


function Navbar () {

    const [hamburgerIsOpen, setHamburgerIsOpen]= useState(false) ;
    
    function closeBurger() {
        setHamburgerIsOpen(false) ;
    }
    


    return (
        <nav className={`navbar ${hamburgerIsOpen ? 'open' : ""}` } >
            <div className="title-block">
                <h2>The News</h2>
                <div className="hamburger"> 
                    <Hamburger toggled={hamburgerIsOpen} toggle={setHamburgerIsOpen}/>
                </div>
            </div>
            <div className={`navbar-select ${hamburgerIsOpen ? 'open' : ""}` } >
                <NavLink to="/TheNews/international_rss.json" className="nav-link" onClick={closeBurger}>International</NavLink>
                <NavLink to="/TheNews/national_rss.json" className="nav-link" onClick={closeBurger}>National</NavLink>
                <NavLink to="/TheNews/science_rss.json" className="nav-link" onClick={closeBurger}>Science</NavLink>
                <NavLink to="/TheNews/books_rss.json" className="nav-link" onClick={closeBurger}>Books</NavLink>
                <NavLink to="/TheNews/Weather" className="nav-link" onClick={closeBurger}>Weather</NavLink>
                
            </div>
        </nav>

    )
}

export default Navbar
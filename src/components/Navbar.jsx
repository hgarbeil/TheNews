import { NavLink} from 'react-router-dom'
import '../css/navbar.css'

function Navbar () {

    return (
        <nav className="navbar">
            <div className="title-block">
                <h2>The News</h2>
            </div>
            <div className="navbar-brand">
                <NavLink to="/TheNews/international_rss.json" className="nav-link">International</NavLink>
                <NavLink to="/TheNews/national_rss.json" className="nav-link">National</NavLink>
                <NavLink to="/TheNews/science_rss.json" className="nav-link">Science</NavLink>
                <NavLink to="/TheNews/books_rss.json" className="nav-link">Books</NavLink>
                <NavLink to="/TheNews/Weather" className="nav-link">Weather</NavLink>
                
            </div>
        </nav>

    )
}

export default Navbar
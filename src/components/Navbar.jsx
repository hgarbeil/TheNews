import { NavLink} from 'react-router-dom'
import '../css/navbar.css'

function Navbar () {

    return (
        <nav className="navbar">
            <div className="title-block">
                <h2>The News</h2>
            </div>
            <div className="navbar-brand">
                <NavLink to="/international_rss.json" className="nav-link">International</NavLink>
                <NavLink to="/national_rss.json" className="nav-link">National</NavLink>
                <NavLink to="/science_rss.json" className="nav-link">Science</NavLink>
                <NavLink to="/books_rss.json" className="nav-link">Books</NavLink>
               
            </div>
        </nav>

    )
}

export default Navbar
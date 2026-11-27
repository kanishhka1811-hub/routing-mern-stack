import { NavLink } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="navbar">

            <NavLink to="/">Home</NavLink>

            <NavLink to="/about">About</NavLink>

            <NavLink to="/course">Course</NavLink>

            <NavLink to="/details">Details</NavLink>

            <NavLink to="/contact">Contact</NavLink>

            <NavLink to="/todos">To-Do</NavLink>
            <NavLink to="/students">Students</NavLink>
        </nav>
    )
}

export default Navbar
import "../CSS/Navbar.css";

function Navbar() {
    return (
        <nav className="navegacion">
            <ul className="header-links">
                <a className="links" href="../pages/Home.jsx">Home</a>
            </ul>
            <ul>
                <a className="links" href="../pages/Gen1.jsx">Gen1</a>
            </ul>
            <ul>
                <a className="links" href="../pages/Gen2.jsx">Gen2</a>
            </ul>
            <ul>
                <a className="links" href="../pages/Gen3.jsx">Gen3</a>
            </ul>
        </nav>
    );
}

export default Navbar;
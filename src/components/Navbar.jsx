import { Link } from "react-router-dom"
import { Navbar, Nav } from "react-bootstrap"


const NavBar = () => {
  return (
    <>

    <Navbar className="bg-dark ps-5 mb-2" data-bs-theme='dark'>
        <Nav className="me-auto">
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/products">Products</Nav.Link>
        </Nav>
    </Navbar>
        
        
    </>
  )
}

export default NavBar
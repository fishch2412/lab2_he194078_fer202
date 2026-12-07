import { Navbar, Container, Nav } from "react-bootstrap";

function Header() {
    return (
        <Navbar className="movie-header" expand="lg">
            <Container>
                <Navbar.Brand href="#home">
                    CINEMA TICKET
                </Navbar.Brand>

                <Navbar.Toggle />

                <Navbar.Collapse>
                    <Nav className="ms-auto">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#movies">Movies</Nav.Link>
                        <Nav.Link href="#contact">Contact</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;
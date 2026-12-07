import { Navbar, Container, Nav } from "react-bootstrap";

function Header() {
    return (
        <Navbar className="movie-header" expand={true}>
            <Container>
                <Navbar.Brand href="#home">
                    CINEMA TICKET
                </Navbar.Brand>

                <Nav className="ms-auto">
                    <Nav.Link href="#home">Home</Nav.Link>
                    <Nav.Link href="#movies">Movies</Nav.Link>
                    <Nav.Link href="#now-showing">Now Showing</Nav.Link>
                    <Nav.Link href="#my-tickets">My Tickets</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    );
}

export default Header;
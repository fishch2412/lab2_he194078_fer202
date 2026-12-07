import { Container } from "react-bootstrap";

function Footer() {
    return (
        <footer className="movie-footer" id="contact">
            <Container>
                <h4>CINEMA TICKET</h4>
                <p>Student Name: Nguyễn Quốc Huy</p>
                <p>Student ID: HE194078</p>
                <p>Class: FER202</p>
                <p>Email: huynguyen2412@gmail.com</p>

                <p className="copyright">
                    © 2026 Cinema Ticket. All Rights Reserved.
                </p>
            </Container>
        </footer>
    );
}

export default Footer;
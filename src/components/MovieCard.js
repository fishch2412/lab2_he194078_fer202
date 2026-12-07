import { Card, Button } from "react-bootstrap";

function MovieCard({ movie }) {
    return (
        <Card className="movie-card h-100">
            <Card.Img
                variant="top"
                src={movie.image}
                alt={movie.name}
                className="movie-image"
            />

            <Card.Body className="d-flex flex-column">
                <Card.Title>
                    {movie.name}
                </Card.Title>

                <Card.Text className="movie-genre">
                    Genre: {movie.genre}
                </Card.Text>

                <Card.Text className="movie-price">
                    Price: {movie.price.toLocaleString("vi-VN")} VND
                </Card.Text>

                <Card.Text className="movie-available">
                    Available Tickets: {movie.availableTickets}
                </Card.Text>

                <Card.Text className="movie-status">
                    Status: {movie.status}
                </Card.Text>

                <Button
                    variant="primary"
                    className="mt-auto"
                    disabled={movie.availableTickets === 0}
                >
                    Buy Ticket
                </Button>
            </Card.Body>
        </Card>
    );
}

export default MovieCard;
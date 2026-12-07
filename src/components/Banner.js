import { Carousel } from "react-bootstrap";

function Banner() {
    return (
        <Carousel className="movie-banner" id="home">
            <Carousel.Item interval={3000}>
                <img src="/images/banner1.jpg" alt="Banner 1" />
                <Carousel.Caption>
                    <h2>DISCOVER YOUR MOVIE</h2>
                    <p>Enjoy the latest movies and exciting cinema experiences.</p>
                </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item interval={3000}>
                <img src="/images/banner2.jpg" alt="Banner 2" />
                <Carousel.Caption>
                    <h2>SPECIAL MOVIE TICKET</h2>
                    <p>Get special offers when booking your favorite movie tickets.</p>
                </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item interval={3000}>
                <img src="/images/banner3.jpg" alt="Banner 3" />
                <Carousel.Caption>
                    <h2>BOOK YOUR TICKETS NOW</h2>
                    <p>Choose your favorite movie and book your tickets today.</p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}

export default Banner;
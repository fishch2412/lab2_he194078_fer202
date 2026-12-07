import { Carousel } from "react-bootstrap";

function Banner() {
    return (
        <Carousel className="movie-banner" id="home">
            <Carousel.Item interval={3000}>
                <img src="/images/banner1.jpg" alt="Banner 1" />
                <Carousel.Caption>
                    <h2>Now Showing</h2>
                    <p>Discover the latest movies.</p>
                </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item interval={3000}>
                <img src="/images/banner2.jpg" alt="Banner 2" />
                <Carousel.Caption>
                    <h2>Coming Soon</h2>
                    <p>Explore upcoming movies.</p>
                </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item interval={3000}>
                <img src="/images/banner3.jpg" alt="Banner 3" />
                <Carousel.Caption>
                    <h2>Cinema Ticket</h2>
                    <p>Book your favorite movie tickets.</p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}

export default Banner;
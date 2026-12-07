import { Container } from "react-bootstrap";

import Header from "./components/Header";
import Banner from "./components/Banner";
import MovieList from "./components/MovieList";
import Footer from "./components/Footer";

import movies from "./data/movies";

import "./App.css";

function App() {
    return (
        <>
            <Header />

            <Banner />

            <Container className="py-4" id="movies">
                <h2 className="movie-heading">
                    NOW SHOWING
                </h2>

                <MovieList movies={movies} />
            </Container>

            <Footer />
        </>
    );
}

export default App;
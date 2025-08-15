import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import '../App.css';
import * as XLSX from "xlsx";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-cards";
import { EffectCards } from "swiper/modules";

import '../styles/homePage.css';
function HomePage() {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        fetch("./public/media/files/movies_db.xlsx")
            .then((res) => res.arrayBuffer())
            .then((data) => {
                const workbook = XLSX.read(data, { type: "array" });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                const jsonData = XLSX.utils.sheet_to_json(sheet);

                // Get first 10 movies
                setMovies(jsonData.slice(0, 10));
            });
    }, []);

    return (
        <>
            <section className="short_presentation container text-center mt-5 text-white">
                <h2>Qui sommes nous ?</h2>
                <div className="short_presentation">
                    Movie Scope est votre portail vers le monde du cinéma, où chaque film trouve sa place.
                    Nous partageons critiques, actualités et recommandations pour tous les passionnés.
                    Plongez dans l’univers du septième art avec nous !
                </div>
                <Link to="/movies" className="btn primary_btn mt-4">
                    voir plus
                </Link>
            </section>

            {/* Movie Carousel Section */}
            <section className="container mt-5 mb-5">
                <div class="container text-center">
                    <div class="row align-items-start">
                        <div class="col-12 cards col-md-4">
                            <Swiper
                    effect={"cards"}
                    grabCursor={true}
                    modules={[EffectCards]}
                    className="mySwiper"
                >
                    {Array(5) // repeat 5 times for infinite-like feel
                    .fill(movies.slice(0, 10))
                    .flat()
                    .map((movie, index) => (
                        <SwiperSlide key={index}>
                            <div
                                style={{
                                    border: "1px solid #ccc",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    textAlign: "center",
                                    background: "#fff",
                                }}
                            >
                            <img
                                src={movie.image_url}
                                alt={movie.title}
                                style={{ width: "100%", height: "300px", objectFit: "cover" }}
                            />
                            <h5 className="mt-2">{movie.title} ({movie.year})</h5>
                            <p>⭐ {movie.rating}</p>
                            <p style={{ fontSize: "14px", padding: "0 10px" }}>
                                {movie.summary?.slice(0, 80)}...
                            </p>
                        </div>
                    </SwiperSlide>))}
                </Swiper>
                        </div>
                        <div class="col-12 col-md-8 text-cards">
                            <h2 className="text-white mb-2 mb-md-4 nos_filme_title">Nos Films</h2>
                            Bienvenue dans l’univers du cinéma comme vous ne l’avez jamais vu !
                            Plongez dans notre immense bibliothèque où chaque film est une porte ouverte vers une nouvelle aventure.
                            Que vous soyez amateur de frissons avec nos films d’horreur, en quête de fous rires grâce à nos comédies, ou avide d’adrénaline avec nos films d’action palpitants, nous avons exactement ce qu’il vous faut.
                            Découvrez aussi nos drames émouvants, romances passionnées, thrillers haletants et films de science-fiction qui vous transporteront dans d’autres mondes.
                            Peu importe vos goûts, ici, vous trouverez toujours un film qui vous fera vibrer.
                            Préparez le popcorn… votre séance commence maintenant !
                            <div>
                                <Link to="/movies" className="btn primary_btn mt-4">
                                    voir plus
                                </Link>                            
                            </div>
                        </div>
                        
                    </div>
                </div>

                <div class="container text-justify text-md-end mt-5">
                    <div class="row flex-column-reverse flex-md-row align-items-start">
                        <div class="col-12 col-md-7 text-white">
                            <h2 className="text-white zrireq_title mb-4 d-none d-md-block">Découvrez Zrirek dans Casanegra !</h2>
                            Zrirek est le personnage qui vous plonge au cœur de Casablanca, entre tensions, audace et aventures inattendues.
                            Avec lui, chaque instant est intense, chaque choix compte, et chaque scène vous transporte dans le quotidien vibrant et tumultueux de la ville.
                            Ne manquez pas ce personnage charismatique qui fait battre le cœur du film !
                            <div>
                                <Link to="/movies" className="btn primary_btn mt-4">
                                    voir plus
                                </Link>                            
                            </div>
                        </div>
                        <div class="col-12 col-md-5">
                            <h2 className="text-white zrireq_title mb-2 d-block d-md-none">Découvrez Zrirek dans Casanegra !</h2>
                            <img src="./public/media/imgs/zrireq.jpg" className="zrireq_img"/>
                        </div>
                        
                    </div>
                </div>
            </section>
        </>
    );
}

export default HomePage;

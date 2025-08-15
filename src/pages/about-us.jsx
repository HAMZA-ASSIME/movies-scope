import React from "react";
import { Link } from "react-router-dom";
import '../App.css';

function AboutUs() {
  return (
    <div className="container my-5 text-white">
      
      {/* Titre */}
      <h1 className="text-center mb-4">À propos de MovieScope</h1>

      {/* Présentation courte */}
      <p className="text-center lead mb-5">
        MovieScope est votre portail vers le monde du cinéma, où chaque film trouve sa place.
        Nous partageons critiques, actualités et recommandations pour tous les passionnés.
        Plongez dans l’univers du septième art avec nous !
      </p>

      {/* Section d’objectifs */}
      <div className="row mb-5">
        <div className="col-md-4 text-center mb-4">
          <h3>Découverte</h3>
          <p>
            Explorez une vaste bibliothèque de films, des classiques aux nouveautés, et trouvez vos coups de cœur.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <h3>Critiques</h3>
          <p>
            Lisez nos analyses et recommandations pour chaque genre, afin de ne jamais manquer un bon film.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <h3>Communauté</h3>
          <p>
            Rejoignez une communauté de passionnés et partagez vos avis sur vos films préférés.
          </p>
        </div>
      </div>

      {/* Call to action */}
      <div className="text-center">
        <p className="mb-3">Prêt à explorer le cinéma comme jamais auparavant ?</p>
        <Link to="/movies" className="btn primary_btn">
          Voir nos films
        </Link>
      </div>
    </div>
  );
}

export default AboutUs;

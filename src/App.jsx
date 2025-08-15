import React from 'react'
import NavHeader from './components/Header'
import FooterSyn from './components/Footer'
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/homePage';
import MoviesPage from './pages/movies';
import MovieDetailsPage from './pages/movieDetail';
import AboutUs from './pages/about-us';

export default function App() {
  return (
    <>
      <NavHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies" element={<MoviesPage />} />
        <Route path="/movieDetail/:id" element={<MovieDetailsPage />} />
        <Route path="/qui-sommes-nous" element={<AboutUs />} />
      </Routes>
      <FooterSyn />
    </>
  );
}

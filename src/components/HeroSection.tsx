import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { movies, Movie } from "@/data/movies";
import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  const featuredMovies = movies.filter((m) => m.isFeatured);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredMovies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredMovies.length]);

  const currentMovie = featuredMovies[currentIndex];

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredMovies.length);
  };

  return (
    <section className="relative h-[70vh] lg:h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Featured movie backdrop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 items-center w-full pt-16">
          {/* Left Content */}
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
                Now Showing
              </span>
              <div className="flex items-center gap-1 text-gold">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-semibold">{currentMovie.rating}/10</span>
              </div>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              {currentMovie.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
              {currentMovie.genre.map((g) => (
                <span key={g} className="px-3 py-1 bg-muted rounded-full text-sm">
                  {g}
                </span>
              ))}
              <span className="text-sm">• {currentMovie.duration}</span>
              <span className="text-sm">• {currentMovie.language}</span>
            </div>

            <p className="text-muted-foreground text-lg max-w-lg line-clamp-2">
              {currentMovie.description}
            </p>

            <div className="flex items-center gap-4 pt-2">
              <Button variant="hero" size="xl">
                <Play className="h-5 w-5 mr-1 fill-current" />
                Book Tickets
              </Button>
              <Button variant="glass" size="lg">
                Watch Trailer
              </Button>
            </div>
          </div>

          {/* Right - Movie Poster */}
          <div className="hidden lg:flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <img
                src={currentMovie.poster}
                alt={currentMovie.title}
                className="relative w-72 h-auto rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <button
          onClick={goToPrevious}
          className="p-2 bg-muted/50 backdrop-blur-sm rounded-full hover:bg-muted transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 text-foreground" />
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {featuredMovies.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex
                  ? "w-8 bg-primary"
                  : "bg-muted-foreground/50 hover:bg-muted-foreground"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={goToNext}
          className="p-2 bg-muted/50 backdrop-blur-sm rounded-full hover:bg-muted transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 text-foreground" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;

import { useState } from "react";
import { movies, genres } from "@/data/movies";
import MovieCard from "./MovieCard";
import { Button } from "@/components/ui/button";

const MovieListings = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");

  const filteredMovies =
    selectedGenre === "All"
      ? movies
      : movies.filter((m) => m.genre.includes(selectedGenre));

  return (
    <section className="py-12 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div>
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Now Showing
            </h2>
            <p className="text-muted-foreground">
              Explore the latest movies playing in theaters near you
            </p>
          </div>

          {/* Genre Filter */}
          <div className="flex flex-wrap gap-2">
            {genres.slice(0, 7).map((genre) => (
              <Button
                key={genre}
                variant={selectedGenre === genre ? "default" : "pill"}
                size="sm"
                onClick={() => setSelectedGenre(genre)}
                className="text-xs"
              >
                {genre}
              </Button>
            ))}
          </div>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
          {filteredMovies.map((movie, index) => (
            <div
              key={movie.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMovies.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No movies found in this category
            </p>
          </div>
        )}

        {/* View All Button */}
        <div className="flex justify-center mt-10">
          <Button variant="outline" size="lg">
            View All Movies
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MovieListings;

import { Star, Clock, Heart } from "lucide-react";
import { Movie } from "@/data/movies";
import { useState } from "react";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="group relative hover-lift cursor-pointer">
      {/* Card Container */}
      <div className="relative rounded-xl overflow-hidden bg-card border border-border/50">
        {/* Poster */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Like Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className="absolute top-3 right-3 p-2 bg-card/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary"
            aria-label={isLiked ? "Unlike" : "Like"}
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                isLiked ? "fill-primary text-primary" : "text-foreground"
              }`}
            />
          </button>

          {/* Rating Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 bg-card/80 backdrop-blur-sm rounded-md">
            <Star className="h-3 w-3 fill-gold text-gold" />
            <span className="text-xs font-semibold text-foreground">{movie.rating}</span>
          </div>

          {/* Book Button - Appears on Hover */}
          <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button className="w-full py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-coral-glow transition-colors">
              Book Now
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-3">
          <h3 className="font-heading font-semibold text-foreground text-sm truncate mb-1">
            {movie.title}
          </h3>

          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Clock className="h-3 w-3" />
            <span>{movie.duration}</span>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-1">
            {movie.genre.slice(0, 2).map((g) => (
              <span
                key={g}
                className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded-full"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;

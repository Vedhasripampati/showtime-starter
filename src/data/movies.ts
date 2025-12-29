import moviePoster1 from "@/assets/movies/movie-poster-1.jpg";
import moviePoster2 from "@/assets/movies/movie-poster-2.jpg";
import moviePoster3 from "@/assets/movies/movie-poster-3.jpg";
import moviePoster4 from "@/assets/movies/movie-poster-4.jpg";
import moviePoster5 from "@/assets/movies/movie-poster-5.jpg";
import moviePoster6 from "@/assets/movies/movie-poster-6.jpg";

export interface Movie {
  id: string;
  title: string;
  poster: string;
  genre: string[];
  rating: number;
  duration: string;
  language: string;
  releaseDate: string;
  description: string;
  isFeatured?: boolean;
}

export const movies: Movie[] = [
  {
    id: "1",
    title: "Neon Horizon",
    poster: moviePoster1,
    genre: ["Sci-Fi", "Action"],
    rating: 8.7,
    duration: "2h 25min",
    language: "English",
    releaseDate: "2024",
    description: "In a dystopian future, one man must navigate through a cyberpunk metropolis to uncover the truth about humanity's next evolution.",
    isFeatured: true,
  },
  {
    id: "2",
    title: "Eternal Blossoms",
    poster: moviePoster2,
    genre: ["Romance", "Drama"],
    rating: 8.2,
    duration: "2h 10min",
    language: "English",
    releaseDate: "2024",
    description: "A heartfelt love story that transcends time and space, where two souls find each other across different lifetimes.",
    isFeatured: true,
  },
  {
    id: "3",
    title: "The Haunting Manor",
    poster: moviePoster3,
    genre: ["Horror", "Thriller"],
    rating: 7.8,
    duration: "1h 55min",
    language: "English",
    releaseDate: "2024",
    description: "When a family inherits an ancient mansion, they discover that some secrets are better left buried.",
    isFeatured: false,
  },
  {
    id: "4",
    title: "Kingdom of Dreams",
    poster: moviePoster4,
    genre: ["Animation", "Family"],
    rating: 9.1,
    duration: "1h 45min",
    language: "English",
    releaseDate: "2024",
    description: "Join three young adventurers on a magical journey to save a floating kingdom from an ancient curse.",
    isFeatured: true,
  },
  {
    id: "5",
    title: "Rise of Titans",
    poster: moviePoster5,
    genre: ["Action", "Superhero"],
    rating: 8.5,
    duration: "2h 35min",
    language: "English",
    releaseDate: "2024",
    description: "Earth's mightiest hero must face his greatest challenge yet as an unstoppable threat emerges from the shadows.",
    isFeatured: false,
  },
  {
    id: "6",
    title: "Summer Vibes",
    poster: moviePoster6,
    genre: ["Comedy", "Romance"],
    rating: 7.4,
    duration: "1h 50min",
    language: "English",
    releaseDate: "2024",
    description: "A group of friends embark on an unforgettable beach vacation filled with laughter, love, and unexpected adventures.",
    isFeatured: false,
  },
];

export const genres = [
  "All",
  "Action",
  "Sci-Fi",
  "Romance",
  "Drama",
  "Horror",
  "Thriller",
  "Animation",
  "Family",
  "Comedy",
  "Superhero",
];

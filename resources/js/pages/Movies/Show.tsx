import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/layouts/public/PublicLayout';
import { Button } from '@/components/ui/button';

interface Actor {
  name: string;
  character: string;
  profile_path: string | null;
}

interface Genre {
  id: number;
  name: string;
}

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  overview: string;
  runtime: number | null;
  genres: Genre[];
  is_favorite: boolean;
}

interface Props {
  movie: Movie;
  actors: Actor[];
}

export default function MovieShow({ movie, actors }: Props) {
  const toggleFavorite = () => {
    router.post(`/movies/${movie.id}/toggle-favorite`, {}, {
      preserveState: true,
      preserveScroll: true,
    });
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatRuntime = (minutes: number | null) => {
    if (!minutes) return '';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const imageUrl = (path: string | null, size: string = 'w500') => {
    return path ? `https://image.tmdb.org/t/p/${size}${path}` : '/placeholder-movie-poster.jpg';
  };

  return (
    <PublicLayout>
      <Head title={movie.title} />
      
      <div className="relative min-h-screen">
        {/* Blurred Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ 
            backgroundImage: `url(${imageUrl(movie.backdrop_path, 'original')})`,
            filter: 'blur(5px)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        {/* Semi-transparent overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-60 z-0"></div>
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Movie Poster */}
            <div className="md:w-1/3 flex justify-center">
              <img 
                src={imageUrl(movie.poster_path, 'w500')}
                alt={movie.title}
                className="rounded-lg shadow-xl max-w-full h-auto"
              />
            </div>
            
            {/* Movie Details */}
            <div className="md:w-2/3 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {movie.genres.map(genre => (
                      <span 
                        key={genre.id} 
                        className="bg-blue-600 bg-opacity-50 px-3 py-1 rounded-full text-sm"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={toggleFavorite}
                  className={`p-3 ${movie.is_favorite ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-600 hover:bg-gray-700'}`}
                >
                  {movie.is_favorite ? '❤️ Favorited' : '🤍 Add to Favorites'}
                </Button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-300">
                  {movie.release_date ? formatDate(movie.release_date) : 'N/A'} 
                  {movie.runtime ? ` • ${formatRuntime(movie.runtime)}` : ''}
                </p>
                <p className="text-yellow-400 text-xl mt-1">
                  ⭐ {movie.vote_average.toFixed(1)}/10
                </p>
              </div>
              
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-3">Overview</h2>
                <p className="text-gray-200 leading-relaxed">{movie.overview}</p>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold mb-3">Top Cast</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {actors.map((actor, index) => (
                    <div key={index} className="text-center">
                      <div className="aspect-square w-full overflow-hidden rounded-lg mb-2">
                        {actor.profile_path ? (
                          <img 
                            src={imageUrl(actor.profile_path, 'w200')}
                            alt={actor.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                            <span className="text-gray-400 text-xs">No Image</span>
                          </div>
                        )}
                      </div>
                      <h3 className="font-semibold truncate">{actor.name}</h3>
                      <p className="text-sm text-gray-400 truncate">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8">
            <Link href="/movies" className="text-blue-400 hover:text-blue-300">
              ← Back to Movies
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
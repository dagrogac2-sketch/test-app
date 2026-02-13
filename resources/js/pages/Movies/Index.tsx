import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout from '@/layouts/public/PublicLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  overview: string;
  is_favorite: boolean;
}

interface Props {
  movies: Movie[];
  currentPage: number;
  totalPages: number;
  searchQuery: string;
}

export default function MoviesIndex({ movies, currentPage, totalPages, searchQuery }: Props) {
  const [query, setQuery] = useState(searchQuery);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.get('/movies', { search: query });
  };

  const toggleFavorite = (movieId: number) => {
    router.post(`/movies/${movieId}/toggle-favorite`, {}, {
      preserveState: true,
      preserveScroll: true,
    });
  };

  const formatReleaseDate = (dateString: string) => {
    if (!dateString) return '';
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const imageUrl = (path: string | null) => {
    return path ? `https://image.tmdb.org/t/p/w500${path}` : '/placeholder-movie-poster.jpg';
  };

  return (
    <PublicLayout>
      <Head title="Movies" />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Browse Movies</h1>
        
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-8 flex gap-2">
          <Input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-grow"
          />
          <Button type="submit">Search</Button>
          {searchQuery && (
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => {
                setQuery('');
                router.get('/movies', {});
              }}
            >
              Clear
            </Button>
          )}
        </form>
        
        {/* Movies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <Link href={`/movies/${movie.id}`}>
                <img 
                  src={imageUrl(movie.poster_path)} 
                  alt={movie.title} 
                  className="w-full h-64 object-cover"
                />
              </Link>
              
              <div className="p-4">
                <Link href={`/movies/${movie.id}`}>
                  <h3 className="font-bold text-lg mb-1 line-clamp-1 text-black">{movie.title}</h3>
                </Link>
                
                <p className="text-gray-700 text-sm mb-2">
                  {movie.release_date ? formatReleaseDate(movie.release_date) : 'N/A'}
                </p>
                
                <div className="flex justify-between items-center">
                  <span className="text-yellow-600 font-semibold">
                    ⭐ {movie.vote_average.toFixed(1)}
                  </span>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleFavorite(movie.id);
                    }}
                    className={`p-2 ${movie.is_favorite ? 'text-red-500' : 'text-gray-400'}`}
                  >
                    {movie.is_favorite ? '❤️' : '🤍'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = i + 1;
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? 'default' : 'outline'}
                  onClick={() => router.get('/movies', { page: pageNum, search: searchQuery })}
                >
                  {pageNum}
                </Button>
              );
            })}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
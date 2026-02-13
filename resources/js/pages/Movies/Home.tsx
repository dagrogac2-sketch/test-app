import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/public/PublicLayout';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <PublicLayout>
      <Head title="CineDB" />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Welcome to CineDB</h1>
          <p className="text-lg text-gray-600 mb-10">
            Discover your next favorite movie or keep track of the ones you love.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/movies">
              <Button size="lg" className="px-8 py-6 text-lg">
                Browse Movies
              </Button>
            </Link>
            
            <Link href="/favorites">
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                View Favorites
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-3">Browse Movies</h2>
            <p className="text-gray-600 mb-4">
              Explore thousands of movies from the TMDB database. Search by title, genre, or year.
            </p>
            <Link href="/movies">
              <Button variant="link" className="text-blue-600 p-0 h-auto">
                Start browsing →
              </Button>
            </Link>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-3">Your Favorites</h2>
            <p className="text-gray-600 mb-4">
              Keep track of movies you love. Save them to your personal favorites list.
            </p>
            <Link href="/favorites">
              <Button variant="link" className="text-blue-600 p-0 h-auto">
                View favorites →
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
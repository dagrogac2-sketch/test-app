<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use App\Services\TmdbService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

class MovieController extends Controller
{
    protected TmdbService $tmdbService;

    public function __construct(TmdbService $tmdbService)
    {
        $this->tmdbService = $tmdbService;
    }

    /**
     * Display the home page
     */
    public function index(Request $request)
    {
        // If there's a search query or pagination, show the movie index
        $page = $request->get('page', 1);
        $searchQuery = $request->get('search', '');
        
        if (!empty($searchQuery) || $page > 1) {
            return $this->showMovieIndex($request);
        }
        
        // Otherwise, show the home page
        return Inertia::render('Movies/Home');
    }
    
    /**
     * Display the main movie browsing page
     */
    public function showMovieIndex(Request $request)
    {
        $page = $request->get('page', 1);
        $searchQuery = $request->get('search', '');
        
        if (!empty($searchQuery)) {
            $moviesData = $this->tmdbService->searchMovies($searchQuery, $page);
        } else {
            $moviesData = $this->tmdbService->getPopularMovies($page);
        }

        $movies = collect($moviesData['results'])->map(function ($movie) {
            return [
                'id' => $movie['id'],
                'title' => $movie['title'],
                'poster_path' => $movie['poster_path'],
                'release_date' => $movie['release_date'],
                'vote_average' => $movie['vote_average'],
                'overview' => $movie['overview'],
                'is_favorite' => Favorite::where('tmdb_id', $movie['id'])->exists(),
            ];
        });

        return Inertia::render('Movies/Index', [
            'movies' => $movies,
            'currentPage' => $page,
            'totalPages' => $moviesData['total_pages'] ?? 1,
            'searchQuery' => $searchQuery,
        ]);
    }

    /**
     * Display movie details page
     */
    public function show(int $id)
    {
        $movie = $this->tmdbService->getMovieDetails($id);
        $credits = $this->tmdbService->getMovieCredits($id);
        
        // Extract actors (first 10)
        $actors = collect($credits['cast'])
            ->take(10)
            ->map(function ($person) {
                return [
                    'name' => $person['name'],
                    'character' => $person['character'],
                    'profile_path' => $person['profile_path'],
                ];
            })
            ->toArray();

        $isFavorite = Favorite::where('tmdb_id', $id)->exists();

        return Inertia::render('Movies/Show', [
            'movie' => [
                'id' => $movie['id'],
                'title' => $movie['title'],
                'poster_path' => $movie['poster_path'],
                'backdrop_path' => $movie['backdrop_path'],
                'release_date' => $movie['release_date'],
                'vote_average' => $movie['vote_average'],
                'overview' => $movie['overview'],
                'runtime' => $movie['runtime'],
                'genres' => $movie['genres'],
                'is_favorite' => $isFavorite,
            ],
            'actors' => $actors,
        ]);
    }

    /**
     * Toggle favorite status for a movie
     */
    public function toggleFavorite(int $id)
    {
        $movie = $this->tmdbService->getMovieDetails($id);
        
        $favorite = Favorite::where('tmdb_id', $id)->first();
        
        if ($favorite) {
            $favorite->delete();
            $isFavorite = false;
        } else {
            Favorite::create([
                'tmdb_id' => $movie['id'],
                'title' => $movie['title'],
                'overview' => $movie['overview'],
                'poster_path' => $movie['poster_path'],
                'backdrop_path' => $movie['backdrop_path'],
                'release_date' => $movie['release_date'],
                'vote_average' => $movie['vote_average'],
            ]);
            
            $isFavorite = true;
        }
        
        // Return an Inertia response to refresh the current page
        return back()->with('is_favorite', $isFavorite);
    }

    /**
     * Display favorites page
     */
    public function favorites()
    {
        $favorites = Favorite::orderBy('created_at', 'desc')->get();
        
        return Inertia::render('Movies/Favorites', [
            'favorites' => $favorites,
        ]);
    }
}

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

        // Check if the API returned an error
        if (isset($moviesData['success']) && $moviesData['success'] === false) {
            // Handle API error - maybe show an empty list or error message
            return Inertia::render('Movies/Index', [
                'movies' => collect([]),
                'currentPage' => $page,
                'totalPages' => 0,
                'searchQuery' => $searchQuery,
            ]);
        }

        // Check if 'results' key exists in the response
        $results = $moviesData['results'] ?? [];
        $movies = collect($results)->map(function ($movie) {
            return [
                'id' => $movie['id'] ?? null,
                'title' => $movie['title'] ?? 'Unknown Title',
                'poster_path' => $movie['poster_path'] ?? null,
                'release_date' => $movie['release_date'] ?? null,
                'vote_average' => $movie['vote_average'] ?? 0,
                'overview' => $movie['overview'] ?? 'No overview available',
                'is_favorite' => isset($movie['id']) ? Favorite::where('tmdb_id', $movie['id'])->exists() : false,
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
        
        // Check if movie details were retrieved successfully
        if (isset($movie['success']) && $movie['success'] === false) {
            abort(404, 'Movie not found');
        }
        
        // Extract actors (first 10)
        $actors = collect($credits['cast'] ?? [])
            ->take(10)
            ->map(function ($person) {
                return [
                    'name' => $person['name'] ?? 'Unknown Actor',
                    'character' => $person['character'] ?? 'Unknown Character',
                    'profile_path' => $person['profile_path'] ?? null,
                ];
            })
            ->toArray();

        $isFavorite = Favorite::where('tmdb_id', $id)->exists();

        return Inertia::render('Movies/Show', [
            'movie' => [
                'id' => $movie['id'] ?? null,
                'title' => $movie['title'] ?? 'Unknown Title',
                'poster_path' => $movie['poster_path'] ?? null,
                'backdrop_path' => $movie['backdrop_path'] ?? null,
                'release_date' => $movie['release_date'] ?? null,
                'vote_average' => $movie['vote_average'] ?? 0,
                'overview' => $movie['overview'] ?? 'No overview available',
                'runtime' => $movie['runtime'] ?? null,
                'genres' => $movie['genres'] ?? [],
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

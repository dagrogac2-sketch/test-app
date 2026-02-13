<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class TmdbService
{
    private string $apiKey;
    private string $baseUrl;

    public function __construct()
    {
        $this->apiKey = config('services.tmdb.api_key');
        $this->baseUrl = 'https://api.themoviedb.org/3';
    }

    /**
     * Make an HTTP request to the TMDB API
     */
    private function makeRequest(string $endpoint, array $params = [])
    {
        try {
            // On Windows systems, sometimes SSL verification fails
            // We'll catch the exception and retry without SSL verification
            $response = Http::get($this->baseUrl . $endpoint, array_merge(['api_key' => $this->apiKey], $params));
        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            // If SSL verification failed, retry without it (development only)
            if (str_contains($e->getMessage(), 'SSL certificate problem')) {
                $response = Http::withOptions([
                    'verify' => false
                ])->get($this->baseUrl . $endpoint, array_merge(['api_key' => $this->apiKey], $params));
            } else {
                // Return an error response if other connection issues occur
                return ['success' => false, 'error' => $e->getMessage()];
            }
        }
        
        // Check if the response has an error from TMDB API
        $responseData = $response->json();
        
        // If TMDB returns an error (like invalid API key), it will have 'status_code' and 'status_message'
        if (isset($responseData['status_code'])) {
            return [
                'success' => false, 
                'error' => $responseData['status_message'] ?? 'TMDB API Error',
                'results' => []
            ];
        }
        
        return $responseData;
    }

    /**
     * Get popular movies
     */
    public function getPopularMovies(int $page = 1)
    {
        return $this->makeRequest('/movie/popular', [
            'language' => 'en-US',
            'page' => $page,
        ]);
    }

    /**
     * Search movies by query
     */
    public function searchMovies(string $query, int $page = 1)
    {
        return $this->makeRequest('/search/movie', [
            'language' => 'en-US',
            'query' => $query,
            'page' => $page,
        ]);
    }

    /**
     * Get movie details by ID
     */
    public function getMovieDetails(int $id)
    {
        return $this->makeRequest("/movie/{$id}", [
            'language' => 'en-US',
        ]);
    }

    /**
     * Get movie credits (actors)
     */
    public function getMovieCredits(int $id)
    {
        return $this->makeRequest("/movie/{$id}/credits");
    }

    /**
     * Get movie images
     */
    public function getMovieImages(int $id)
    {
        return $this->makeRequest("/movie/{$id}/images");
    }
}
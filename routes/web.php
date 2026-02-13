<?php

use App\Http\Controllers\Auth\GoogleAuthController;
use App\Http\Controllers\MovieController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', [MovieController::class, 'index'])->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Movie routes
Route::get('/movies', [MovieController::class, 'showMovieIndex'])->name('movies.index');
Route::get('/movies/{id}', [MovieController::class, 'show'])->name('movies.show');
Route::post('/movies/{id}/toggle-favorite', [MovieController::class, 'toggleFavorite'])->name('movies.toggle-favorite');
Route::delete('/movies/{id}/toggle-favorite', [MovieController::class, 'toggleFavorite'])->name('movies.remove-favorite');
Route::get('/favorites', [MovieController::class, 'favorites'])->name('movies.favorites');

// Google Auth routes
Route::get('/auth/google', [GoogleAuthController::class, 'redirectToGoogle'])->name('auth.google');
Route::get('/auth/google/callback', [GoogleAuthController::class, 'handleGoogleCallback']);

require __DIR__.'/settings.php';

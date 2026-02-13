<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;

class GoogleAuthController extends Controller
{
    /**
     * Redirect the user to the Google authentication page.
     *
     * @return \Illuminate\Http\Response
     */
    public function redirectToGoogle()
    {
        return Socialite::driver('google')->redirect();
    }

    /**
     * Obtain the user information from Google.
     *
     * @return \Illuminate\Http\Response
     */
    public function handleGoogleCallback()
    {
        try {
            $user = Socialite::driver('google')->user();
            
            // Find or create user
            $existingUser = User::where('email', $user->getEmail())->first();
            
            if ($existingUser) {
                // Log the user in
                Auth::login($existingUser, true);
            } else {
                // Create a new user
                $newUser = User::create([
                    'name' => $user->getName(),
                    'email' => $user->getEmail(),
                    'google_id' => $user->getId(),
                    'password' => bcrypt('password'), // Generate a random password
                ]);
                
                Auth::login($newUser, true);
            }

            return redirect()->intended('/dashboard');
        } catch (\Exception $e) {
            // Log the error
            \Log::error('Google authentication error: ' . $e->getMessage());
            
            return redirect('/login')->withErrors([
                'google' => 'Unable to authenticate with Google. Please try again.'
            ]);
        }
    }
}

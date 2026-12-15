<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Contact form: at most 5 submissions per minute and 20 per day from one IP.
        RateLimiter::for('contact', function (Request $request) {
            $tooMany = fn () => response()->json([
                'message' => 'Too many submissions. Please wait a moment and try again.',
            ], 429);

            return [
                Limit::perMinute(5)->by('minute:'.$request->ip())->response($tooMany),
                Limit::perDay(20)->by('day:'.$request->ip())->response($tooMany),
            ];
        });
    }
}

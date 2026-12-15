<?php

use App\Http\Controllers\Api\ContactMessageController;
use Illuminate\Support\Facades\Route;

Route::post('/contact', [ContactMessageController::class, 'store'])
    ->middleware('throttle:contact')
    ->name('contact.store');

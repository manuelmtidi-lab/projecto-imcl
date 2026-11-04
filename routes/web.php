<?php

use App\Http\Controllers\Admin\NoticiaController;
use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'instituicao' => 'Nome da instituição',
    ]);
});

Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout']);

Route::middleware('auth')->prefix('admin')->group(function () {
    Route::get('/', fn () => Inertia::render('Admin/Dashboard'));
    Route::resource('noticias', NoticiaController::class)->except('show');
});
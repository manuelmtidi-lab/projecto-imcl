<?php

use App\Http\Controllers\Admin\NoticiaController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\Admin\PaginaController;
use App\Http\Controllers\PaginaPublicaController;
use App\Http\Controllers\Admin\DashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::get('/', [HomeController::class, 'index']);
Route::get('/p/{slug}', [PaginaPublicaController::class, 'show']);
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
    Route::get('/', [DashboardController::class, 'index']);
    Route::resource('noticias', NoticiaController::class)->except('show');
    Route::resource('paginas', PaginaController::class)->except('show');
});
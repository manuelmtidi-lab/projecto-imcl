<?php

use App\Http\Controllers\InicioController;
use App\Http\Controllers\MensagemController;
use App\Http\Controllers\NoticiaPublicaController;
use App\Http\Controllers\Admin;

use Illuminate\Support\Facades\Route;

Route::get('/', [InicioController::class, 'index'])->name('inicio');
Route::post('/contacto', [MensagemController::class, 'store'])->name('contacto.store');
Route::get('noticias', [NoticiaPublicaController::class, 'index'])->name('noticias.index');
Route::get('noticias/{noticia:slug}', [NoticiaPublicaController::class, 'show'])->name('noticias.show');

Route::prefix('admin')->name('admin.')->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('login', [Admin\AuthController::class, 'create'])->name('login');
        Route::post('login', [Admin\AuthController::class, 'store']);
    });

    Route::middleware('auth')->group(function () {
        Route::get('/', Admin\PainelController::class)->name('painel');
        Route::post('logout', [Admin\AuthController::class, 'destroy'])->name('logout');
        Route::resource('cursos', Admin\CursoController::class)->except('show');
        Route::resource('noticias', Admin\NoticiaController::class)->except('show');
        Route::resource('professores', Admin\ProfessorController::class)->parameters(['professores' => 'professor'])->except('show');
        Route::resource('alunos', Admin\AlunoController::class)->except('show');
        Route::resource('directores', Admin\DirectorController::class)
            ->parameters(['directores' => 'director'])
            ->except('show');
        Route::resource('outorgas', Admin\OutorgaController::class)->except('show');
    });
    Route::get('definicoes', [Admin\DefinicaoController::class, 'edit'])->name('definicoes.edit');
    Route::put('definicoes', [Admin\DefinicaoController::class, 'update'])->name('definicoes.update');
    Route::resource('mensagens', Admin\MensagemController::class)
        ->parameters(['mensagens' => 'mensagem'])
        ->only(['index', 'show', 'destroy']);
    Route::post('definicoes/logo', [Admin\DefinicaoController::class, 'logo'])->name('definicoes.logo');
    Route::delete('definicoes/logo', [Admin\DefinicaoController::class, 'removerLogo'])->name('definicoes.logo.remover');
});

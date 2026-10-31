<?php

use Illuminate\Support\Facades\Route;
use inertia\inertia;

Route::get('/', function () {
    return inertia::render('welcome', ['instituicao' => 'Nome da instituicao']);
});

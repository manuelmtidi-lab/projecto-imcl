<?php

namespace App\Http\Controllers;

use App\Models\Noticia;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        return Inertia::render('home', [
            'ultimas' => Noticia::whereNotNull('publicado_em')
                ->latest('publicado_em')
                ->take(3)
                ->get(['id', 'titulo', 'slug', 'resumo', 'imagem', 'publicado_em']),
        ]);
    }
}
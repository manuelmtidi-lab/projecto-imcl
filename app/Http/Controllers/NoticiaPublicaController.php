<?php

namespace App\Http\Controllers;

use App\Models\Noticia;
use Inertia\Inertia;

class NoticiaPublicaController extends Controller
{
    public function index()
    {
        return Inertia::render('noticias/index', [
            'noticias' => Noticia::where('publicada', true)
                ->orderByDesc('publicada_em')->orderByDesc('id')->paginate(9),
        ]);
    }

    public function show(Noticia $noticia)
    {
        abort_unless($noticia->publicada, 404);

        return Inertia::render('noticias/show', [
            'noticia' => $noticia,
            'outras'  => Noticia::where('publicada', true)
                ->where('id', '!=', $noticia->id)
                ->orderByDesc('publicada_em')->take(3)
                ->get(['id', 'titulo', 'slug', 'publicada_em']),
        ]);
    }
}
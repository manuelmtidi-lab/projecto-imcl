<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Noticia;
use App\Models\Pagina;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'noticias'   => Noticia::count(),
                'publicadas' => Noticia::whereNotNull('publicado_em')->count(),
                'rascunhos'  => Noticia::whereNull('publicado_em')->count(),
                'paginas'    => Pagina::count(),
            ],
            'recentes' => Noticia::latest()
                ->take(5)
                ->get(['id', 'titulo', 'publicado_em']),
        ]);
    }
}
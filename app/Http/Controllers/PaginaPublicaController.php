<?php

namespace App\Http\Controllers;

use App\Models\Pagina;
use Inertia\Inertia;

class PaginaPublicaController extends Controller
{
    public function show(string $slug)
    {
        $pagina = Pagina::where('slug', $slug)
            ->where('publicada', true)
            ->firstOrFail();

        return Inertia::render('pagina', [
            'pagina' => $pagina,
        ]);
    }
}
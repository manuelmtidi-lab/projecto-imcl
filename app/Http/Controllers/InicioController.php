<?php

namespace App\Http\Controllers;

use App\Models\{Aluno, Curso, Director, Noticia, Outorga, Professor};
use Inertia\Controller;
use Inertia\Inertia;

class InicioController extends Controller
{
    public function index()
    {
         return Inertia::render('landing/landing', [
             'logo' => public_path('logo_itcl.png'),
         ]);
        // return Inertia::render('inicio', [
        //     'cursos'      => Curso::where('activo', true)->orderBy('ordem')->get(),
        //     'directores'  => Director::orderByDesc('actual')->orderByDesc('inicio')->get(),
        //     'professores' => Professor::orderByDesc('melhor')->get(),
        //     'alunos'      => Aluno::orderByDesc('melhor')->get(),
        //     'outorgas'    => Outorga::orderByDesc('ano')->get(),
        //     'noticias'    => Noticia::where('publicada', true)
        //                         ->orderByDesc('publicada_em')->take(3)->get(),
        // ]);
    }
}
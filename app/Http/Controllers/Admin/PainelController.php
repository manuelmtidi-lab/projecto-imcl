<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\{Aluno, Curso, Mensagem, Noticia, Professor};
use Inertia\Inertia;

class PainelController extends Controller
{
    public function __invoke()
    {
        return Inertia::render('admin/painel', [
            'totais' => [
                'cursos'          => Curso::count(),
                'professores'     => Professor::count(),
                'alunos'          => Aluno::count(),
                'noticias'        => Noticia::count(),
                'mensagens_novas' => Mensagem::where('lida', false)->count(),
            ],
        ]);
    }
}
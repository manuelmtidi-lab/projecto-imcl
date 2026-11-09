<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Curso;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CursoController extends Controller
{
    private function regras(): array
    {
        return [
            'nome'      => 'required|string|max:255',
            'descricao' => 'nullable|string|max:1000',
            'nivel'     => 'required|string|max:255',
            'ordem'     => 'nullable|integer|min:0',
            'activo'    => 'boolean',
        ];
    }

    public function index()
    {
        return Inertia::render('admin/cursos/index', [
            'cursos' => Curso::orderBy('ordem')->orderBy('nome')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/cursos/form', ['curso' => null]);
    }

    public function store(Request $request)
    {
        $dados = $request->validate($this->regras());
        $dados['ordem'] = $dados['ordem'] ?? 0;

        Curso::create($dados);

        return redirect('/admin/cursos')->with('sucesso', 'Curso criado.');
    }

    public function edit(Curso $curso)
    {
        return Inertia::render('admin/cursos/form', ['curso' => $curso]);
    }

    public function update(Request $request, Curso $curso)
    {
        $dados = $request->validate($this->regras());
        $dados['ordem'] = $dados['ordem'] ?? 0;

        $curso->update($dados);

        return redirect('/admin/cursos')->with('sucesso', 'Curso actualizado.');
    }

    public function destroy(Curso $curso)
    {
        $curso->delete();

        return redirect('/admin/cursos')->with('sucesso', 'Curso apagado.');
    }
}
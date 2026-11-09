<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Professor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProfessorController extends Controller
{
    private function regras(): array
    {
        return [
            'nome'       => 'required|string|max:255',
            'disciplina' => 'required|string|max:255',
            'area'       => 'required|in:comercial,contab,info',
            'descricao'  => 'nullable|string|max:1000',
            'foto'       => 'nullable|image|max:2048',
            'desde'      => 'nullable|integer|min:1900|max:' . date('Y'),
            'melhor'     => 'boolean',
        ];
    }

    public function index()
    {
        return Inertia::render('admin/professores/index', [
            'professores' => Professor::orderBy('nome')->paginate(10),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/professores/form', ['professor' => null]);
    }

    public function store(Request $request)
    {
        $dados = $request->validate($this->regras());

        if ($request->hasFile('foto')) {
            $dados['foto'] = $request->file('foto')->store('professores', 'public');
        } else {
            unset($dados['foto']);
        }

        Professor::create($dados);

        return redirect('/admin/professores')->with('sucesso', 'Professor criado.');
    }

    public function edit(Professor $professor)
    {
        return Inertia::render('admin/professores/form', ['professor' => $professor]);
    }

    public function update(Request $request, Professor $professor)
    {
        $dados = $request->validate($this->regras());

        if ($request->hasFile('foto')) {
            if ($professor->foto) {
                Storage::disk('public')->delete($professor->foto);
            }
            $dados['foto'] = $request->file('foto')->store('professores', 'public');
        } else {
            unset($dados['foto']);
        }

        $professor->update($dados);

        return redirect('/admin/professores')->with('sucesso', 'Professor actualizado.');
    }

    public function destroy(Professor $professor)
    {
        if ($professor->foto) {
            Storage::disk('public')->delete($professor->foto);
        }

        $professor->delete();

        return redirect('/admin/professores')->with('sucesso', 'Professor apagado.');
    }
}
<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Aluno;
use App\Models\Curso;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AlunoController extends Controller
{
    private const CLASSES = ['10ª', '11ª', '12ª'];

    private function regras(): array
    {
        return [
            'nome'        => 'required|string|max:255',
            'curso'       => 'required|string|max:255',
            'classe'      => ['required', Rule::in(self::CLASSES)],
            'descricao'   => 'nullable|string|max:1000',
            'foto'        => 'nullable|image|max:2048',
            'ano_lectivo' => ['required', 'regex:/^\d{4}\/\d{4}$/'],
            'melhor'      => 'boolean',
        ];
    }

    private function opcoes(): array
    {
        return [
            'cursos'  => Curso::orderBy('ordem')->orderBy('nome')->pluck('nome'),
            'classes' => self::CLASSES,
        ];
    }

    public function index()
    {
        return Inertia::render('admin/alunos/index', [
            'alunos' => Aluno::orderByDesc('ano_lectivo')->orderBy('nome')->paginate(10),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/alunos/form', ['aluno' => null, ...$this->opcoes()]);
    }

    public function store(Request $request)
    {
        $dados = $request->validate($this->regras());

        if ($request->hasFile('foto')) {
            $dados['foto'] = $request->file('foto')->store('alunos', 'public');
        } else {
            unset($dados['foto']);
        }

        Aluno::create($dados);

        return redirect('/admin/alunos')->with('sucesso', 'Aluno criado.');
    }

    public function edit(Aluno $aluno)
    {
        return Inertia::render('admin/alunos/form', ['aluno' => $aluno, ...$this->opcoes()]);
    }

    public function update(Request $request, Aluno $aluno)
    {
        $dados = $request->validate($this->regras());

        if ($request->hasFile('foto')) {
            if ($aluno->foto) {
                Storage::disk('public')->delete($aluno->foto);
            }
            $dados['foto'] = $request->file('foto')->store('alunos', 'public');
        } else {
            unset($dados['foto']);
        }

        $aluno->update($dados);

        return redirect('/admin/alunos')->with('sucesso', 'Aluno actualizado.');
    }

    public function destroy(Aluno $aluno)
    {
        if ($aluno->foto) {
            Storage::disk('public')->delete($aluno->foto);
        }

        $aluno->delete();

        return redirect('/admin/alunos')->with('sucesso', 'Aluno apagado.');
    }
}
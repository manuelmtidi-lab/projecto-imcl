<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Director;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class DirectorController extends Controller
{
    private function regras(): array
    {
        $ano = date('Y');

        return [
            'nome'      => 'required|string|max:255',
            'descricao' => 'nullable|string|max:1000',
            'foto'      => 'nullable|image|max:2048',
            'actual'    => 'boolean',
            'inicio'    => "nullable|integer|min:1900|max:$ano",
            'fim'       => "nullable|integer|min:1900|max:$ano|gte:inicio",
        ];
    }

    // Só pode haver um director actual, e o actual não tem ano de fim
    private function tratarActual(array $dados, ?Director $director = null): array
    {
        if ($dados['actual'] ?? false) {
            Director::where('actual', true)
                ->when($director, fn ($q) => $q->where('id', '!=', $director->id))
                ->update(['actual' => false]);

            $dados['fim'] = null;
        }

        return $dados;
    }

    public function index()
    {
        return Inertia::render('admin/directores/index', [
            'directores' => Director::orderByDesc('actual')->orderByDesc('inicio')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/directores/form', ['director' => null]);
    }

    public function store(Request $request)
    {
        $dados = $this->tratarActual($request->validate($this->regras()));

        if ($request->hasFile('foto')) {
            $dados['foto'] = $request->file('foto')->store('directores', 'public');
        } else {
            unset($dados['foto']);
        }

        Director::create($dados);

        return redirect('/admin/directores')->with('sucesso', 'Director criado.');
    }

    public function edit(Director $director)
    {
        return Inertia::render('admin/directores/form', ['director' => $director]);
    }

    public function update(Request $request, Director $director)
    {
        $dados = $this->tratarActual($request->validate($this->regras()), $director);

        if ($request->hasFile('foto')) {
            if ($director->foto) {
                Storage::disk('public')->delete($director->foto);
            }
            $dados['foto'] = $request->file('foto')->store('directores', 'public');
        } else {
            unset($dados['foto']);
        }

        $director->update($dados);

        return redirect('/admin/directores')->with('sucesso', 'Director actualizado.');
    }

    public function destroy(Director $director)
    {
        if ($director->foto) {
            Storage::disk('public')->delete($director->foto);
        }

        $director->delete();

        return redirect('/admin/directores')->with('sucesso', 'Director apagado.');
    }
}
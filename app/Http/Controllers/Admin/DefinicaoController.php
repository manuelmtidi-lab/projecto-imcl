<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Definicao;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class DefinicaoController extends Controller
{
    private function regras(): array
    {
        return [
            'hero_titulo'      => 'nullable|string|max:255',
            'hero_texto'       => 'nullable|string|max:1000',
            'hero_frase'       => 'nullable|string|max:255',
            'sobre_titulo'     => 'nullable|string|max:255',
            'sobre_texto'      => 'nullable|string|max:2000',
            'sobre_destaques'  => 'nullable|string|max:2000',
            'stat_anos'        => 'nullable|integer|min:0|max:1000000',
            'stat_alunos'      => 'nullable|integer|min:0|max:1000000',
            'stat_professores' => 'nullable|integer|min:0|max:1000000',
            'stat_cursos'      => 'nullable|integer|min:0|max:1000000',
            'endereco'         => 'nullable|string|max:255',
            'telefone'         => 'nullable|string|max:50',
            'email'            => 'nullable|email|max:255',
            'horario'          => 'nullable|string|max:255',
        ];
    }

    public function edit()
    {
        return Inertia::render('admin/definicoes', [
            'definicoes' => Definicao::pluck('valor', 'chave'),
        ]);
    }

    public function update(Request $request)
    {
        $dados = $request->validate($this->regras());

        foreach ($dados as $chave => $valor) {
            Definicao::updateOrCreate(['chave' => $chave], ['valor' => $valor]);
        }

        return back()->with('sucesso', 'Definições guardadas.');
    }

    public function logo(Request $request)
{
    $request->validate(['logo' => 'required|image|max:2048']);

    $actual = Definicao::where('chave', 'logo')->value('valor');
    if ($actual) {
        Storage::disk('public')->delete($actual);
    }

    $caminho = $request->file('logo')->store('logo', 'public');
    Definicao::updateOrCreate(['chave' => 'logo'], ['valor' => $caminho]);

    return back()->with('sucesso', 'Logótipo actualizado.');
}

public function removerLogo()
{
    $actual = Definicao::where('chave', 'logo')->value('valor');
    if ($actual) {
        Storage::disk('public')->delete($actual);
    }

    Definicao::where('chave', 'logo')->delete();

    return back()->with('sucesso', 'Logótipo original reposto.');
}
}
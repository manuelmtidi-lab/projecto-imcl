<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Noticia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class NoticiaController extends Controller
{
    private function regras(): array
    {
        return [
            'titulo'       => 'required|string|max:255',
            'resumo'       => 'required|string|max:500',
            'conteudo'     => 'nullable|string',
            'imagem'       => 'nullable|image|max:2048',
            'publicada_em' => 'required|date',
            'publicada'    => 'boolean',
        ];
    }

    private function slugUnico(string $titulo): string
    {
        $base = Str::slug($titulo);
        $slug = $base;
        $i = 2;

        while (Noticia::where('slug', $slug)->exists()) {
            $slug = "$base-$i";
            $i++;
        }

        return $slug;
    }

    public function index()
    {
        return Inertia::render('admin/noticias/index', [
            'noticias' => Noticia::orderByDesc('publicada_em')->orderByDesc('id')->paginate(10),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/noticias/form', ['noticia' => null]);
    }

    public function store(Request $request)
    {
        $dados = $request->validate($this->regras());
        $dados['slug'] = $this->slugUnico($dados['titulo']);

        if ($request->hasFile('imagem')) {
            $dados['imagem'] = $request->file('imagem')->store('noticias', 'public');
        } else {
            unset($dados['imagem']);
        }

        Noticia::create($dados);

        return redirect('/admin/noticias')->with('sucesso', 'Notícia criada.');
    }

    public function edit(Noticia $noticia)
    {
        return Inertia::render('admin/noticias/form', ['noticia' => $noticia]);
    }

    public function update(Request $request, Noticia $noticia)
    {
        $dados = $request->validate($this->regras());

        if ($request->hasFile('imagem')) {
            if ($noticia->imagem) {
                Storage::disk('public')->delete($noticia->imagem);
            }
            $dados['imagem'] = $request->file('imagem')->store('noticias', 'public');
        } else {
            unset($dados['imagem']);
        }

        $noticia->update($dados);

        return redirect('/admin/noticias')->with('sucesso', 'Notícia actualizada.');
    }

    public function destroy(Noticia $noticia)
    {
        if ($noticia->imagem) {
            Storage::disk('public')->delete($noticia->imagem);
        }

        $noticia->delete();

        return redirect('/admin/noticias')->with('sucesso', 'Notícia apagada.');
    }
}
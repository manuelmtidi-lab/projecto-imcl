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
    public function index()
    {
        return Inertia::render('Admin/noticias/index', [
            'noticias' => Noticia::latest()->paginate(10),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/noticias/create');
    }

    public function store(Request $request)
    {
        $dados = $this->validar($request);

        $dados['slug'] = $this->gerarSlug($dados['titulo']);
        $dados['publicado_em'] = $request->boolean('publicado') ? now() : null;

        if ($request->hasFile('imagem')) {
            $dados['imagem'] = $request->file('imagem')->store('noticias', 'public');
        } else {
            unset($dados['imagem']);
        }

        unset($dados['publicado']);
        Noticia::create($dados);

        return redirect('/admin/noticias');
    }

    public function edit(Noticia $noticia)
    {
        return Inertia::render('Admin/noticias/edit', [
            'noticia' => $noticia,
        ]);
    }

    public function update(Request $request, Noticia $noticia)
    {
        $dados = $this->validar($request);

        $dados['slug'] = $this->gerarSlug($dados['titulo'], $noticia->id);
        $dados['publicado_em'] = $request->boolean('publicado')
            ? ($noticia->publicado_em ?? now())
            : null;

        if ($request->hasFile('imagem')) {
            if ($noticia->imagem) {
                Storage::disk('public')->delete($noticia->imagem);
            }
            $dados['imagem'] = $request->file('imagem')->store('noticias', 'public');
        } else {
            unset($dados['imagem']);
        }

        unset($dados['publicado']);
        $noticia->update($dados);

        return redirect('/admin/noticias');
    }

    public function destroy(Noticia $noticia)
    {
        if ($noticia->imagem) {
            Storage::disk('public')->delete($noticia->imagem);
        }
        $noticia->delete();

        return redirect('/admin/noticias');
    }

    private function validar(Request $request): array
    {
        return $request->validate([
            'titulo'    => 'required|string|max:255',
            'resumo'    => 'nullable|string|max:500',
            'conteudo'  => 'required|string',
            'imagem'    => 'nullable|image|max:2048',
            'publicado' => 'nullable|boolean',
        ]);
    }

    private function gerarSlug(string $titulo, ?int $ignorarId = null): string
    {
        $base = Str::slug($titulo);
        $slug = $base;
        $i = 1;

        while (Noticia::where('slug', $slug)
            ->when($ignorarId, fn ($q) => $q->where('id', '!=', $ignorarId))
            ->exists()) {
            $slug = $base . '-' . $i++;
        }

        return $slug;
    }
}
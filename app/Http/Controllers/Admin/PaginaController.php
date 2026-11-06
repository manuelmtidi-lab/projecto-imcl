<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pagina;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PaginaController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/paginas/index', [
            'paginas' => Pagina::orderBy('titulo')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/paginas/create');
    }

    public function store(Request $request)
    {
        $dados = $this->validar($request);
        $dados['slug'] = $this->gerarSlug($dados['titulo']);

        Pagina::create($dados);

        return redirect('/admin/paginas');
    }

    public function edit(Pagina $pagina)
    {
        return Inertia::render('admin/paginas/edit', [
            'pagina' => $pagina,
        ]);
    }

    public function update(Request $request, Pagina $pagina)
    {
        $dados = $this->validar($request);
        $dados['slug'] = $this->gerarSlug($dados['titulo'], $pagina->id);

        $pagina->update($dados);

        return redirect('/admin/paginas');
    }

    public function destroy(Pagina $pagina)
    {
        $pagina->delete();

        return redirect('/admin/paginas');
    }

    private function validar(Request $request): array
    {
        return $request->validate([
            'titulo'    => 'required|string|max:255',
            'conteudo'  => 'required|string',
            'publicada' => 'boolean',
        ]);
    }

    private function gerarSlug(string $titulo, ?int $ignorarId = null): string
    {
        $base = Str::slug($titulo);
        $slug = $base;
        $i = 1;

        while (Pagina::where('slug', $slug)
            ->when($ignorarId, fn ($q) => $q->where('id', '!=', $ignorarId))
            ->exists()) {
            $slug = $base . '-' . $i++;
        }

        return $slug;
    }
}
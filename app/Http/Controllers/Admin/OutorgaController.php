<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Outorga;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class OutorgaController extends Controller
{
    private function regras(): array
    {
        return [
            'ano'     => 'required|integer|min:1900|max:' . date('Y'),
            'legenda' => 'required|string|max:255',
            'foto'    => 'nullable|image|max:4096',
        ];
    }

    public function index()
    {
        return Inertia::render('admin/outorgas/index', [
            'outorgas' => Outorga::orderByDesc('ano')->orderByDesc('id')->paginate(10),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/outorgas/form', ['outorga' => null]);
    }

    public function store(Request $request)
    {
        // Ao criar, a foto é obrigatória
        $dados = $request->validate(array_merge($this->regras(), ['foto' => 'required|image|max:4096']));
        $dados['foto'] = $request->file('foto')->store('outorgas', 'public');

        Outorga::create($dados);

        return redirect('/admin/outorgas')->with('sucesso', 'Outorga criada.');
    }

    public function edit(Outorga $outorga)
    {
        return Inertia::render('admin/outorgas/form', ['outorga' => $outorga]);
    }

    public function update(Request $request, Outorga $outorga)
    {
        $dados = $request->validate($this->regras());

        if ($request->hasFile('foto')) {
            Storage::disk('public')->delete($outorga->foto);
            $dados['foto'] = $request->file('foto')->store('outorgas', 'public');
        } else {
            unset($dados['foto']);
        }

        $outorga->update($dados);

        return redirect('/admin/outorgas')->with('sucesso', 'Outorga actualizada.');
    }

    public function destroy(Outorga $outorga)
    {
        Storage::disk('public')->delete($outorga->foto);
        $outorga->delete();

        return redirect('/admin/outorgas')->with('sucesso', 'Outorga apagada.');
    }
}
<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Mensagem;
use Inertia\Inertia;

class MensagemController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/mensagens/index', [
            'mensagens' => Mensagem::orderBy('lida')->orderByDesc('created_at')->paginate(15),
        ]);
    }

    public function show(Mensagem $mensagem)
    {
        if (! $mensagem->lida) {
            $mensagem->update(['lida' => true]);
        }

        return Inertia::render('admin/mensagens/show', ['mensagem' => $mensagem]);
    }

    public function destroy(Mensagem $mensagem)
    {
        $mensagem->delete();

        return redirect('/admin/mensagens')->with('sucesso', 'Mensagem apagada.');
    }
}
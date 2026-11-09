<?php

namespace App\Http\Controllers;

use App\Models\Mensagem;
use Illuminate\Http\Request;

class MensagemController extends Controller
{
    public function store(Request $request)
    {
        $dados = $request->validate([
            'nome'     => 'required|string|max:255',
            'email'    => 'required|email|max:255',
            'assunto'  => 'required|string|max:255',
            'mensagem' => 'required|string|max:5000',
        ]);

        Mensagem::create($dados);

        return back()->with('sucesso', 'Mensagem enviada! Obrigado pelo contacto.');
    }
}
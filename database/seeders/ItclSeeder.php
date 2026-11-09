<?php

namespace Database\Seeders;

use App\Models\Definicao;
use App\Models\User;
use Illuminate\Database\Seeder;

class ItclSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => config('admin.email')],
            [
                'name'     => config('admin.name'),
                'password' => config('admin.password'),
            ]
        );

        $chaves = [
            'hero_titulo', 'hero_texto', 'hero_frase',
            'sobre_titulo', 'sobre_texto',
            'endereco', 'telefone', 'email', 'horario',
            'stat_anos', 'stat_alunos', 'stat_professores', 'stat_cursos',
        ];

        foreach ($chaves as $chave) {
            Definicao::firstOrCreate(['chave' => $chave]);
        }
    }
}
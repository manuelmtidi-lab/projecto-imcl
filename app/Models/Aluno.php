<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Aluno extends Model
{
     protected $table = 'alunos';
    protected $fillable = ['nome','curso','classe','descricao','foto','ano_lectivo','melhor'];
    protected $casts = ['melhor' => 'boolean'];
}

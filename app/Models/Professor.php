<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Professor extends Model
{
     protected $table = 'professores';
    protected $fillable = ['nome','disciplina','area','descricao','foto','desde','melhor'];
    protected $casts = ['melhor' => 'boolean'];
}

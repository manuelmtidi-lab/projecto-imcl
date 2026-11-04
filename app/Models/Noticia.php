<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Noticia extends Model
{
    protected $fillable = [
        'titulo',
        'slug',  
        'resumo',
        'conteudo',
        'imagem',
        'publicado_em'
    ];
    protected $casts = ['publicado_em' => 'datetime'];
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Noticia extends Model
{
     protected $table = 'noticias';
    protected $fillable = ['titulo','slug','resumo','conteudo','imagem','publicada_em','publicada'];
    protected $casts = ['publicada' => 'boolean', 'publicada_em' => 'date'];
}

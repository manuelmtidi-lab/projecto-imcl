<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Definicao extends Model
{
    protected $table = 'definicoes';
    protected $fillable = ['chave','valor'];
}

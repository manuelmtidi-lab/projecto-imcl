<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Director extends Model
{
     protected $table = 'directores';
    protected $fillable = ['nome','descricao','foto','actual','inicio','fim'];
    protected $casts = ['actual' => 'boolean'];
}

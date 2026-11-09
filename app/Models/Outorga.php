<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Outorga extends Model
{
    protected $table = 'outorgas';
    protected $fillable = ['ano','legenda','foto'];
}

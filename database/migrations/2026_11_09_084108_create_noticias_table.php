<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('noticias', function (Blueprint $t) {
            $t->id();
            $t->string('titulo');
            $t->string('slug')->unique();
            $t->text('resumo');
            $t->longText('conteudo')->nullable();
            $t->string('imagem')->nullable();
            $t->date('publicada_em');
            $t->boolean('publicada')->default(true);
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('noticias');
    }
};

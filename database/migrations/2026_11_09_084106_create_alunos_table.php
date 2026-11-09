<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('alunos', function (Blueprint $t) {
            $t->id();
            $t->string('nome');
            $t->string('curso');
            $t->string('classe');
            $t->text('descricao')->nullable();
            $t->string('foto')->nullable();
            $t->string('ano_lectivo');
            $t->boolean('melhor')->default(false);
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('alunos');
    }
};

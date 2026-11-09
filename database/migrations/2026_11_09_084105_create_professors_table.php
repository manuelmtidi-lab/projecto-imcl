<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('professores', function (Blueprint $t) {
            $t->id();
            $t->string('nome');
            $t->string('disciplina');
            $t->string('area');
            $t->text('descricao')->nullable();
            $t->string('foto')->nullable();
            $t->unsignedSmallInteger('desde')->nullable();
            $t->boolean('melhor')->default(false);
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('professores');
    }
};

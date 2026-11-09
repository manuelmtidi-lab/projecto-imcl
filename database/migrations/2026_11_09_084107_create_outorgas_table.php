<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('outorgas', function (Blueprint $t) {
            $t->id();
            $t->unsignedSmallInteger('ano');
            $t->string('legenda');
            $t->string('foto');
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('outorgas');
    }
};

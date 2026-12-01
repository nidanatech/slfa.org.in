<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        foreach (['news_posts', 'events'] as $table) {
            Schema::table($table, fn (Blueprint $blueprint) => $blueprint->string('youtube_url')->nullable());
        }
    }

    public function down(): void
    {
        foreach (['news_posts', 'events'] as $table) {
            Schema::table($table, fn (Blueprint $blueprint) => $blueprint->dropColumn('youtube_url'));
        }
    }
};

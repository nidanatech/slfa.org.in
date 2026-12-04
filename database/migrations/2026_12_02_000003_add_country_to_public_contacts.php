<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('public_contacts', function (Blueprint $table) { $table->string('country', 20)->nullable(); });
        foreach (['Tour Solutions Lanka Pvt Ltd' => 'sri_lanka', 'Tour Travels LK Pvt Ltd' => 'sri_lanka', 'TRIPLE R HOLIDAYS (PVT) LTD' => 'sri_lanka', 'Goed Travels and Forex Pvt. Ltd.' => 'india'] as $name => $country) {
            DB::table('public_contacts')->where('category', 'travel')->where('name', $name)->update(['country' => $country]);
        }
        foreach (['Tour Solutions Lanka Pvt Ltd' => 'Mr. Azmy Mohammed', 'TRIPLE R HOLIDAYS (PVT) LTD' => 'Mr. Azmy Mohammed', 'Goed Travels and Forex Pvt. Ltd.' => 'Mr. Srinivasan'] as $name => $person) {
            DB::table('public_contacts')->where('category', 'travel')->where('name', $name)->whereNull('person')->update(['person' => $person]);
        }
    }
    public function down(): void { Schema::table('public_contacts', function (Blueprint $table) { $table->dropColumn('country'); }); }
};

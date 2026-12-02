<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('public_contacts', function (Blueprint $table) {
            $table->id();
            $table->string('category', 20)->index();
            $table->string('name');
            $table->string('person')->nullable();
            $table->text('address')->nullable();
            $table->json('phones')->nullable();
            $table->string('whatsapp', 30)->nullable();
            $table->string('email')->nullable();
            $table->string('website', 2048)->nullable();
            $table->string('website_label')->nullable();
            $table->unsignedInteger('display_order')->default(0);
            $table->boolean('is_visible')->default(true);
            $table->timestamps();
        });

        $contacts = [
            ['category' => 'site', 'name' => 'Registered Office', 'address' => '164/27B, Dr. P. J. Thomas Avenue, Injambakkam, Chennai 600115', 'phones' => ['+91 98840 88808'], 'email' => 'info@slfa.org.in', 'website' => 'https://www.facebook.com/slfaorg', 'website_label' => 'Follow us on Facebook'],
            ['category' => 'medical', 'name' => 'Sadanandha Prakash', 'phones' => ['+91 95515 50131'], 'whatsapp' => '+91 95515 50131', 'email' => 'chenmedicalservices@yahoo.com'],
            ['category' => 'travel', 'name' => 'Tour Solutions Lanka Pvt Ltd', 'address' => 'No 128 Vauxhall Street, Colombo 02', 'phones' => ['+94 11 437 7190'], 'whatsapp' => '+94 77 384 3989', 'email' => 'toursolutions@sltnet.lk'],
            ['category' => 'travel', 'name' => 'Tour Travels LK Pvt Ltd', 'person' => 'Mahinda Rathnayake', 'address' => '138 1, 6 Old Kesbewa Rd, Boralesgamuwa, Sri Lanka', 'phones' => ['+94 77 738 2107'], 'whatsapp' => '+94 77 738 2107', 'email' => 'tourtravels@sltnet.lk', 'website' => 'https://www.toutravelspvtltd.com'],
            ['category' => 'travel', 'name' => 'Goed Travels and Forex Pvt. Ltd.', 'address' => 'No. 42, X Block, Sindur Complex, 2nd Avenue, Anna Nagar, Chennai – 600 040', 'phones' => ['+91 99418 43344'], 'whatsapp' => '+91 99418 43344', 'email' => 'srinivasan.c@goed.in', 'website' => 'http://www.goedtravels.in/'],
            ['category' => 'travel', 'name' => 'TRIPLE R HOLIDAYS (PVT) LTD', 'phones' => ['+94 77 666 1272', '+94 77 384 3989'], 'email' => 'hello@triplerholidays.com', 'website' => 'https://www.triplerholidays.com'],
        ];
        foreach ($contacts as $order => $contact) {
            $contact['phones'] = json_encode($contact['phones'] ?? [], JSON_THROW_ON_ERROR);
            $contact['display_order'] = $order;
            $contact['is_visible'] = true;
            $contact['created_at'] = $contact['updated_at'] = now();
            DB::table('public_contacts')->insert($contact);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('public_contacts');
    }
};

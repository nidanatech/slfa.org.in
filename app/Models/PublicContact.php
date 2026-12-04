<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PublicContact extends Model
{
    protected $fillable = ['category', 'country', 'name', 'person', 'address', 'phones', 'whatsapp', 'email', 'website', 'website_label', 'display_order', 'is_visible'];

    protected function casts(): array
    {
        return ['phones' => 'array', 'is_visible' => 'boolean'];
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PaymentSubmission extends Model
{
    protected $fillable = ['name', 'email', 'purpose', 'amount', 'reference', 'screenshot_path', 'status'];
}

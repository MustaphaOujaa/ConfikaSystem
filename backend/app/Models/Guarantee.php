<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Guarantee extends Model
{
    use HasFactory;

    protected $fillable = [
        'guarantee_number',
        'user_id',
        'language',
        'client_name',
        'client_phone',
        'client_cin',
        'device_type',
        'device_type_label',
        'device_brand',
        'device_model',
        'device_imei',
        'device_condition',
        'warranty_months',
        'start_date',
        'end_date',
        'accessories',
        'other_accessory',
        'terms',
    ];

    protected $casts = [
        'warranty_months' => 'integer',
        'start_date' => 'date:Y-m-d',
        'end_date' => 'date:Y-m-d',
        'accessories' => 'array',
        'terms' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'category',
        'description',
        'image',
        'tech',
        'github_url',
        'demo_url',
    ];

    protected $casts = [
        'tech' => 'array',
    ];
}
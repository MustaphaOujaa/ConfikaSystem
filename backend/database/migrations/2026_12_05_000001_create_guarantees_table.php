<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('guarantees', function (Blueprint $table) {
            $table->id();
            $table->string('guarantee_number')->unique();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('language', 5)->default('ar');
            $table->string('client_name');
            $table->string('client_phone', 50);
            $table->string('client_cin', 80)->nullable();
            $table->string('device_type', 40)->default('phone');
            $table->string('device_type_label', 120);
            $table->string('device_brand', 100);
            $table->string('device_model', 150);
            $table->string('device_imei', 100)->nullable()->index();
            $table->string('device_condition', 30)->default('excellent');
            $table->unsignedInteger('warranty_months')->default(3);
            $table->date('start_date')->index();
            $table->date('end_date')->index();
            $table->json('accessories')->nullable();
            $table->string('other_accessory')->nullable();
            $table->json('terms');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('guarantees');
    }
};

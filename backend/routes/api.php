<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductImageController;
use App\Http\Controllers\ScannerController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\BackupController;
use App\Http\Controllers\AdminProfileController;
use App\Http\Controllers\AdminCashierController;
use App\Http\Controllers\ReturnController;
use App\Http\Controllers\ReparationController;
use App\Http\Controllers\ReparationInventoryPartController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\GuaranteeController;

// Public Authentication & OTP Password Reset routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/verify-otp', [AuthController::class, 'verifyOtp']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);

Route::middleware('auth:sanctum')->group(function () {
    // Admin Cashier Management routes (No OTP, fast CRUD)
    Route::get('/admin/cashiers', [AdminCashierController::class, 'index']);
    Route::post('/admin/cashiers', [AdminCashierController::class, 'store']);
    Route::put('/admin/cashiers/{cashier}', [AdminCashierController::class, 'update']);
    Route::delete('/admin/cashiers/{cashier}', [AdminCashierController::class, 'destroy']);

    // Admin Profile & Security routes (Protected by OTP)
    Route::post('/admin/request-email-otp', [AdminProfileController::class, 'requestEmailOtp']);
    Route::post('/admin/update-email', [AdminProfileController::class, 'updateEmail']);
    Route::post('/admin/request-password-otp', [AdminProfileController::class, 'requestPasswordOtp']);
    Route::post('/admin/update-password', [AdminProfileController::class, 'updatePassword']);
    // Backup route
    Route::post('/backup/google-drive', [BackupController::class, 'backupToGoogleDrive']);

    // Reports endpoint
    Route::get('/reports/daily', [ReportController::class, 'daily']);
    Route::get('/reports/monthly', [ReportController::class, 'monthly']);
    Route::get('/reports/monthly/detail', [ReportController::class, 'monthlyDetail']);


    // Low-stock notifications endpoint
    Route::get('/products/low-stock', [ProductController::class, 'lowStockAlerts']);

    // Products resource routes
    Route::post('/products/{product}/restock', [ProductController::class, 'restock']);
    Route::put('/products/{product}/stocks/{stock}', [ProductController::class, 'updateStock']);
    Route::delete('/products/{product}/stocks/{stock}', [ProductController::class, 'deleteStock']);
    Route::apiResource('products', ProductController::class);

    // Categories resource routes
    Route::apiResource('categories', CategoryController::class);

    // Brands resource routes
    Route::apiResource('brands', BrandController::class);

    // Product image routes
    Route::post('/products/{product}/images', [ProductImageController::class, 'store']);
    Route::match(['put', 'patch'], '/images/{image}', [ProductImageController::class, 'update']);
    Route::delete('/images/{image}', [ProductImageController::class, 'destroy']);

    // Transactions routes (sales and purchases)
    Route::apiResource('transactions', TransactionController::class)->only(['index', 'store']);

    // Product Returns routes
    Route::get('/returns', [ReturnController::class, 'index']);
    Route::post('/returns', [ReturnController::class, 'store']);
    Route::get('/returns/lookup/{id}', [ReturnController::class, 'lookupTransaction']);
    Route::get('/returns/{id}', [ReturnController::class, 'show']);

    // Reparations routes
    Route::get('/reparations/stats', [ReparationController::class, 'stats']);
    Route::patch('/reparations/{id}/status', [ReparationController::class, 'updateStatus']);
    Route::apiResource('reparations', ReparationController::class);

    // Workshop Spare Parts Inventory routes
    Route::patch('/reparation-inventory-parts/{id}/adjust-stock', [ReparationInventoryPartController::class, 'adjustStock']);
    Route::apiResource('reparation-inventory-parts', ReparationInventoryPartController::class);

    // Scanner routes
    Route::get('/scanner/products/{barcode}', [ScannerController::class, 'product']);
    Route::post('/scanner/sales', [ScannerController::class, 'sale']);

    // Expenses / Cash Withdrawals (Charges) routes
    Route::apiResource('expenses', ExpenseController::class);

    // Guarantees routes (accessible by all authenticated roles)
    Route::apiResource('guarantees', GuaranteeController::class)->only(['index', 'store', 'show', 'destroy']);
});

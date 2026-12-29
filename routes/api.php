<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| CLSU NSTP API Routes (Prepared for Future Backend Integration)
|--------------------------------------------------------------------------
| No database queries, authentication logic, or Excel parsing are active yet.
| Attach Laravel controllers and Sanctum middleware here in future phases.
*/

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => 'CLSU NSTP Information and Document Management System API',
        'mode' => 'frontend-structure-preview',
    ]);
})->name('api.health');

// Planned resource route groups for future backend development:
// Route::prefix('auth')->group(...);              // POST /login, POST /logout, GET /me
// Route::prefix('students')->group(...);          // GET /, POST /, POST /import
// Route::prefix('document-requests')->group(...); // GET /, POST /, PATCH /{id}/status
// Route::prefix('logs')->group(...);              // GET /requests, GET /activity
// Route::prefix('faculty')->group(...);           // GET /assigned-students, POST /assignments/{id}/accept
// Route::prefix('certificates')->group(...);      // GET /preview, POST /generate

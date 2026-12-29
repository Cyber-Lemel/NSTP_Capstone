<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| CLSU NSTP SPA Web Entry Route
|--------------------------------------------------------------------------
| Serves the React + Tailwind frontend for all non-API web routes:
| /login, /admin/*, /faculty/*, and /student/*.
| All /api/* endpoints remain reserved for backend API controllers.
*/
Route::view('/{any?}', 'app')
    ->where('any', '^(?!api).*$')
    ->name('spa');

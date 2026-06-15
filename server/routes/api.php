<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PositionController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

Route::controller(AuthController::class)->prefix('/auth')->group(function () {
    Route::post('/login', 'login');
});

Route::middleware('auth:sanctum')->group(function () {
    Route::controller(AuthController::class)->prefix('/auth')->group(function () {
        Route::get('/me', 'me');
        Route::post('/logout', 'logout');
        Route::put('/profile', 'updateProfile');
        Route::put('/change-password', 'changePassword');
        Route::post('/profile-picture', 'updateProfilePicture');
    });

    Route::controller(PositionController::class)->prefix('/position')->group(function () {
        Route::get('/dashboardStats', 'dashboardStats');
        Route::get('/loadPositions', 'loadPositions');
        Route::get('/loadTrashedPositions', 'loadTrashedPositions');
        Route::get('/loadAllPositions', 'loadAllPositions');
        Route::get('/getPosition/{position_id}', 'getPosition');
        Route::post('/storePosition', 'storePosition');
        Route::put('/updatePosition/{position_id}', 'updatePosition');
        Route::delete('/destroyPosition/{position_id}', 'destroyPosition');
        Route::post('/restorePosition/{position_id}', 'restorePosition');
    });

    Route::controller(UserController::class)->prefix('/user')->group(function () {
        Route::get('/loadUsers', 'loadUsers');
        Route::post('/storeUser', 'storeUser');
        Route::put('/updateUser/{user_id}', 'updateUser');
        Route::delete('/destroyUser/{user_id}', 'destroyUser');
    });
});

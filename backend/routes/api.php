<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\OnboardingController;
use App\Http\Controllers\CvController;
use App\Http\Controllers\InterviewController;
use App\Http\Controllers\SkillController;
use App\Http\Controllers\UserProgressController;
use App\Http\Controllers\AuthController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Authentication routes
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'loginWithEmail']);
Route::post('/auth/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/auth/user', [AuthController::class, 'user'])->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Onboarding routes
Route::get('/onboarding/current', [OnboardingController::class, 'current']);
Route::post('/onboarding', [OnboardingController::class, 'store']);

// CV routes
Route::get('/cv/current', [CvController::class, 'current']);
Route::post('/cv', [CvController::class, 'store']);

// Interview routes
Route::get('/interview-progress/current', [InterviewController::class, 'current']);
Route::post('/interview-progress', [InterviewController::class, 'store']);

// Skill routes
Route::get('/skill-progress/current', [SkillController::class, 'current']);
Route::post('/skill-progress', [SkillController::class, 'store']);

// User progress routes
Route::get('/user-progress/current', [UserProgressController::class, 'current']);
Route::post('/user-progress', [UserProgressController::class, 'store']);

// AI routes
Route::post('/ai/improve-experience', [AiController::class, 'improveExperience']);
Route::post('/ai/cv-suggestions', [AiController::class, 'cvSuggestions']);

// Health check
Route::get('/health', function () {
    return response()->json(['status' => 'ok', 'message' => 'Laravel backend is running']);
});
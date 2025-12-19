<?php

namespace App\Http\Controllers;

use App\Models\UserProgress;
use Illuminate\Http\Request;

class UserProgressController extends Controller
{
    /**
     * Get current user progress
     */
    public function current()
    {
        try {
            $result = UserProgress::first();
            return response()->json($result ? $result->data : null);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to get user progress'], 500);
        }
    }

    /**
     * Store user progress
     */
    public function store(Request $request)
    {
        try {
            $data = $request->all();
            $result = UserProgress::updateOrCreate(
                ['id' => 'user-progress-demo-user'], // Using a fixed ID for demo
                ['data' => $data]
            );
            return response()->json($result);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to save user progress'], 500);
        }
    }
}

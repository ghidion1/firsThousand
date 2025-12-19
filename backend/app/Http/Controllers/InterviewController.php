<?php

namespace App\Http\Controllers;

use App\Models\InterviewProgress;
use Illuminate\Http\Request;

class InterviewController extends Controller
{
    /**
     * Get current interview progress
     */
    public function current()
    {
        try {
            $result = InterviewProgress::first();
            return response()->json($result ? $result->data : null);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to get interview progress'], 500);
        }
    }

    /**
     * Store interview progress
     */
    public function store(Request $request)
    {
        try {
            $data = $request->all();
            $result = InterviewProgress::updateOrCreate(
                ['id' => 'interview-demo-user'], // Using a fixed ID for demo
                ['data' => $data]
            );
            return response()->json($result);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to save interview progress'], 500);
        }
    }
}

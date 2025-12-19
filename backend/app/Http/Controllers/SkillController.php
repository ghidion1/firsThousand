<?php

namespace App\Http\Controllers;

use App\Models\SkillProgress;
use Illuminate\Http\Request;

class SkillController extends Controller
{
    /**
     * Get current skill progress
     */
    public function current()
    {
        try {
            $result = SkillProgress::first();
            return response()->json($result ? $result->data : null);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to get skill progress'], 500);
        }
    }

    /**
     * Store skill progress
     */
    public function store(Request $request)
    {
        try {
            $data = $request->all();
            $result = SkillProgress::updateOrCreate(
                ['id' => 'skill-demo-user'], // Using a fixed ID for demo
                ['data' => $data]
            );
            return response()->json($result);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to save skill progress'], 500);
        }
    }
}

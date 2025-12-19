<?php

namespace App\Http\Controllers;

use App\Models\OnboardingData;
use Illuminate\Http\Request;

class OnboardingController extends Controller
{
    /**
     * Get current onboarding data
     */
    public function current()
    {
        try {
            $result = OnboardingData::first();
            return response()->json($result ? $result->data : null);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to get onboarding data'], 500);
        }
    }

    /**
     * Store onboarding data
     */
    public function store(Request $request)
    {
        try {
            $data = $request->all();
            $result = OnboardingData::updateOrCreate(
                ['id' => 'onboarding-demo-user'], // Using a fixed ID for demo
                ['data' => $data]
            );
            return response()->json($result);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to save onboarding data'], 500);
        }
    }
}

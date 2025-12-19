<?php

namespace App\Http\Controllers;

use App\Models\CvData;
use Illuminate\Http\Request;

class CvController extends Controller
{
    /**
     * Get current CV data
     */
    public function current()
    {
        try {
            $result = CvData::first();
            return response()->json($result ? $result->data : null);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to get CV data'], 500);
        }
    }

    /**
     * Store CV data
     */
    public function store(Request $request)
    {
        try {
            $data = $request->all();
            $result = CvData::updateOrCreate(
                ['id' => 'cv-demo-user'], // Using a fixed ID for demo
                ['data' => $data]
            );
            return response()->json($result);
        } catch (\Exception $error) {
            return response()->json(['error' => 'Failed to save CV data'], 500);
        }
    }
}

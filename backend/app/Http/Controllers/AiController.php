<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AiController extends Controller
{
    /**
     * Improve experience description
     */
    public function improveExperience(Request $request)
    {
        try {
            $position = $request->input('position', '');
            $description = $request->input('description', '');
            $language = $request->input('language', 'en');

            $apiKey = env('XAI_API_KEY');

            $prompt = "Improve this job experience description to make it more professional, impactful, and concise. Position: {$position}. Current description: {$description}. Respond with only the improved description, no additional text.";

            $response = Http::withHeaders([
                'Content-Type' => 'application/json',
                'Authorization' => "Bearer {$apiKey}",
            ])->post('https://api.x.ai/v1/chat/completions', [
                'model' => 'grok-beta',
                'messages' => [
                    [
                        'role' => 'user',
                        'content' => $prompt,
                    ],
                ],
                'max_tokens' => 500,
                'temperature' => 0.7,
            ]);

            if ($response->successful()) {
                $data = $response->json();
                $improved = $data['choices'][0]['message']['content'] ?? $description;
                return response()->json(['improved' => trim($improved)]);
            } else {
                // Fallback improvement
                $improved = $this->fallbackImprove($description, $position);
                return response()->json(['improved' => $improved]);
            }
        } catch (\Exception $error) {
            // Fallback improvement
            $improved = $this->fallbackImprove($request->input('description', ''), $request->input('position', ''));
            return response()->json(['improved' => $improved]);
        }
    }

    /**
     * Get CV suggestions
     */
    public function cvSuggestions(Request $request)
    {
        try {
            $personalInfo = $request->input('personalInfo', []);
            $experience = $request->input('experience', []);
            $education = $request->input('education', []);
            $skills = $request->input('skills', []);
            $languages = $request->input('languages', []);

            $apiKey = env('XAI_API_KEY');

            $cvSummary = "Personal Info: " . json_encode($personalInfo) . "\n" .
                        "Experience: " . json_encode($experience) . "\n" .
                        "Education: " . json_encode($education) . "\n" .
                        "Skills: " . json_encode($skills) . "\n" .
                        "Languages: " . json_encode($languages);

            $prompt = "Analyze this CV data and provide specific, actionable suggestions to make it better. Focus on: 1. Missing important sections or information 2. Ways to strengthen existing content 3. Professional presentation improvements 4. Industry-specific recommendations 5. Quantifiable achievements to add Provide 5-7 specific suggestions in a numbered list. Be concise but helpful.";

            $response = Http::withHeaders([
                'Content-Type' => 'application/json',
                'Authorization' => "Bearer {$apiKey}",
            ])->post('https://api.x.ai/v1/chat/completions', [
                'model' => 'grok-beta',
                'messages' => [
                    [
                        'role' => 'user',
                        'content' => $prompt . "\n\nCV Data:\n" . $cvSummary,
                    ],
                ],
                'max_tokens' => 800,
                'temperature' => 0.7,
            ]);

            if ($response->successful()) {
                $data = $response->json();
                $suggestions = $data['choices'][0]['message']['content'] ?? $this->fallbackSuggestions();
                return response()->json(['suggestions' => trim($suggestions)]);
            } else {
                return response()->json(['suggestions' => $this->fallbackSuggestions()]);
            }
        } catch (\Exception $error) {
            return response()->json(['suggestions' => $this->fallbackSuggestions()]);
        }
    }

    /**
     * Fallback improvement for when API fails
     */
    private function fallbackImprove($description, $position)
    {
        if (empty($description) || strlen($description) < 10) {
            return "Responsible for {$position} duties including daily operations, team coordination, and achieving departmental goals.";
        }

        // Basic improvements
        $improved = $description;
        $improved = preg_replace('/\b(i|I)\b/', 'I', $improved);
        $improved = preg_replace('/([.!?]\s*)([a-z])/', function($matches) {
            return $matches[1] . strtoupper($matches[2]);
        }, $improved);
        $improved = preg_replace('/\s+/', ' ', $improved);

        return trim($improved);
    }

    /**
     * Fallback suggestions for when API fails
     */
    private function fallbackSuggestions()
    {
        return "1. Add quantifiable achievements to your experience descriptions (e.g., \"Increased team productivity by 25%\" instead of \"Improved productivity\")\n" .
               "2. Include relevant skills and technologies you've worked with\n" .
               "3. Add a professional summary highlighting your key strengths and career goals\n" .
               "4. Consider adding volunteer work or projects if you have limited work experience\n" .
               "5. Ensure all dates are included and consistent formatting is used\n" .
               "6. Tailor your CV for each job application by emphasizing relevant experience\n" .
               "7. Use action verbs (Led, Developed, Implemented, Managed) to start bullet points";
    }
}

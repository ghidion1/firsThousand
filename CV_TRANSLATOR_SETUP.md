# CV Translator Setup Guide

## Issue Fixed
The CV translator wasn't working because:
1. Missing OPENROUTER_API_KEY in .env file
2. Limited error handling and logging

## What Was Changed

### 1. Enhanced Error Handling (server/routes.ts)
- Added API key validation before attempting translation
- Added detailed console logging throughout the translation process
- Improved error messages that show the actual error to the user
- Added response status checking with detailed error output

### 2. Better Client-Side Error Messages (CVExportPanel.tsx)
- Added console logging for debugging
- Improved error handling to show specific error messages to users
- Better error propagation from server to client

### 3. Environment Configuration (.env)
- Added OPENROUTER_API_KEY placeholder

## Setup Instructions

### Step 1: Get Your OpenRouter API Key

1. Go to [https://openrouter.ai/keys](https://openrouter.ai/keys)
2. Sign up or log in
3. Create a new API key
4. Copy the API key

### Step 2: Add API Key to .env File

1. Open `.env` file in your project root
2. Find the line: `OPENROUTER_API_KEY=your_api_key_here`
3. Replace `your_api_key_here` with your actual API key
4. Save the file

Example:
```
OPENROUTER_API_KEY=sk-or-v1-abc123def456...
```

### Step 3: Restart the Server

Stop the current server (Ctrl+C) and restart it:
```bash
npm run dev
```

## How to Use the CV Translator

1. Create or edit a CV in the CV Builder
2. Fill in your information (summary, experience, education, skills)
3. Click the **CV Language** dropdown in the export panel
4. Select your target language (English, Spanish, Romanian, German, French, or Italian)
5. The system will automatically:
   - Show a loading spinner
   - Call the AI translation API
   - Update all CV fields with translated content
   - Keep company names and institution names in original language

## What Gets Translated

✅ **Translated:**
- Professional Summary
- Job Positions (e.g., "Software Engineer" → "Ingeniero de Software")
- Job Descriptions
- Education Degrees (e.g., "Bachelor of Science" → "Licenciatura en Ciencias")
- Education Fields of Study
- Skills

❌ **Not Translated (Preserved):**
- Company Names
- Institution Names
- Dates
- Contact Information

## Troubleshooting

### Error: "Translation service not configured"
- **Cause:** OPENROUTER_API_KEY is missing or not set
- **Solution:** Add your API key to .env file and restart server

### Error: "AI translation failed: 401"
- **Cause:** Invalid API key
- **Solution:** Check your API key is correct in .env file

### Error: "AI translation failed: 402"
- **Cause:** No credits in your OpenRouter account
- **Solution:** Add credits to your OpenRouter account at https://openrouter.ai/credits

### Translation Doesn't Update the Form
- **Cause:** Network error or API timeout
- **Solution:** Check browser console for errors and try again

### Server Not Starting
- **Cause:** .env file syntax error
- **Solution:** Make sure .env file has no extra quotes or spaces around values

## Testing the Translation

1. Create a simple CV with this content:
   - Summary: "Experienced software developer"
   - Position: "Senior Developer"
   - Description: "Built web applications"
   
2. Change language to Spanish

3. Expected result:
   - Summary: "Desarrollador de software experimentado"
   - Position: "Desarrollador Senior"
   - Description: "Construyó aplicaciones web"

## API Usage and Costs

- Uses Claude 3.5 Sonnet via OpenRouter
- Cost: ~$0.003 per translation request
- See current pricing: https://openrouter.ai/models/anthropic/claude-3.5-sonnet

## Debug Logs

When translation is running, check your terminal for logs:
- `Translation request: { targetLanguage: 'Spanish', hasCvData: true }`
- `Content to translate: {...}`
- `Calling OpenRouter API...`
- `OpenRouter response received`
- `Translation successful`

If you see errors, they will appear in the terminal with details about what went wrong.

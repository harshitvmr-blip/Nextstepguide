export const getCareerSuggestions = async (interests: string): Promise<string> => {
  try {
    const response = await fetch('/api/gemini/suggest-careers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ interests }),
    });

    // Protect against non-JSON responses
    const contentType = response.headers.get('content-type') || '';
    if (!response.ok) {
      if (contentType.includes('application/json')) {
        const errorData = await response.json();
        throw new Error(errorData.error || "An error occurred while fetching suggestions.");
      }
      const text = await response.text();
      console.error('Non-JSON error response from /api/gemini/suggest-careers:', text);
      throw new Error('Non-JSON response from suggestions endpoint');
    }

    if (contentType.includes('application/json')) {
      const data = await response.json();
      return data.suggestions;
    }

    // Unexpected non-JSON success response — capture body for debugging
    const text = await response.text();
    console.error('Expected JSON but got non-JSON from /api/gemini/suggest-careers:', text);
    throw new Error('Unexpected non-JSON response from suggestions endpoint');
  } catch (error) {
    console.error("Error calling backend for Gemini API:", error);
    return "Sorry, I couldn't generate suggestions at this time. Please try again later.";
  }
};

// services/chatService.ts

export const sendMessageToChatbot = async (message: string): Promise<string> => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    // Protect against non-JSON responses (like an HTML index page or error page)
    const contentType = response.headers.get('content-type') || '';
    if (!response.ok) {
      if (contentType.includes('application/json')) {
        const errorData = await response.json();
        throw new Error(errorData.error || "An error occurred while communicating with the chatbot.");
      }
      const text = await response.text();
      console.error('Non-JSON error response from /api/chat:', text);
      throw new Error('Non-JSON response from chatbot endpoint');
    }

    if (contentType.includes('application/json')) {
      const data = await response.json();
      return data.response;
    }

    // Unexpected non-JSON success response — capture body for debugging
    const text = await response.text();
    console.error('Expected JSON but got non-JSON from /api/chat:', text);
    throw new Error('Unexpected non-JSON response from chatbot endpoint');
  } catch (error) {
    console.error("Error sending message to chatbot backend:", error);
    return "Sorry, I'm having trouble connecting right now. Please try again later.";
  }
};
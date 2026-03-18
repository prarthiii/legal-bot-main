export interface Message {
  role: "user" | "model";
  text: string;
  timestamp: Date;
  sources?: { title: string; uri: string }[];
}

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export const startLegalChat = (language: string = "English") => {
  return {
    async sendMessage({ message }: { message: string }) {
      try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${API_KEY}`,
            "Content-Type": "application/json",
            "HTTP-Referer": window.location.origin, // ✅ REQUIRED
            "X-Title": "Nyaya AI" // ✅ REQUIRED
          },
          body: JSON.stringify({
            model: "openai/gpt-3.5-turbo",
            messages: [
              {
                role: "system",
                content: `You are Nyaya AI, a legal assistant for Indian law.
                
                Rules:
                - Always respond in ${language}
                - Provide Indian law references where possible
                - Be structured and clear
                - Mention you are an AI, not a lawyer`
              },
              {
                role: "user",
                content: message
              }
            ]
          })
        });

        const data = await response.json();

        if (!response.ok) {
          console.error("OpenRouter API Error:", data);
          throw new Error(data?.error?.message || "API Error");
        }

        return {
          text: data.choices?.[0]?.message?.content || "No response received.",
          candidates: []
        };

      } catch (error) {
        console.error("Chat Error:", error);
        return {
          text: "Error connecting to AI service.",
          candidates: []
        };
      }
    }
  };
};
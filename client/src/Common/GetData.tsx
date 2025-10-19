const BASE_URL = "http://localhost:3005/api"; // Base URL

interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: any;
  headers?: HeadersInit;
}

export const GetData = async (endpoint: string, options: ApiOptions = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: options.method || "GET", // Default is GET
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}), // Merge custom headers if provided
      },
      body: options.body ? JSON.stringify(options.body) : undefined, // Add body only for POST/PUT
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API Call Error:", error);
    throw error;
  }
};

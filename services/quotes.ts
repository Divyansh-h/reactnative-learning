import axios from 'axios';

export interface QuoteData {
  text: string;
  author: string;
}

const FALLBACK_QUOTES: QuoteData[] = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" }
];

export const fetchDailyQuote = async (): Promise<QuoteData> => {
  try {
    const response = await axios.get('https://zenquotes.io/api/today');
    if (response.data && response.data.length > 0) {
      return {
        text: response.data[0].q,
        author: response.data[0].a,
      };
    }
  } catch (error) {
    console.warn("Quote fetch failed, using fallback", error);
  }

  // Fallback to local random if API fails
  const randomIndex = Math.floor(Math.random() * FALLBACK_QUOTES.length);
  return FALLBACK_QUOTES[randomIndex];
};

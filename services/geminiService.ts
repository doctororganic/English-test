import { GoogleGenAI } from "@google/genai";
import { sanitizeText } from '../utils/security';
import { LIMITS } from '../utils/constants';

// Initialize the client safely
let ai: GoogleGenAI | null = null;
let initializationAttempted = false;

/**
 * Initialize Gemini client with API key validation
 */
const initializeClient = (): void => {
  if (initializationAttempted) return;
  initializationAttempted = true;

  try {
    const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
    
    if (!apiKey || typeof apiKey !== 'string' || apiKey.trim().length === 0) {
      console.warn("Gemini API Key not configured. Translation feature will be limited.");
      return;
    }

    // Validate API key format (basic check)
    if (apiKey.length < 20) {
      console.warn("Invalid API key format detected.");
      return;
    }

    ai = new GoogleGenAI({ apiKey: apiKey.trim() });
  } catch (error) {
    // Log a generic error to prevent potential key leakage in stack traces
    console.error("Failed to initialize Gemini client");
  }
};

// Initialize on module load
initializeClient();

// Simple in-memory cache to store translations
// This improves speed by avoiding repeat API calls for the same text
// Cache size limit to prevent memory issues
const translationCache = new Map<string, { translation: string; timestamp: number }>();

/**
 * Clean old cache entries to prevent memory leaks
 */
const cleanCache = (): void => {
  if (translationCache.size <= LIMITS.MAX_CACHE_SIZE) return;
  
  const entries = Array.from(translationCache.entries())
    .sort((a, b) => a[1].timestamp - b[1].timestamp);
  
  // Remove oldest 20% of entries
  const toRemove = Math.floor(entries.length * 0.2);
  for (let i = 0; i < toRemove; i++) {
    translationCache.delete(entries[i][0]);
  }
};

/**
 * Rate limiting: track requests to prevent abuse
 */
const requestTimestamps: number[] = [];

const checkRateLimit = (): boolean => {
  const now = Date.now();
  const oneMinuteAgo = now - 60000;
  
  // Remove old timestamps
  while (requestTimestamps.length > 0 && requestTimestamps[0] < oneMinuteAgo) {
    requestTimestamps.shift();
  }
  
  if (requestTimestamps.length >= LIMITS.MAX_REQUESTS_PER_MINUTE) {
    return false;
  }
  
  requestTimestamps.push(now);
  return true;
};

/**
 * Translate text to Arabic using Gemini API
 * @param text - The text to translate (will be sanitized)
 * @returns Promise resolving to Arabic translation
 */
export const translateText = async (text: string): Promise<string> => {
  // Sanitize input to prevent injection attacks
  const sanitizedText = sanitizeText(text);
  
  if (!sanitizedText || sanitizedText.trim().length === 0) {
    return "لا يمكن ترجمة نص فارغ";
  }

  // Check rate limit
  if (!checkRateLimit()) {
    return "تم تجاوز الحد الأقصى لطلبات الترجمة. يرجى المحاولة لاحقاً.";
  }

  // Check cache first
  const cached = translationCache.get(sanitizedText);
  if (cached) {
    return cached.translation;
  }

  if (!ai) {
    console.warn("Gemini API Key not found. Returning simulated translation.");
    return `(ترجمة محاكاة: "${sanitizedText}") - الرجاء إضافة مفتاح API للحصول على ترجمة حقيقية.`;
  }

  try {
    // Limit text length to prevent abuse
    const textToTranslate = sanitizedText.slice(0, LIMITS.MAX_TRANSLATION_LENGTH);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Translate the following English text to Arabic. Only provide the Arabic translation, nothing else. Do not include any explanations or additional text. Text: "${textToTranslate}"`,
    });

    const result = (response.text || "Translation unavailable.").trim();
    
    // Validate result
    if (result.length > LIMITS.MAX_TRANSLATION_RESULT_LENGTH) {
      throw new Error("Translation result too long");
    }
    
    // Store in cache with timestamp
    cleanCache();
    translationCache.set(sanitizedText, {
      translation: result,
      timestamp: Date.now()
    });
    
    return result;
  } catch (error) {
    // Generic error message for security - don't expose API details
    console.error("Translation service error");
    
    // Return user-friendly error message
    if (error instanceof Error && error.message.includes('quota')) {
      return "تم تجاوز الحد المسموح به. يرجى المحاولة لاحقاً.";
    }
    
    return "حدث خطأ أثناء الترجمة. يرجى المحاولة مرة أخرى.";
  }
};
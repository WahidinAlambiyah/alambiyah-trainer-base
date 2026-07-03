export interface ChatRequest {
  message: string;
  userId: string;
  conversationHistory?: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
  context?: Record<string, unknown>;
}

export interface ChatResponse {
  content: string;
  metadata?: Record<string, unknown>;
}

export interface RecommendationRequest {
  userId: string;
  context?: {
    fitnessGoals?: string[];
    experienceLevel?: string;
    recentWorkouts?: unknown[];
    preferences?: Record<string, unknown>;
  };
}

export interface RecommendationResponse {
  recommendations: Array<{
    type: string;
    title: string;
    description: string;
    priority: number;
    content: Record<string, unknown>;
  }>;
}

export interface AIProvider {
  readonly name: string;
  chat(request: ChatRequest): Promise<ChatResponse>;
  generateRecommendations(request: RecommendationRequest): Promise<RecommendationResponse>;
  isAvailable(): boolean;
}

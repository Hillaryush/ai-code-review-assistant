export interface User { id: string; email: string; name: string; }
export interface AuthState { user: User | null; accessToken: string | null; }

export interface Project {
  id: string; name: string; description?: string;
  createdAt: string; files?: File[];
}

export interface File {
  id: string; filename: string; path: string;
  language: string; size: number; projectId: string; createdAt: string;
}

export interface ReviewIssue {
  title: string; description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  file?: string; line?: number;
}

export interface ReviewRecommendation { title: string; description: string; }

export interface Review {
  id: string; title: string; template: string; summary: string;
  issues: ReviewIssue[]; recommendations: ReviewRecommendation[];
  fileIds: string[]; projectId: string; createdAt: string;
}

export interface AiProvider {
  id: string; name: string; baseUrl: string;
  apiKey?: string; model: string; isDefault: boolean;
}

export interface Message { id: string; role: 'user' | 'assistant'; content: string; createdAt: string; }
export interface ChatSession { id: string; title: string; projectId: string; createdAt: string; }

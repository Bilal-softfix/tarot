

import type { Language, PaginationInfo } from '@/types/common.types';

// Languages Response
export interface LanguagesResponse {
  success: boolean;
  message: string;
  data: {
    languages: Language[];
    totalCount: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Create Language
export interface CreateLanguageRequest {
  name: string;
  code: string;
}

// Update Language
export interface UpdateLanguageRequest {
  name?: string;
  code?: string;
}

// Update Language Status
export interface UpdateLanguageStatusRequest {
  is_active: boolean;
}
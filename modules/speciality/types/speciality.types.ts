

import type { Speciality } from '@/types/common.types';

export interface SpecialitiesResponse {
  success: boolean;
  message: string;
  data: {
    specialities: Speciality[];
    totalCount: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CreateSpecialityRequest {
  name: string;
  slug?: string;
  icon?: string;
  specialty_type: 'READING_TYPE' | 'CATEGORY';
  display_order?: number;
}
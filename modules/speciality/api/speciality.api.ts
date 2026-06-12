

import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithErrorHandling } from '@/lib/api/base-query';
import { API_ENDPOINTS } from '@/config/api-config';
import type { SpecialitiesResponse, CreateSpecialityRequest } from '../types/speciality.types';
import type { ApiResponse, Speciality } from '@/types/common.types';

export const specialityApi = createApi({
  reducerPath: 'specialityApi',
  baseQuery: baseQueryWithErrorHandling,
  tagTypes: ['Speciality'],
  endpoints: (builder) => ({
    getSpecialities: builder.query<SpecialitiesResponse, Record<string, unknown> | void>({
      query: (params) => ({
        url: API_ENDPOINTS.SPECIALITY.VIEW,
        method: 'GET',
        params: params || {},
      }),
      providesTags: ['Speciality'],
    }),

    getSpecialityById: builder.query<ApiResponse<Speciality>, number | string>({
      query: (id) => ({
        url: API_ENDPOINTS.SPECIALITY.VIEW_BY_ID(id),
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Speciality', id }],
    }),

    createSpeciality: builder.mutation<ApiResponse<Speciality>, CreateSpecialityRequest>({
      query: (data) => ({
        url: API_ENDPOINTS.SPECIALITY.CREATE,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Speciality'],
    }),

    deleteSpeciality: builder.mutation<ApiResponse<{ message: string }>, number | string>({
      query: (id) => ({
        url: API_ENDPOINTS.SPECIALITY.DELETE(id),
        method: 'DELETE',
      }),
      invalidatesTags: ['Speciality'],
    }),
  }),
});

export const {
  useGetSpecialitiesQuery,
  useGetSpecialityByIdQuery,
  useCreateSpecialityMutation,
  useDeleteSpecialityMutation,
} = specialityApi;
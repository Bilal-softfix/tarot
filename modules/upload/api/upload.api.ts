

import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithErrorHandling } from '@/lib/api/base-query';
import { API_ENDPOINTS } from '@/config/api-config';

export const uploadApi = createApi({
  reducerPath: 'uploadApi',
  baseQuery: baseQueryWithErrorHandling,
  tagTypes: ['Upload'],
  endpoints: (builder) => ({
    uploadFile: builder.mutation<{ success: boolean; data: { url: string } }, FormData>({
      query: (formData) => ({
        url: API_ENDPOINTS.UPLOAD.UPLOAD,
        method: 'POST',
        body: formData,
        headers: {
        },
      }),
    }),
  }),
});

export const { useUploadFileMutation } = uploadApi;
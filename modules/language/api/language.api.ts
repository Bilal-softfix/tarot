import { baseQueryWithErrorHandling } from "@/lib/api/base-query";
import { createApi } from "@reduxjs/toolkit/query/react";
import {
  CreateLanguageRequest,
  LanguagesResponse,
  UpdateLanguageRequest,
  UpdateLanguageStatusRequest,
} from "../types/language.types";
import { API_ENDPOINTS } from "@/config/api-config";
import { ApiResponse, Language } from "@/types/common.types";

export const languageApi = createApi({
  reducerPath: "languageApi",
  baseQuery: baseQueryWithErrorHandling,
  tagTypes: ["Language"],
  endpoints: (builder) => ({
    getLanguages: builder.query<
      LanguagesResponse,
      Record<string, unknown> | void
    >({
      query: (params) => ({
        url: API_ENDPOINTS.LANGUAGE.VIEW,
        method: "GET",
        params: params,
      }),
      providesTags: ["Language"],
    }),

    getLanguageById: builder.query<ApiResponse<Language>, number | string>({
      query: (id) => ({
        url: API_ENDPOINTS.LANGUAGE.VIEW_BY_ID(id),
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Language", id }],
    }),
    createLanguage: builder.mutation<
      ApiResponse<Language>,
      CreateLanguageRequest
    >({
      query: (data) => ({
        url: API_ENDPOINTS.LANGUAGE.CREATE,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Language"],
    }),

    updateLanguage: builder.mutation<
      ApiResponse<Language>,
      { id: number | string; data: UpdateLanguageRequest }
    >({
      query: ({ id, data }) => ({
        url: API_ENDPOINTS.LANGUAGE.UPDATE(id),
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Language"],
    }),

    updateLanguageStatus: builder.mutation<
      ApiResponse<Language>,
      { id: number | string; data: UpdateLanguageStatusRequest }
    >({
      query: ({ id, data }) => ({
        url: API_ENDPOINTS.LANGUAGE.UPDATE_STATUS(id),
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Language"],
    }),
    deleteLanguage: builder.mutation<
      ApiResponse<{ message: string }>,
      number | string
    >({
      query: (id) => ({
        url: API_ENDPOINTS.LANGUAGE.DELETE(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Language"],
    }),
  }),
});


export const {
  useGetLanguagesQuery,
  useGetLanguageByIdQuery,
  useCreateLanguageMutation,
  useUpdateLanguageMutation,
  useUpdateLanguageStatusMutation,
  useDeleteLanguageMutation,
} = languageApi;
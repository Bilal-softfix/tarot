import { loginApi } from "@/components/login/store/login.api";
import { authApi } from "@/modules/auth";
import { languageApi } from "@/modules/language";
import { specialityApi } from "@/modules/speciality/ndex";
import { uploadApi } from "@/modules/upload";
import { usersApi } from "@/modules/users";
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

export const store = configureStore({
  reducer: {
    // login:loginApi,
    [loginApi.reducerPath]: loginApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,
    [languageApi.reducerPath]: languageApi.reducer,
    [specialityApi.reducerPath]: specialityApi.reducer,
    [uploadApi.reducerPath]: uploadApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loginApi.middleware,
      authApi.middleware,
      usersApi.middleware,
      languageApi.middleware,
      specialityApi.middleware,
      uploadApi.middleware,
    ),
});

setupListeners(store.dispatch);
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

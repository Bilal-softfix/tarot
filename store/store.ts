import { loginApi } from '@/components/login/store/login.api';
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';



export const store = configureStore({
    reducer:{
        // login:loginApi,
        [loginApi.reducerPath]:loginApi.reducer
    },
    middleware:(getDefaultMiddleware) =>
        getDefaultMiddleware().concat(loginApi.middleware)
})

setupListeners(store.dispatch);
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
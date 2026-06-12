

export const API_CONFIG ={
    BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://192.168.1.46:5001/api',
    TIMEOUT:30000,
    RETRY_ATTEMPTS:3
} as const 

export const API_ENDPOINTS ={
    AUTH:{
        LOGIN:'/auth/signin',
        LOGOUT:'/auth/logout',
        PASSWORD_CHANGE:'/auth/change-password',
        FORGOT_PASSWORD:'/auth/forgot-password',
        CHANGE_PASSWORD:'/auth/change-password',
        RESET_PASSWORD:'/auth/reset-password',
        UPDATE_PROFILE:'/auth/update-profile',
    },

    USERS: {
    VIEW: '/user/view',
    VIEW_BY_ID: (id: number | string) => `/user/view/${id}`,
    DELETE: '/user/delete',
    CREATE: '/user/create',
    UPDATE: '/user/update',
  },

  LANGUAGE: {
    VIEW: '/language/view',
    VIEW_BY_ID: (id: number | string) => `/language/view/${id}`,
    CREATE: '/language/create',
    UPDATE: (id: number | string) => `/language/update/${id}`,
    UPDATE_STATUS: (id: number | string) => `/language/update-status/${id}`,
    DELETE: (id: number | string) => `/language/delete/${id}`,
  },

   SPECIALITY: {
    VIEW: '/speciality/view',
    VIEW_BY_ID: (id: number | string) => `/speciality/view/${id}`,
    CREATE: '/speciality/create',
    UPDATE: (id: number | string) => `/speciality/update/${id}`,
    DELETE: (id: number | string) => `/speciality/delete/${id}`,
  },

   PROJECT: {
    DELETE: (id: number | string) => `/project/delete/${id}`,
  },

   UPLOAD: {
    UPLOAD: '/common/upload',
  },
} as const
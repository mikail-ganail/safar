import { inject } from '@angular/core';
import { Environment, ENVIRONMENT } from '../tokens/environment.token';

const getAuthEndpoints = (baseUrl: string) => ({
  v1: {
    authentication: `${baseUrl}/v1/authentication`,
    login: `${baseUrl}/v1/authentication/login`,
    refreshToken: `${baseUrl}/v1/authentication/token/refresh`,
  },
});

const getUserEndpoints = (baseUrl: string) => ({
  v1: {
    // user: `${baseUrl}/v1/user`,
  },
});

const getTodoEndpoints = (baseUrl: string) => ({
  v1: {},
});

const getAnalyticsEndpoints = (baseUrl: string) => ({
  v1: {
    realtineUsers: `${baseUrl}/v1/analytics/realtime-users`,
  },
});

export const getEndpoints = () => {
  const environment = inject<Environment>(ENVIRONMENT);
  return {
    auth: getAuthEndpoints(environment.apiBaseUrl),
    user: getUserEndpoints(environment.apiBaseUrl),
    todo: getTodoEndpoints(environment.apiBaseUrl),
    analytics: getAnalyticsEndpoints(environment.apiBaseUrl),
  } as const;
};

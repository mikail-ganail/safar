import { AUTHENTICATION_PATHS, ERROR_PATHS, ROOT_PATHS, TODO_PATHS } from './paths.constants';

export const ROOT_URLS = {
  home: `/${ROOT_PATHS.home}`,
};

export const TODO_URLS = {
  todo: `${TODO_PATHS.base}`,
};

export const AUTH_URLS = {
  logIn: `/${AUTHENTICATION_PATHS.base}/${AUTHENTICATION_PATHS.logIn}`,
  register: `/${AUTHENTICATION_PATHS.base}/${AUTHENTICATION_PATHS.register}`,
  myAccount: `/${AUTHENTICATION_PATHS.base}/${AUTHENTICATION_PATHS.myAccount}`,
};

export const ERROR_URLS = {
  notFound: `/${ERROR_PATHS.base}/${ERROR_PATHS.notFound}`,
};

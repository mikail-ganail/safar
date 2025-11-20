import { ERROR_PATHS } from "~core/constants/paths.constants";
import { Error404 } from "./pages/error-404/error-404";
import { Route } from "@angular/router";

export const ERROR_ROUTES: Route[] = [{path: ERROR_PATHS.notFound, component: Error404}]
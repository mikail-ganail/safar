import { noAuthenticationGuard } from "~core/guards/no-authentication.guard";
import { AUTHENTICATION_PATHS } from "~core/constants/paths.constants";
import { Login } from "./pages/login/login";
import { MyAccount } from "./pages/my-account/my-account";
import { Register } from "./pages/register/register";
import { authenticationGuard } from "~core/guards/authentication.guard";

export const AUTHENTICATION_ROUTES = [
    {
        path: AUTHENTICATION_PATHS.logIn,
        component: Login,
        canActivaate: [noAuthenticationGuard]
    },
    {
        path: AUTHENTICATION_PATHS.register,
        component: Register,
        canActivaate: [noAuthenticationGuard]
    },
    {
        path: AUTHENTICATION_PATHS.myAccount,
        component: MyAccount,
        canActivaate: [authenticationGuard]
    }
]
/**
 * Route constants for the PetrosApp web application
 * Centralized route definitions to ensure consistency across the app
 */

export const ROUTES = {
  root: "/",
  login: "/auth/login",
  selectApp: "/select-app",
  apps: {
    aigameria: {
      home: "/aigameria/home",
      aichat: "/aigameria/aichat",
      community: "/community/aigameria",
      profile: "/aigameria/profile",
      wallet: "/aigameria/wallet"
    },
    adventurease: {
      home: "/adventurease/home",
      aichat: "/adventurease/aichat",
      community: "/community/adventurease",
      profile: "/adventurease/profile",
      wallet: "/adventurease/wallet"
    },
    drvetify: {
      home: "/drvetify/home",
      aichat: "/drvetify/aichat",
      community: "/community/drvetify",
      profile: "/drvetify/profile",
      wallet: "/drvetify/wallet"
    }
  }
};

export type AppName = 'aigameria' | 'adventurease' | 'drvetify';

export const getAppRoutes = (app: AppName) => ROUTES.apps[app];


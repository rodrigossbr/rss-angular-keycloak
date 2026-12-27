import { AppEnvironment, environment as environmentDefault } from './environment.default';

export const environment: AppEnvironment = {
  ...environmentDefault,
  production: false,
  demoMode: false,
};

## 2026-06-01 - ESLint Subpath Export Error in Client
**Learning:** Running `npm run lint` in the `client/` directory fails with `Error [ERR_PACKAGE_PATH_NOT_EXPORTED]` due to an incompatibility between the ESLint configuration and the environment's Node.js version.
**Action:** Use `npm run build` as a fallback to verify React/JSX syntax and type correctness when linting is unavailable.

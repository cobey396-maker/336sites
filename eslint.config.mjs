import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

/**
 * Next 16 removed `next lint`, so ESLint runs directly via `npm run lint`.
 * eslint-config-next ships native flat configs from v16, so these spread in
 * as-is — no FlatCompat shim.
 */
const config = [
  {
    // leads/ is a separate app with its own lint config.
    // .claude/skills holds vendored third-party skill libraries, not project
    // source — they are not ours to lint or fix.
    ignores: [".next/**", "out/**", "next-env.d.ts", ".claude/**", "leads/**"],
  },
  ...nextCoreWebVitals,
  ...nextTypeScript,
];

export default config;

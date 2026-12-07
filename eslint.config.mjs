import nextTypescript from "eslint-config-next/typescript";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const config = [...nextTypescript, ...nextCoreWebVitals, {
  rules: {
    'react/no-unescaped-entities': 'off',
    '@next/next/no-img-element': 'warn',
  },
}, {
  ignores: ["node_modules/**", ".next/**", "out/**", "dist/**", "build/**", "next-env.d.ts"]
}]

export default config

import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
    rules: {
      quotes: ['error', 'single'], // ← força aspas simples
      semi: ['error', 'always'], // opcional: força ponto e vírgula
      'comma-dangle': ['error', 'always-multiline'], // opcional: trailing comma
      'tailwindcss/classnames-order': 'warn', // ← adiciona a regra do plugin Tailwind CSS
    },
    plugins: ["tailwindcss"]
  },
];

export default eslintConfig;

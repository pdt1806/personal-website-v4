module.exports = {
  ignorePatterns: ['.eslintrc.cjs', 'next.config.mjs', 'postcss.config.cjs', '.next'],
  extends: ['mantine', 'eslint:recommended', 'plugin:@typescript-eslint/recommended'],
  parserOptions: {
    project: './tsconfig.json',
  },
  rules: {
    'react/react-in-jsx-scope': 'off',
    quotes: 'off',
  },
};

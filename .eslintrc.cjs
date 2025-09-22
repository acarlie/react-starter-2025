// .eslintrc.cjs
module.exports = {
    root: true,
    parser: "@typescript-eslint/parser",
    parserOptions: {
        ecmaVersion: 2021,
        sourceType: "module",
        ecmaFeatures: {
            jsx: true,
        },
    },
    env: {
        browser: true,
        es2021: true,
        node: true,
    },
    extends: [
        "airbnb",
        "airbnb/hooks",
        "plugin:@typescript-eslint/recommended",
        "plugin:prettier/recommended",
        "plugin:import/recommended",
    ],
    plugins: ["@typescript-eslint", "prettier"],
    rules: {
        // Prettier
        "prettier/prettier": "error",

        // React overrides
        "react/react-in-jsx-scope": "off", // Not needed in React 17+
        "react/jsx-filename-extension": [1, { extensions: [".tsx", ".jsx"] }], // Allow JSX in TSX files
        "react/function-component-definition": [
            2,
            { namedComponents: ["arrow-function", "function-declaration"] },
        ],
        "react/require-default-props": "off",
        "react/jsx-props-no-spreading": "off", // Off for react-hook-form

        // TS overrides
        "@typescript-eslint/no-unused-vars": ["error"],

        // Import overrides
        "import/extensions": "off", // Let TS handle extensions
        "import/prefer-default-export": "off",
        "import/no-extraneous-dependencies": [
            "error",
            {
                devDependencies: [
                    "**/*.test.{js,ts,jsx,tsx}",
                    "**/*.spec.{js,ts,jsx,tsx}",
                    "test/**",
                    "tests/**",
                    "**/jest.setup.{js,ts}",
                ],
            },
        ],
    },
    settings: {
        "import/resolver": {
            typescript: {
                alwaysTryTypes: true, // also look in @types packages
            }, // this lets eslint-plugin-import resolve TS paths
        },
        node: {
            extensions: [".js", ".jsx", ".ts", ".tsx"],
        },
    },
};

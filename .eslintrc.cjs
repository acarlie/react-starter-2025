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
        // Example overrides
        "prettier/prettier": "error",
        "react/react-in-jsx-scope": "off", // Not needed in React 17+
        "import/extensions": "off", // Let TS handle extensions
        "@typescript-eslint/no-unused-vars": ["error"],

        // ✅ Allow JSX in TSX files
        "react/jsx-filename-extension": [1, { extensions: [".tsx", ".jsx"] }],

        "import/prefer-default-export": "off",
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

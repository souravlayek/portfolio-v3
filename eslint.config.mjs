import next from "eslint-config-next";

const eslintConfig = [
  ...next,
  {
    // React Compiler rules added in eslint-plugin-react-hooks v6. They flag
    // existing animation components (Aceternity UI); kept as warnings until
    // those components are refactored.
    rules: {
      "react-hooks/immutability": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  { ignores: [".next/**", "node_modules/**", "out/**", "public/**"] },
];

export default eslintConfig;

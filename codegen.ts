import { CodegenConfig } from '@graphql-codegen/cli';

// const apiUrl = import.meta.env.VITE_API_URL;
// console.log(import.meta.env);
// if (!apiUrl) throw 'API_URL is not defined';

const config: CodegenConfig = {
  overwrite: true,
  schema: 'http://localhost:4000/graphql',
  documents: ['src/core/**/*.graphql'],
  generates: {
    './src/__generated__/graphql.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
      config: {
        withHooks: true,
      },
    },
  },
};

export default config;

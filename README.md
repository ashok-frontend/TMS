# React + TypeScript + Webpack

## Local development

Install the dependencies and start the Webpack development server:

```sh
npm install
npm run dev
```

`npm start` is an alias for `npm run dev`. The development server starts with hot module replacement. Webpack bundles React, TypeScript, Sass, and imported assets.

## Production build

```sh
npm run build
```

The optimized static site is written to `dist/`. The build runs the TypeScript project check before bundling.

To serve the production build locally after building:

```sh
npm run preview
```

## Lint

```sh
npm run lint
```




Keep commoncss style code in main.scss and make standard body tag style with box-sizing border-box
Implement dropdown menu smooth transition like skote sidement
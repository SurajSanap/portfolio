

## Local development

Install dependencies and start the development server:

```bash
npm install
npm start
```

The app is served at `http://localhost:3000`. To run the regression tests, use
`npm test -- --watchAll=false`; to create a production build, use `npm run build`.

## Deploying changes

#### 🔧 1. **Run the build step (if required before deploy)**

If your deployment platform **requires built files** (like a `dist/` or `build/` folder):

```bash
npm run build
```

This generates production-ready files.

#### 🧪 2. **Test locally (optional, but good practice)**

To make sure it works before you commit:

```bash
npm start
```

Make sure the app runs as expected.

#### ✅ 3. **Stage, commit, and push your change**

```bash
git add .
git commit -m "Fix: updated feature or bug fix description"
git push origin main
```


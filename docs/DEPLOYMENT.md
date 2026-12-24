# Deployment

This project uses Next.js static export (`output: 'export'` in next.config.ts). It does not require external services or secrets.

## Vercel
1. Import the GitHub repository in your Vercel account.
2. Set framework preset to Next.js; root directory is the repository root.
3. Use `npm ci` for dependency installation and `npm run build` for the build command.
4. Deploy the main branch on the free Hobby plan if eligible. The export is generated in `out/`.
5. Verify both the public production domain and the GitHub commit used for deployment.

When Git integration is enabled, pushes to the production branch trigger deployment automatically. Before changes, run the automated checks and review source. Confirm production status rather than relying on a preview URL.

## Generic static hosting
Serve the `out/` directory after a successful export. Deploy over HTTPS and avoid uploading node_modules, .next, local credentials or temporary QA files.

## Configuration
No .env file is needed. A production enquiry backend would require its own secure service and deployment configuration.

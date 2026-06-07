import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  // Pin the workspace root to this project (a stray lockfile lives in the parent dir).
  turbopack: { root: __dirname },
};

export default withNextIntl(nextConfig);

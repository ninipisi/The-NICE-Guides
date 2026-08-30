import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    // Cover art / trailer thumbnails are expected to come from external,
    // rights-cleared sources. Add the concrete hostnames here once real
    // media URLs are known (see README "Medien und Bildquellen").
    remotePatterns: [],
  },
};

export default withNextIntl(nextConfig);

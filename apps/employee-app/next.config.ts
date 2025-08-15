import type { NextConfig } from "next";
import withFlowbiteReact from "flowbite-react/plugin/nextjs";

const nextConfig: NextConfig = {
  /* config options here */
    reactStrictMode: true,
    output: "standalone",
    eslint: {
        ignoreDuringBuilds: true,

    },
    typescript: {
        ignoreBuildErrors: true
    }

};

export default withFlowbiteReact(nextConfig);
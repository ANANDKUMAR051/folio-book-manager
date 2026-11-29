import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDirectory = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
    outputFileTracingRoot: rootDirectory,

    async rewrites() {
        return [
            {
                source: "/api/:path*",
                destination: `${process.env.API_URL || "http://127.0.0.1:5000"}/api/:path*`
            }
        ];
    }
};

export default nextConfig;

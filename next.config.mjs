import path from "path";
import { fileURLToPath } from "url";

const projectDirectory = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  turbopack: {
    root: projectDirectory,
  },
};

export default nextConfig;

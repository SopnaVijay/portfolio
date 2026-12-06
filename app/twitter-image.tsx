import { site } from "@/content/site";
import OpenGraphImage from "./opengraph-image";

// Same card as the Open Graph image; config is declared here so Next can read it statically.
export const alt = `${site.name}, AI Engineer building production agents`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default OpenGraphImage;

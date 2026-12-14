import { site } from "./data/site.mjs";

export default function sitemap() {
  return [{ url: site.url }];
}

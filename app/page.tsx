import HomeClient from "@/components/HomeClient";
import { buildStructuredData } from "@/lib/seo";

const STRUCTURED_DATA_JSON = JSON.stringify(buildStructuredData()).replace(
  /</g,
  "\\u003c"
);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA_JSON }}
      />
      <HomeClient />
    </>
  );
}

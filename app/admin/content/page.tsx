import { Suspense } from "react";
import { connection } from "next/server";
import { getSiteContent } from "@/lib/siteContent";
import ContentForm from "./ContentForm";

async function ContentLoader() {
  await connection();
  const siteContent = await getSiteContent();
  return <ContentForm initialContent={siteContent} />;
}

export default function AdminContentPage() {
  return (
    <Suspense fallback={<div className="py-12 text-sm text-[#0b0b0c]/50">Loading content...</div>}>
      <ContentLoader />
    </Suspense>
  );
}

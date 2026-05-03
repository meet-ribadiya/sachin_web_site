"use client";

import dynamic from "next/dynamic";

// ✅ allowed here (client component)
const PageLoader = dynamic(() => import("@/components/page-loader"), {
  ssr: false,
});

export default function ClientWrapper() {
  return <PageLoader />;
}
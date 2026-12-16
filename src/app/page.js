import { Suspense } from "react";
import HomePageContent from "./HomePageContent";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading products...</div>}>
      <HomePageContent />
    </Suspense>
  );
}
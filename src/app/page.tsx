"use client";

import dynamic from "next/dynamic";

const ARExperience = dynamic(() => import("./components/ARExperience"), {
  ssr: false,
});

export default function Home() {
  return (
    <div className="fixed inset-0">
      <ARExperience />
    </div>
  );
}

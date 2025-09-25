"use client";
import React, { useEffect, useState } from "react";
import { BuilderComponent, builder } from "@builder.io/react";
import RubberLanding from "@/components/RubberLanding";
import RUBBER from "@/components/ui/RUBBER"; // your voice assistant
import { EtheralShadow } from "@/components/ui/etheral-shadow";

const MODEL = "page"; // use "page" model in Builder.io

const Page = () => {
  const [content, setContent] = useState<any>(null);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  useEffect(() => {
    builder
      .get(MODEL, { url: window.location.pathname })
      .promise()
      .then((res) => setContent(res));
  }, []);

  // Disable background scroll when demo modal is open
  useEffect(() => {
    document.body.style.overflow = isDemoOpen ? "hidden" : "auto";
  }, [isDemoOpen]);

  const openDemo = () => setIsDemoOpen(true);
  const closeDemo = () => setIsDemoOpen(false);

  if (content) {
    // Render Builder.io content if available
    return <BuilderComponent model={MODEL} content={content} />;
  }

  // Default fallback: RUBBER Landing Page
return (
  <div className="relative w-full min-h-screen overflow-hidden">
    <EtheralShadow
      color="rgba(91, 99, 118, 0.67)"
      animation={{ scale: 80, speed: 90 }}
      noise={{ opacity: 0.5, scale: 1.2 }}
      style={{ position: "absolute", inset: 0 }}
    />

    {!isDemoOpen && <RubberLanding onNavigateToDemo={openDemo} />}

    {isDemoOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur">
        <div className="relative w-full max-w-3xl min-h-[80vh] bg-transparent rounded-2xl overflow-hidden border border-transparent flex flex-col justify-center items-center">
          <button
            onClick={closeDemo}
            className="absolute top-4 right-4 text-white text-2xl font-bold hover:text-red-500 z-50"
          >
            &times;
          </button>
          <RUBBER />
        </div>
      </div>
    )}
  </div>
);

};

export default Page;

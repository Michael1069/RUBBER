"use client";

import { Builder } from "@builder.io/react";
import RUBBER from "@/components/ui/RUBBER";
import { EtheralShadow } from "@/components/ui/etheral-shadow";
import RubberLanding from "@/components/RubberLanding";
// Register RUBBER
Builder.registerComponent(RUBBER, {
  name: "RUBBER",
  inputs: [],
});

// Register EtheralShadow
Builder.registerComponent(EtheralShadow, {
  name: "EtheralShadow",
  inputs: [
    {
      name: "color",
      type: "string",
      defaultValue: "rgba(128, 128, 128, 0.8)",
    },
    {
      name: "animation",
      type: "object",
      defaultValue: { scale: 80, speed: 90 },
    },
    {
      name: "noise",
      type: "object",
      defaultValue: { opacity: 0.5, scale: 1.2 },
    },
  ],
});
// ✅ Register RubberLanding
Builder.registerComponent(RubberLanding, {
  name: "RubberLanding",
  inputs: [], // if you want props like "title" or "subtitle", add them here
});
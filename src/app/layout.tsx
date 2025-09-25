"use client";

import "./globals.css";
import "../builder-registry"; // 👈 this ensures components are registered
import { BuilderComponent, builder } from "@builder.io/react";
import { useEffect, useState } from "react";

builder.init("e4811ff65ee749bb95855147327638cd"); // 🔑 from Builder.io dashboard


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

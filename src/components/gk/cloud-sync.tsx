"use client";
import { useEffect } from "react";
import { startCloudSync } from "@/lib/cloud-sync";
export function CloudSync() {
  useEffect(() => { startCloudSync(); }, []);
  return null;
}

"use client";

import { usePathname } from "next/navigation";
import Support from "./Support";

const HIDDEN_PATHS = [
  "/login",
  "/signup",
  "/tenant/messages",
  "/super-admin/login",
  "/super-admin/transactions",
  "/super-admin/dashboard",
  "/super-admin/support-info",
  "/super-admin/analytics",
  "/super-admin/notifications",
  "/landlord/upload-listings/long-term",
  "/landlord/upload-listings",
  "/landlord/upload-listings/shortlet",
  "/landlord/edit-property",
  "/landlord/my-listings",
];

export default function SupportGate() {
  const pathname = usePathname();
  const isHidden = HIDDEN_PATHS.some(
    (path) => pathname === path || pathname?.startsWith(`${path}/`),
  );

  if (isHidden) return null;

  return <Support />;
}

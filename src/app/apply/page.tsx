import type { Metadata } from "next";
import ApplyForm from "@/components/homepage-v2/ApplyForm";

export const metadata: Metadata = {
  title: "Apply — Founding Member Program | Book Moar",
  description:
    "Apply for one of the first five Book Moar Founding Member spots: $149 one-time setup, $79/month locked rate, no long-term contract, no payment collected during application.",
};

export default function ApplyPage() {
  return <ApplyForm />;
}

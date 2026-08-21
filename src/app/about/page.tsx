import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import AboutPage from "@/components/AboutPage/AboutPage";

export const metadata: Metadata = {
  title: "Info — Jeter W.",
  description: "About Jeter Weng, a Taiwanese product designer and strategist based in the United States.",
};

export default function About() {
  return (
    <>
      <SiteHeader />
      <AboutPage />
      <SiteFooter />
    </>
  );
}

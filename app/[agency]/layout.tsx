import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { poppins } from "@/lib/font";
import { Toaster } from "sonner";

import Navbar from "@/components/common/navbar";
import Footer from "@/components/common/footer";
import SupportWidget from "@/components/common/support-widget";

import { BRAND } from "@/lib/data";
import { getAgency } from "@/lib/agencies";
import { agencies } from "@/lib/agencies";

type Props = {
  children: React.ReactNode;
  params: Promise<{ agency: string }>;
};

export async function generateStaticParams() {
  return Object.keys(agencies).map((agency) => ({
    agency: agency,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { agency } = await params;
  const company = getAgency(agency);

  return {
    title: company.name || BRAND.name,
    description: BRAND.tagline,
  };
}

export default async function AgencyLayout({ children, params }: Props) {
  const { agency } = await params;

  return (
    <html lang="en">
      <body className={cn(poppins.variable, "antialiased")}>
        <div className="flex min-h-dvh flex-col">
          <Navbar agency={agency} />

          <main className="flex-1 pt-16 md:pt-20">{children}</main>

          <Footer agency={agency} />

          <SupportWidget />
        </div>

        <Toaster />
      </body>
    </html>
  );
}

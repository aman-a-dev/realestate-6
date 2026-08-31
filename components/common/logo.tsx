import Image from "next/image";
import { getAgency } from "@/lib/agencies";

interface LogoProps {
  agency?: string;
}

export default function Logo({ agency = "default" }: LogoProps) {
  const company = getAgency(agency);

  return (
    <Image
      src={company.logo}
      alt={`${company.name} logo`}
      height={40}
      width={40}
      className="w-30 mt-2"
      loading="eager"
      style={{ width: "50px", height: "auto" }}
    />
  );
}

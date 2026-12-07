import { permanentRedirect } from "next/navigation";

export default function LegacyCompanyPage() {
  permanentRedirect("/");
}

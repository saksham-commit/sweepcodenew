import LegalPage from "../components/ui/LegalPage";
import { TERMS } from "../content/legal";

export default function Terms() {
  return <LegalPage doc={TERMS} crumb="Terms of Service" />;
}

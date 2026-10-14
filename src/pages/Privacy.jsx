import LegalPage from "../components/ui/LegalPage";
import { PRIVACY } from "../content/legal";

export default function Privacy() {
  return <LegalPage doc={PRIVACY} crumb="Privacy Policy" />;
}

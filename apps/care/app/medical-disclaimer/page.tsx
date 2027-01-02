import { legal } from "../content";
import { LegalPage } from "../ui";

const doc = legal.disclaimer;
export const metadata = { title: doc.title, description: doc.intro };

export default function Page() {
  return <LegalPage doc={doc} />;
}

import { canDeliver } from "../api/mail";
import { band, wrap } from "../styles";
import Form from "./form";

export const metadata = { title: "Your data", description: "Ask MEDIVANTA CARE to delete, copy or correct the details you sent." };

export default function Page() {
  return (
    <main className={band}>
      <div className={`${wrap} space-y-8`}>
        <div className="max-w-2xl space-y-3">
          <h1 className="h1">Your data</h1>
          <p>
            Ask us to delete, correct or send you the details from your enquiry, or withdraw your consent. This is free and you
            do not need to give a reason. Please do not send identity documents.
          </p>
        </div>
        <div className="max-w-2xl"><Form open={canDeliver} /></div>
      </div>
    </main>
  );
}

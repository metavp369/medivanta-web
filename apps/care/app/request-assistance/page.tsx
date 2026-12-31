import { Header, Footer } from "../ui";
import Form from "./form";
export const metadata = { title: "Request assistance | MEDIVANTA CARE" };

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-xl px-6 py-14">
        <h1 className="text-4xl font-extrabold">Request medical travel assistance</h1>
        <p className="mt-4">Tell us the basics. Please do not include medical reports, diagnoses or identity documents.</p>
        <Form />
      </main>
      <Footer />
    </>
  );
}

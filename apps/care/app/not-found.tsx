import Link from "next/link";
import { Icon } from "./icons";
import { band, card, cta, textLink, wrap } from "./styles";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className={`bg-mist ${band}`}>
      <div className={wrap}>
        <div className={`${card} flex max-w-2xl flex-col items-start gap-4 lg:p-8`}>
          <Icon name="explore" className="size-8 text-link" />
          <h1 className="h1">We could not find that page</h1>
          <p>
            The link may be out of date or the address may have been typed incorrectly. You can return to the home page or go
            straight to our short assistance request form.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
            <Link href="/" className={`${cta} px-6`}>Back to Home</Link>
            <Link href="/request-assistance" className={textLink}>Request assistance</Link>
          </div>
        </div>
      </div>
    </main>
  );
}

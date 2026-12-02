import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">404</p>
      <h1 className="font-display mt-3 text-5xl">This tray came out empty.</h1>
      <p className="mt-4 text-cocoa-soft">The page you were looking for isn’t on the counter.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-cocoa px-6 py-3.5 font-semibold text-cream">Back home</Link>
        <Link href="/shop" className="rounded-full border border-cocoa/25 px-6 py-3.5 font-semibold">Visit the shop</Link>
      </div>
    </div>
  );
}

export function PageIntro({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-10 md:px-10 md:pb-14 md:pt-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">{kicker}</p>
      <h1 className="font-display mt-3 max-w-4xl text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98]">{title}</h1>
      {lede && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cocoa-soft">{lede}</p>}
      {children}
    </div>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-10 md:px-10 [&_h2]:font-display [&_h2]:mt-12 [&_h2]:text-3xl [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-cocoa-soft [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-cocoa-soft">
      {children}
    </div>
  );
}

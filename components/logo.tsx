/* Il logo della casa: disegno completo oppure, nelle misure piccole, solo la casetta. */
export function Logo({ mark = false, className = "" }: { mark?: boolean; className?: string }) {
  const name = mark ? "logo-mark" : "logo";
  const [width, height] = mark ? [227, 139] : [727, 419];
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/assets/${name}-light.webp`} alt="" width={width} height={height} className={`h-auto dark:hidden ${className}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/assets/${name}-dark.webp`} alt="" width={width} height={height} loading="lazy" className={`hidden h-auto dark:block ${className}`} />
    </>
  );
}

/** ASP の計測画像（1×1）。src は発行コードのまま渡す */
export default function AffPixel({ src }: { src?: string | null }) {
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} width={1} height={1} alt="" loading="lazy" style={{ border: "none", position: "absolute" }} />
  );
}

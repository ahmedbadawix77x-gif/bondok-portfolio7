const words = ["Branding", "Posters", "Social Ads", "Packaging", "Illustration", "Motion", "Logo Design"];
export function Marquee() {
  const row = [...words, ...words].map((w, i) => (
    <span key={i}>{w} <i>✺</i></span>
  ));
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__t">{row}{row}</div>
    </div>
  );
}

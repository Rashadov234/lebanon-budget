/** Title and short introduction at the top of each section. */
export default function SectionIntro({ title, children }) {
  return (
    <>
      <h2 className="section-title">{title}</h2>
      <p className="section-lede">{children}</p>
    </>
  );
}

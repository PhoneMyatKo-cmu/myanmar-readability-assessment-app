export function Nav() {
  return (
    <nav
      aria-label="Main navigation"
      className="rounded-[14px] border border-theme-border bg-[linear-gradient(145deg,#fffdf8,#f6efe3)] px-[1.4rem] py-5 shadow-[0_8px_20px_rgba(93,73,42,0.08)]"
    >
      <h1 className="m-0 font-heading text-[clamp(1.45rem,2.2vw,2rem)] text-[#17324a]">
        Myanmar Text Readability Checker
      </h1>
      <p className="mt-[0.45rem] text-theme-muted">
        Analyze Myanmar text and estimate readability level.
      </p>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[var(--bg)] py-10 text-center text-sm text-white/60">
      © {new Date().getFullYear()}{" "}
      <span className="text-[var(--accent)] font-medium">Denis Timofeenko</span>
      . All rights reserved.
    </footer>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-6 text-2xl font-semibold text-[var(--accent)]">
          About Me
        </h2>
        <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6 md:p-8">
          <div className="space-y-4 text-base md:text-lg text-white/80 leading-relaxed">
            <p>Hi, I&apos;m Denis 👋</p>
            <p>
              I&apos;m a software engineer who builds for the web. I care about
              the small stuff - clean code, smooth interactions, interfaces that
              just feel right. Figuring out problems and polishing the details
              is the part of this work I actually enjoy.
            </p>
            <p>
              Outside of coding, I keep things pretty simple: a steady routine,
              always something new to learn, and the occasional competitive
              game. I&apos;m also a huge dog person - Labradors, Corgis, and
              Hachiko especially 🐾
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

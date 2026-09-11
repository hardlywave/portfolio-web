import { moduleFontProps, type FontOverrides } from "@/constants/fonts";

const TIMELINE = [
  {
    year: "2025 - NOW",
    role: "M.S. Computer Science",
    company: "SNHU · SOFTWARE ENGINEERING · IN PROGRESS",
  },
  {
    year: "MAY - AUG 2023",
    role: "AI Training & Testing Specialist",
    company: "SCALE AI · FREELANCE · REMOTE",
  },
  {
    year: "JAN - MAY 2023",
    role: "Volunteer",
    company: "CLIMATE NEUTRAL · REMOTE",
  },
  {
    year: "APR 2021 - FEB 2022",
    role: "Software Engineer",
    company: "XFUTURUM · CONTRACT · REMOTE",
  },
  {
    year: "APR 2020 - APR 2021",
    role: "Frontend Developer",
    company: "MEDIAPARK · PART-TIME · MINSK",
  },
  {
    year: "2018 - 2022",
    role: "B.S. Computer Science",
    company: "BSUIR · MINSK, BELARUS",
  },
];

/** `fonts` overrides the global font roles for this module only. */
export default function AboutModule({ fonts }: { fonts?: FontOverrides }) {
  return (
    <div {...moduleFontProps(fonts, "module-inner")}>
      <div className="mod-head">
        <div>
          <div className="mod-eyebrow">&gt; 05 // OPERATOR.DOSSIER</div>
          <div className="mod-title">
            <span className="gl" data-text="ABOUT">
              ABOUT
            </span>
          </div>
        </div>
        <div className="mod-meta">ACCESS LEVEL · PUBLIC</div>
      </div>

      <div className="about-grid">
        <div className="about-bio">
          <p>
            Hi, I&apos;m <span>Denis</span> 👋 - a software engineer who builds
            for the web.
          </p>
          <p>
            I care about the small stuff - <span>clean code</span>, smooth
            interactions, interfaces that just feel right. Figuring out problems
            and polishing the details is the part of this work I actually enjoy.
          </p>
          <p>
            Outside of coding, I keep things pretty simple: a steady routine,
            always something new to learn, and the occasional competitive game.
            I&apos;m also a huge dog person - Labradors, Corgis, and Hachiko
            especially 🐾
          </p>
        </div>

        <div className="timeline">
          {TIMELINE.map((item) => (
            <div className="tl-item" key={`${item.year}-${item.role}`}>
              <div className="tl-year">{item.year}</div>
              <div className="tl-role">{item.role}</div>
              <div className="tl-co">{item.company}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

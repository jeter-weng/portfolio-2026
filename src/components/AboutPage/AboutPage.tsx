import type { ReactNode } from "react";
import Link from "next/link";
import Polaroid from "@/components/Polaroid/Polaroid";
import CopyEmailButton from "@/components/CopyEmailButton/CopyEmailButton";
import styles from "./AboutPage.module.css";

const LINKEDIN_URL = "https://www.linkedin.com/in/jeter-w/";
const RESUME_URL = "#";

const CLIENTS =
  "ABM, Advantech, Binance, Garmin, Gogoro, Google, Goodnotes, Logitech, NeuinX, Noodoe, OpenAI, SAP, Siemens, and Volvo.";

const RECOMMENDATIONS = [
  {
    title: "Senior UX Designer @ Google",
    quote:
      "From the very beginning, Jeter displayed an insatiable eagerness to learn and embrace new challenges. His proactive nature and remarkable ability to grasp new concepts swiftly were truly impressive. Besides, what truly stood out to me was Jeter's exceptional work efficiency and his innate sense of organization, all while maintaining a deep passion for his work and a genuine, caring personality.",
    name: "Diona",
  },
  {
    title: "Senior UX Designer @ Google",
    quote:
      "From the very beginning, Jeter displayed an insatiable eagerness to learn and embrace new challenges. His proactive nature and remarkable ability to grasp new concepts swiftly were truly impressive. Besides, what truly stood out to me was Jeter's exceptional work efficiency and his innate sense of organization, all while maintaining a deep passion for his work and a genuine, caring personality.",
    name: "Diona",
  },
  {
    title: "Senior UX Designer @ Google",
    quote:
      "From the very beginning, Jeter displayed an insatiable eagerness to learn and embrace new challenges. His proactive nature and remarkable ability to grasp new concepts swiftly were truly impressive. Besides, what truly stood out to me was Jeter's exceptional work efficiency and his innate sense of organization, all while maintaining a deep passion for his work and a genuine, caring personality.",
    name: "Diona",
  },
];

function SectionHeading({ children, as: Tag = "h2" }: { children: ReactNode; as?: "h1" | "h2" }) {
  return (
    <>
      <Tag className={styles.sectionHeading}>{children}</Tag>
      <hr className={styles.divider} />
    </>
  );
}

function ActionLinks() {
  return (
    <div className={styles.actionLinks}>
      <CopyEmailButton />
      <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={styles.actionLink}>
        ↗ Visit LinkedIn
      </a>
      <a href={RESUME_URL} className={styles.actionLink} download>
        ↓ Download Resume
      </a>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <Link href="/" className={styles.backLink}>
        ← Back to Projects
      </Link>

      <div className={styles.content}>
        <section className={styles.section}>
          <div className={styles.textColumn}>
            <SectionHeading as="h1">Hi, this is Jeter Weng</SectionHeading>
            <p className={styles.lede}>I&apos;m skilled at tackling ambiguity and complexity</p>
            <div className={styles.body}>
              <p>I am a Taiwanese product designer and strategist based in the United States.</p>
              <p>
                I was trained to design for emerging fields through leading several human–AI collaboration research
                projects at the Computer Science MIS Lab. This work resulted in first-author publications in AI and
                HCI, including a paper at ACM CHI that received a Best Paper Honorable Mention.
              </p>
              <p>
                Now, I work closely with AI/ML scientists on rapid prototyping, model evaluation, and
                hypothesis-driven experiments to build user-centered AI that creates value for both users and the
                business.
              </p>
              <p>
                Beyond hands-on design, I&apos;ve developed principles and workflows to help teams grow. Recently, I
                lectured on design and mentored students at NTUST and TUM.
              </p>
            </div>
            <p className={styles.subheading}>Clients</p>
            <p className={styles.body}>{CLIENTS}</p>
          </div>
          <div className={styles.asideColumn}>
            <Polaroid
              size="lg"
              src="/about/photo-corporate-smile.jpg"
              alt="Jeter Weng smiling in a corporate headshot"
              caption="Corporate smile"
            />
            <ActionLinks />
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.textColumn}>
            <SectionHeading>Looking at the Stars</SectionHeading>
            <div className={styles.body}>
              <p>
                I was a journalist, covering inequality and digital literacy, where I saw how poor technology design
                can leave people behind.
              </p>
              <p>
                AI is evolving quickly, with new tools and buzzwords appearing every day. I know many design
                decisions are shaped by forces beyond our control. Still, I want to hold on to one belief: good
                design, grounded in empathy, can improve lives. Treat people as humans, not just as users.
              </p>
            </div>
          </div>
          <div className={styles.photoStack}>
            <Polaroid
              size="md"
              src="/about/photo-news-report.jpg"
              alt="News report about Jeter Weng's journalism work"
              caption="News report"
              className={styles.stackBack}
              style={{ bottom: 123, right: 189 }}
            />
            <Polaroid
              size="md"
              src="/about/photo-tested-prototype.jpg"
              alt="Testing a prototype"
              caption="Tested prototype"
              rotate={15}
              className={styles.stackFront}
              style={{ bottom: 0, right: 7 }}
            />
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.textColumn}>
            <SectionHeading>Beyond Design</SectionHeading>
            <div className={styles.body}>
              <ol className={styles.numberedList}>
                <li>
                  I passed the national Chinese cuisine chef exam. Here&apos;s my culinary portfolio, just in case AI
                  replaces me (?)
                </li>
                <li>
                  I&apos;ve consistently practiced Pilates, boxing, and strength training for years, which helps me
                  stay mentally sharp and make sound decisions.
                </li>
                <li>Of course, Pokémon and anime</li>
              </ol>
            </div>
          </div>
          <div className={styles.photoStack}>
            <Polaroid
              size="md"
              src="/about/photo-cooked-thai-meals.jpg"
              alt="Thai meals Jeter Weng cooked"
              caption="Cooked Thai meals"
              className={styles.stackBack}
              style={{ bottom: 0, right: 0 }}
            />
            <Polaroid
              size="md"
              src="/about/photo-passed-chef-exam.jpg"
              alt="Jeter Weng after passing the chef exam"
              caption="Passed the chef exam"
              rotate={15}
              className={styles.stackFront}
              style={{ bottom: 77, right: 125 }}
            />
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.textColumn}>
            <SectionHeading>Grateful for guiding lights</SectionHeading>
            <div className={styles.body}>
              <p>
                Workdays should be happy. I&apos;m grateful for these notes from people I&apos;ve worked with.
                Designers recognize my design crafts. Engineers value my technical fluency. Product managers
                appreciate my ownership and positive energy.
              </p>
              <p>You can also read the recommendations here in LinkedIn.</p>
            </div>
          </div>
          <div className={styles.photoStack}>
            <Polaroid
              size="md"
              src="/about/photo-design-team-meetup.jpg"
              alt="Design team meetup"
              caption="Design team meetup"
              className={styles.stackBack}
              style={{ bottom: 0, right: 189 }}
            />
            <Polaroid
              size="md"
              src="/about/photo-product-pitch.jpg"
              alt="Jeter Weng pitching a product"
              caption="Product pitch"
              rotate={-15}
              className={styles.stackFront}
              style={{ bottom: 77, right: 0 }}
            />
          </div>
        </section>

        <ul className={styles.recommendationList}>
          {RECOMMENDATIONS.map((rec, i) => (
            <li key={i} className={styles.recommendation}>
              <p className={styles.recommendationTitle}>{rec.title}</p>
              <p className={styles.recommendationQuote}>{rec.quote}</p>
              <div className={styles.recommendationAuthor}>
                <span className={styles.avatar} aria-hidden />
                <span className={styles.recommendationName}>{rec.name}</span>
              </div>
            </li>
          ))}
        </ul>

        <section id="contact" className={styles.section}>
          <div className={styles.textColumn}>
            <SectionHeading>Open to work</SectionHeading>
            <p className={styles.body}>
              Thanks for reading! I&apos;m a U.S. permanent resident, no sponsorship needed to join a great team.
              Let&apos;s connect!
            </p>
            <ActionLinks />
          </div>
          <div className={styles.photoStack}>
            <Polaroid
              size="md"
              src="/about/photo-vibe-coding.jpg"
              alt="Jeter Weng vibe coding"
              caption="Vibe coding"
              className={styles.stackBack}
              style={{ bottom: 29, right: 19 }}
            />
            <Polaroid
              size="md"
              src="/about/photo-design-lecture.jpg"
              alt="Jeter Weng giving a design lecture"
              caption="Design lecture"
              rotate={-15}
              className={styles.stackFront}
              style={{ bottom: 77, right: 125 }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

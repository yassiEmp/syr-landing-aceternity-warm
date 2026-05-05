"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { Fraunces, Instrument_Serif, Inter } from "next/font/google";

import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { CtaButton } from "@/components/landing/cta-button";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600"] });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const inter = Inter({ subsets: ["latin"] });

function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const useCases = [
  {
    title: "The text fight at midnight",
    description:
      "When the whole relationship is happening on a screen. SYR sits inside the chat — when a message lands wrong, the translation underneath shows what was actually meant, before you spiral.",
    link: "#",
  },
  {
    title: "The same fight, again",
    description:
      "Six structured stages. One person speaks, the other reflects. The AI keeps both of you on track. Most couples finish their first session having said something they've been holding in for months.",
    link: "#",
  },
  {
    title: "When you can't even start",
    description:
      "SYR's private space is a place to think out loud — to figure out what you actually feel, what you actually need, and how to say it without it landing as an attack.",
    link: "#",
  },
  {
    title: "The slow drift",
    description:
      "You don't have problems. You have distance. Weekly appreciation prompts and bid-detection — designed for couples in quiet, not in crisis.",
    link: "#",
  },
];

const notList = [
  "SYR is not therapy. No diagnosis, no treatment, no replacement for a trained professional. If you're in crisis or in danger, SYR will say so and point you to someone who can actually help.",
  "SYR is not a couples app you have to remember to open. It lives inside the chat you already use every day.",
  "SYR is not a daily question you'll get bored of in two weeks. No content backlog. No quiz to argue about.",
  "SYR will not pick a winner. Ever. The AI is built to be neutral. If you want a tool that takes your side, this isn't it.",
  "SYR will not edit your words. What you type is what your partner reads. The AI adds context — never censorship.",
  "SYR is not \"AI girlfriend\" software. It is the opposite of that. It exists to bring you closer to the human you already love.",
];

const faqs: { q: string; a: string }[] = [
  {
    q: "What if my partner won't use it?",
    a: "You can use SYR alone. The private space is yours — your partner doesn't see it and doesn't need an account for you to start. Many users tell us their partner joined a few weeks later, after noticing they were communicating differently. You can't force someone to change. But you can change yourself, and let curiosity do the rest.",
  },
  {
    q: "Is this therapy?",
    a: "No. SYR is a communication tool. We help you talk. We don't diagnose, treat, or replace a licensed professional. If something serious surfaces — abuse, crisis, a mental-health emergency — SYR will tell you so directly and point you to real help.",
  },
  {
    q: "Will the AI take sides?",
    a: "No. The mediator is built on a hard rule of neutrality. It will never assign blame, declare a winner, or recommend separation. If you want a tool that confirms you were right — this is the wrong product.",
  },
  {
    q: "Does my partner see what I say in the private space?",
    a: "Never. The private channel is scoped to your account at the database level. There is no UI, no setting, no edge case where your partner can read it. Even if they ask SYR's AI directly in the couple chat, the AI cannot access it.",
  },
  {
    q: "What if we've already tried therapy and it didn't work?",
    a: "A lot of our users say exactly that. SYR isn't trying to replace what therapy does. It's trying to fill the time when therapy isn't there — the random Tuesday at 11pm when the fight actually happens. Some couples use SYR alongside their therapist. Some come to SYR after giving up on therapy entirely. Both work.",
  },
  {
    q: "Is it safe to use AI for something this personal?",
    a: "Honest answer: that's the right question to ask. Your conversations are encrypted in transit and at rest. We don't sell your data. We don't train on your messages. The AI is configured to never fabricate quotes from your partner, never push you toward a verdict, and to step back the moment something serious surfaces. If you ever want to leave, you can delete everything in one tap.",
  },
  {
    q: "How is this different from ChatGPT?",
    a: "ChatGPT gives you generic advice when you describe a fight to it. SYR sits inside the actual conversation between you and your partner — translating in real time, catching escalation, structuring guided sessions. ChatGPT is a search engine for feelings. SYR is a mediator in the room.",
  },
  {
    q: "What does SYR stand for?",
    a: "Save Your Relationship. We named it that on purpose. We didn't want a clever, abstract name. We wanted the name to do the same job the product does: name the thing out loud.",
  },
];

function PriceCard({
  name,
  price,
  cadence,
  tag,
  features,
  cta,
  note,
  featured,
}: {
  name: string;
  price: string;
  cadence: string;
  tag: string;
  features: string[];
  cta: string;
  note?: string;
  featured?: boolean;
}) {
  return (
    <div
      className={cx(
        "relative rounded-3xl p-8 h-full flex flex-col",
        featured
          ? "bg-[var(--background)]"
          : "bg-[var(--background)] border border-[var(--rose-light)]/50"
      )}
    >
      <h3 className={cx(fraunces.className, "text-2xl font-medium")}>{name}</h3>
      <div className="mt-4">
        <span className={cx(fraunces.className, "text-3xl font-medium text-[var(--rose-dark)]")}>{price}</span>{" "}
        <span className="text-sm text-[var(--muted-foreground)]">· {cadence}</span>
      </div>
      <p className={cx(instrument.className, "mt-3 text-base italic text-[var(--muted-foreground)]")}>{tag}</p>
      <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[var(--foreground)]/85 flex-1">
        {features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-[var(--rose)] mt-1">·</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <CtaButton>{cta}</CtaButton>
        {note ? (
          <p className={cx(instrument.className, "mt-4 text-xs italic text-[var(--muted-foreground)]")}>{note}</p>
        ) : null}
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className={cx(inter.className, "min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]")}>
        <header className="sticky top-0 z-50 w-full border-b border-[var(--rose-light)]/40 bg-[var(--background)]/80 backdrop-blur">
          <div className="mx-auto max-w-6xl flex h-16 items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-[var(--rose)] fill-[var(--rose)]" />
              <span className={cx(fraunces.className, "font-semibold text-lg tracking-tight")}>SYR</span>
            </Link>
            <nav className="flex items-center gap-2">
              <a href="#get-started" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] px-3 py-2">
                Sign in
              </a>
              <CtaButton size="sm" className="px-5 py-3 text-sm">
                Start free
              </CtaButton>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          {/* SECTION 1 — HERO (Spotlight + TextGenerateEffect — showpiece) */}
          <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
            <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="var(--rose)" />
            <Spotlight className="-top-10 -left-20 md:top-20 md:-left-10 opacity-60" fill="var(--rose-light)" />
            <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
              <h1 className={cx(fraunces.className, "text-4xl md:text-6xl font-medium tracking-tight leading-[1.05] text-balance")}>
                The opposite of fighting faster.
              </h1>
              <div className={cx(fraunces.className, "mt-3 text-3xl md:text-5xl font-medium leading-[1.1] text-[var(--rose-dark)]")}>
                <TextGenerateEffect
                  words="Us against the problem. Not us against each other."
                  className="font-medium"
                  duration={0.9}
                />
              </div>
              <p className="mt-10 text-lg md:text-xl text-[var(--muted-foreground)] leading-relaxed max-w-2xl mx-auto">
                SYR is an AI mediator that lives inside your couple&apos;s chat. It catches the moment a conversation
                starts to spiral — and helps both of you say what you actually mean, before someone says something
                they can&apos;t take back.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <CtaButton>Start free — no partner required</CtaButton>
                <Link href="#how" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--rose)] underline-offset-4 hover:underline">
                  See how it works →
                </Link>
              </div>
              <p className={cx(instrument.className, "mt-8 text-sm italic text-[var(--muted-foreground)]")}>
                Your partner doesn&apos;t have to download anything. You can start alone.
              </p>
              <p className="mt-3 text-xs text-[var(--muted-foreground)]/70">
                Built with couples therapists. Private by design. Free to start.
              </p>
            </div>
          </section>

          {/* SECTION 2 — THE MIRROR */}
          <section className="py-24 md:py-32 bg-[var(--rose-light)]/20">
            <div className="mx-auto max-w-3xl px-6">
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--rose-dark)] mb-6">The quiet part out loud</p>
              <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight")}>
                You can already script how this ends.
              </h2>
              <div className="mt-10 space-y-6 text-lg leading-relaxed text-[var(--foreground)]/85">
                <p>You bring it up — carefully, this time.</p>
                <p>They go quiet. Or defensive. Or both.</p>
                <p>
                  You explain it again, in different words. They say{" "}
                  <em className={instrument.className}>&ldquo;of course you&apos;d make this about yourself.&rdquo;</em>{" "}
                  You feel that familiar sentence land in your chest.
                </p>
                <p>
                  By midnight you&apos;re texting things you&apos;ll regret tomorrow. By Tuesday, you&apos;re walking on
                  eggshells. By next week, you&apos;re back here — same fight, different costume.
                </p>
                <p>You&apos;re not crazy. You&apos;re not too sensitive. You&apos;re not &ldquo;starting things.&rdquo;</p>
                <p>You&apos;re just two people who love each other and forgot how to land a sentence.</p>
              </div>
              <blockquote className={cx(instrument.className, "mt-12 border-l-2 border-[var(--rose)] pl-6 italic text-xl md:text-2xl text-[var(--foreground)]/80")}>
                &ldquo;I&apos;d better off just talk to my cat or a tree hole.&rdquo;
                <footer className="mt-3 text-sm not-italic text-[var(--muted-foreground)]">
                  — a woman on r/Marriage, talking about her husband
                </footer>
              </blockquote>
            </div>
          </section>

          {/* SECTION 3 — THE TURN */}
          <section className="py-24 md:py-32">
            <div className="mx-auto max-w-3xl px-6">
              <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight")}>
                Therapy is one hour a week.
                <br />
                <span className="text-[var(--rose-dark)]">You have the other 167.</span>
              </h2>
              <div className="mt-10 space-y-6 text-lg leading-relaxed text-[var(--foreground)]/85">
                <p>
                  The fights don&apos;t happen in the therapist&apos;s office. They happen at 11pm. In the car. Over text,
                  while you&apos;re at work and they&apos;re three time zones away. The moment you actually need help is
                  the moment no help is there.
                </p>
                <p>That&apos;s the gap SYR fills.</p>
                <p>It&apos;s not a course. It&apos;s not a quiz. It&apos;s not a &ldquo;daily question&rdquo; you&apos;ll forget about by Thursday.</p>
                <p>
                  It&apos;s a third voice in the room — quiet, neutral, never on either side — that catches the moment a
                  conversation starts to break, and helps both of you find your way back.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 4 — HOW IT WORKS — TracingBeam */}
          <section id="how" className="py-24 md:py-32 bg-[var(--rose-light)]/15">
            <div className="mx-auto max-w-4xl px-6">
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--rose-dark)] mb-6">How it works</p>
              <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight mb-16")}>
                Three things change. The rest stays the same.
              </h2>
              <TracingBeam className="px-4">
                <div className="space-y-16 max-w-2xl">
                  <div>
                    <h3 className={cx(fraunces.className, "text-2xl md:text-3xl font-medium mb-4")}>
                      You don&apos;t have to convince your partner first.
                    </h3>
                    <p className="text-lg leading-relaxed text-[var(--foreground)]/85">
                      Start alone. Use SYR&apos;s private space to untangle what you actually feel — and figure out what
                      to say — <em className={instrument.className}>before</em> you bring it to them. When you&apos;re
                      ready, invite them in. Most partners join after they see the difference in how you&apos;re showing up.
                    </p>
                  </div>
                  <div>
                    <h3 className={cx(fraunces.className, "text-2xl md:text-3xl font-medium mb-4")}>Your words stay your words.</h3>
                    <p className="text-lg leading-relaxed text-[var(--foreground)]/85">
                      SYR never edits or sends messages for you. Your message goes through exactly as you typed it. The
                      AI just adds a translation underneath — what the underlying feeling probably was. Your partner
                      reads both: what you said, and what you meant.
                    </p>
                  </div>
                  <div>
                    <h3 className={cx(fraunces.className, "text-2xl md:text-3xl font-medium mb-4")}>
                      When the conversation heats up, SYR slows it down.
                    </h3>
                    <p className="text-lg leading-relaxed text-[var(--foreground)]/85">
                      Rapid-fire messages. Short, sharp replies. The kind of pattern that ends in someone storming out
                      of the room. SYR sees it before either of you do — and gives both of you space to breathe before
                      the next message lands.
                    </p>
                  </div>
                </div>
              </TracingBeam>
              <div className="mt-16 flex flex-col items-start gap-3">
                <CtaButton>Try the private space — free</CtaButton>
                <p className={cx(instrument.className, "text-sm italic text-[var(--muted-foreground)]")}>
                  Five minutes alone with SYR before your next hard conversation. No partner needed. No card required.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 5 — WHAT SYR IS FOR — HoverEffect cards */}
          <section className="py-24 md:py-32">
            <div className="mx-auto max-w-6xl px-6">
              <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl mb-4")}>
                SYR is built for the conversation you&apos;ve been avoiding.
              </h2>
              <HoverEffect items={useCases} />
            </div>
          </section>

          {/* SECTION 6 — WHAT SYR IS NOT */}
          <section className="py-24 md:py-32 bg-[var(--rose-light)]/15">
            <div className="mx-auto max-w-3xl px-6">
              <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight mb-12")}>
                A short list of things SYR is not.
              </h2>
              <ul className="space-y-6">
                {notList.map((item) => {
                  const m = item.match(/^([^.]+\.) (.*)$/);
                  const head = m ? m[1] : item;
                  const rest = m ? m[2] : "";
                  return (
                    <li key={head} className="text-lg leading-relaxed text-[var(--foreground)]/85 border-l-2 border-[var(--rose-light)] pl-6">
                      <span className={cx(fraunces.className, "font-medium text-[var(--foreground)]")}>{head}</span>{" "}
                      {rest}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* SECTION 7 — PRIVACY */}
          <section className="py-24 md:py-32">
            <div className="mx-auto max-w-3xl px-6 text-center">
              <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight")}>
                What you say in private stays private. Full stop.
              </h2>
              <div className="mt-10 space-y-6 text-lg leading-relaxed text-[var(--foreground)]/85 text-left">
                <p>
                  SYR has a private space — just you and the AI. Your partner can never see it. Not in the app. Not by
                  accident. Not if they ask. Not if a feature changes. The architecture itself prevents it.
                </p>
                <p>
                  Your couple chat is encrypted in transit. We don&apos;t sell your data. We don&apos;t train models on
                  your conversations. You can delete everything, anytime, in one tap.
                </p>
              </div>
              <Link href="#" className="inline-block mt-8 text-sm text-[var(--rose)] underline-offset-4 hover:underline">
                Read the privacy notes →
              </Link>
            </div>
          </section>

          {/* SECTION 8 — SOCIAL PROOF */}
          <section className="py-24 md:py-32 bg-[var(--rose-light)]/20">
            <div className="mx-auto max-w-3xl px-6">
              <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight")}>
                We didn&apos;t make this up.
              </h2>
              <p className="mt-8 text-lg leading-relaxed text-[var(--foreground)]/85">
                Before we wrote a single line of code, we read 225+ real conversations between couples in pain. Reddit.
                Forums. Old TalkAboutMarriage threads from 2011 that still get replies today. Every feature in SYR
                exists because someone, somewhere, posted at 2am about exactly this moment.
              </p>
              <p className="mt-6 text-base text-[var(--muted-foreground)]">A few of the things we read:</p>
              <div className={cx(instrument.className, "mt-8 space-y-6 italic text-xl md:text-2xl text-[var(--foreground)]/80")}>
                {[
                  "I'm utterly alone in a house full of people.",
                  "I just can't keep my feelings bottled for very long, so every time it comes to the top we have this fight. The same fight. Every time.",
                  "I'd like to have a civil conversation with him about it, but I'm afraid it will turn into an argument and get pinned on me.",
                  "I can't afford therapy.",
                  "I just want it to end differently.",
                ].map((q) => (
                  <blockquote key={q} className="border-l-2 border-[var(--rose)] pl-6">
                    &ldquo;{q}&rdquo;
                  </blockquote>
                ))}
              </div>
              <p className="mt-10 text-lg leading-relaxed text-[var(--foreground)]/85">
                If any of these were yours, they could have been. SYR is for you.
              </p>
              <p className="mt-6 text-base text-[var(--muted-foreground)]">
                Built with input from licensed couples therapists. Reviewed for safety. Designed to know when to step
                back and refer you to a real human.
              </p>
            </div>
          </section>

          {/* SECTION 9 — PRICING (BackgroundGradient halo on the middle plan) */}
          <section className="py-24 md:py-32">
            <div className="mx-auto max-w-6xl px-6">
              <p className="text-xs uppercase tracking-[0.25em] text-[var(--rose-dark)] mb-6 text-center">Pricing</p>
              <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight text-center max-w-3xl mx-auto")}>
                Less than one therapy session a month. Available the other 167 hours of the week.
              </h2>
              <div className="mt-16 grid gap-8 md:grid-cols-3">
                <PriceCard
                  name="Free"
                  price="$0"
                  cadence="forever"
                  tag="For couples who just want to start talking again."
                  features={[
                    "Couple chat (real-time, both partners)",
                    "Private space — just you and the AI",
                    "Unlimited text messages, attachments",
                  ]}
                  cta="Start free →"
                />
                <BackgroundGradient containerClassName="rounded-3xl" className="rounded-3xl bg-[var(--background)] h-full">
                  <PriceCard
                    name="Relation Pro"
                    price="$9.99/month"
                    cadence="billed yearly · 7-day free trial"
                    tag="For couples who want the AI in the room."
                    featured
                    features={[
                      "Everything in Free",
                      "AI mediator inside the couple chat — translates messages so your partner reads what you meant",
                      "Emotion translation — softer rewordings, suggested before you hit send",
                      "Guided conflict-resolution sessions — six stages, ends with a real agreement",
                      "Private AI conversations — process before you speak",
                    ]}
                    cta="Start 7-day free trial →"
                    note="Cancel anytime. We don't dark-pattern."
                  />
                </BackgroundGradient>
                <PriceCard
                  name="Relation Max"
                  price="$20/month"
                  cadence="billed yearly · 7-day free trial"
                  tag="For couples doing the deeper work."
                  features={[
                    "Everything in Pro",
                    "Voice messaging — so tone comes back into the conversation",
                    "AI-mediated voice calls — turn-taking enforced, escalation caught live",
                    "Weekly appreciation sessions — the small habit that compound-interests into a relationship",
                  ]}
                  cta="Start 7-day free trial →"
                />
              </div>
              <p className="mt-12 text-center text-base text-[var(--muted-foreground)] max-w-2xl mx-auto">
                You can pause your subscription anytime. We don&apos;t bury the cancel button. If SYR isn&apos;t the
                thing that helps — we&apos;d rather you leave easily than stay angrily.
              </p>
            </div>
          </section>

          {/* SECTION 10 — FAQ */}
          <section className="py-24 md:py-32 bg-[var(--rose-light)]/15">
            <div className="mx-auto max-w-3xl px-6">
              <h2 className={cx(fraunces.className, "text-3xl md:text-5xl font-medium tracking-tight leading-tight mb-12 text-center")}>
                Questions, honestly answered.
              </h2>
              <div className="space-y-10">
                {faqs.map((f) => (
                  <div key={f.q}>
                    <h3 className={cx(fraunces.className, "text-xl md:text-2xl font-medium mb-3")}>{f.q}</h3>
                    <p className="text-base md:text-lg leading-relaxed text-[var(--foreground)]/85">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 11 — FINAL CTA */}
          <section className="py-32 md:py-40 relative overflow-hidden">
            <Spotlight className="-top-20 left-1/4 opacity-50" fill="var(--rose)" />
            <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
              <h2 className={cx(fraunces.className, "text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]")}>
                Us against the problem.
                <br />
                <span className="text-[var(--rose-dark)]">Not us against each other.</span>
              </h2>
              <p className="mt-10 text-lg text-[var(--foreground)]/85 leading-relaxed">
                Five minutes. No partner required. No card required.
              </p>
              <p className="mt-6 text-lg text-[var(--foreground)]/85 leading-relaxed">
                Open the private space. Type the thing you&apos;ve been holding in. See what comes back.
              </p>
              <p className="mt-6 text-lg text-[var(--foreground)]/85 leading-relaxed">
                If it&apos;s not the thing you needed, close the tab. We won&apos;t email you. We won&apos;t follow you
                around the internet. You&apos;ll have lost five minutes.
              </p>
              <p className="mt-6 text-lg text-[var(--foreground)]/85 leading-relaxed">If it is — you&apos;ll know.</p>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="mt-12"
              >
                <CtaButton>Start free →</CtaButton>
              </motion.div>
              <p className={cx(instrument.className, "mt-12 text-base italic text-[var(--muted-foreground)] max-w-2xl mx-auto")}>
                A small project, built carefully, for people who still believe their relationship is worth one more
                honest conversation.
              </p>
            </div>
          </section>
        </main>

        <footer className="border-t border-[var(--rose-light)]/40 py-10">
          <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-[var(--rose)] fill-[var(--rose)]" />
              <span className={cx(fraunces.className, "font-semibold")}>SYR</span>
            </div>
            <p className="text-sm text-[var(--muted-foreground)]">
              &copy; {new Date().getFullYear()} SYR. Save Your Relationship.
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

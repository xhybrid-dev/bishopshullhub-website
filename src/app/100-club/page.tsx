import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Mail, PoundSterling, Ticket, Trophy, UserCheck, Sprout, ArrowRight, Download } from 'lucide-react';

const CLUB_EMAIL = 'bhhub100club@gmail.com';
const joinHref = `mailto:${CLUB_EMAIL}?subject=${encodeURIComponent('Join the 100 Club')}`;

export const metadata: Metadata = {
  title: '100 Club | Bishops Hull Hub',
  description:
    'Join the Bishops Hull Hub 100 Club for just £2 a month. Every month three winners are drawn at random, and your support helps fund a Sensory Trail for the village.',
  alternates: { canonical: '/100-club' },
  openGraph: {
    title: 'Join the Bishops Hull Hub 100 Club',
    description:
      'Just £2 a month, three prize winners drawn at random every month, and every pound helps fund a Sensory Trail in Bishops Hull. Over 16s only.',
    url: 'https://bhhub.co.uk/100-club',
    siteName: 'Bishops Hull Hub',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/images/100-club-poster.webp', width: 1024, height: 1536, alt: 'Bishop’s Hull Hub 100 Club poster' }],
  },
};

const facts = [
  { icon: PoundSterling, big: '£2', small: 'a month' },
  { icon: Trophy, big: '3', small: 'winners every month' },
  { icon: Ticket, big: 'Random', small: 'draw of tickets' },
  { icon: UserCheck, big: '16+', small: 'over 16s only' },
];

const steps = [
  {
    title: 'Sign up',
    body: `Email ${CLUB_EMAIL} to join. It takes a minute, and we’ll reply with everything you need to get started.`,
  },
  {
    title: 'Pay £2 a month',
    body: 'Your £2 each month is your entry into that month’s draw. It’s a small amount from each member, but it adds up to a big difference for the village.',
  },
  {
    title: 'Monthly draw',
    body: 'Every month, tickets are drawn at random and three winners each win a prize. Every member’s ticket has the same chance.',
  },
  {
    title: 'The village wins too',
    body: 'The money raised goes towards a Sensory Trail for Bishops Hull, so you’re supporting the village whether or not your ticket comes up.',
  },
];

const faqs = [
  {
    q: 'How much does it cost?',
    a: 'Just £2 a month.',
  },
  {
    q: 'How are the winners chosen?',
    a: 'All tickets go into a random draw each month and three winners are picked. Nobody can influence the result.',
  },
  {
    q: 'Who can join?',
    a: 'Anyone over 16 can join, whether or not you live in the village. Friends and family are very welcome.',
  },
  {
    q: 'What is the money used for?',
    a: 'Your support helps raise funds for a Sensory Trail in our village, a fully accessible trail for all ages and abilities.',
  },
  {
    q: 'How do I find out more or join?',
    a: `Email ${CLUB_EMAIL} and one of the team will get back to you.`,
  },
];

export default function HundredClubPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16 space-y-16 md:space-y-24">
      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-accent/20 text-primary font-bold rounded-full text-xs md:text-sm uppercase tracking-wider">
            <Ticket className="h-4 w-4" /> Monthly prize draw
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
            The Bishop&apos;s Hull Hub <span className="whitespace-nowrap">100 Club</span>
          </h1>
          <p className="text-xl md:text-2xl font-semibold text-foreground">
            Support our village and help make a difference!
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            For just <strong className="text-primary">£2 a month</strong> you&apos;re entered into our monthly draw,
            with the chance to win great prizes. <strong className="text-primary">Three winners are drawn at random every month</strong>,
            and everything we raise helps fund a Sensory Trail in our village.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg" className="rounded-xl px-8 h-14 text-lg">
              <a href={joinHref}><Mail className="mr-2 h-5 w-5" /> Join today</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl px-8 h-14 text-lg">
              <a href="#how-it-works">How it works</a>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">Over 16s only.</p>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="relative aspect-[2/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white rotate-1">
            <Image
              src="/images/100-club-poster.webp"
              alt="Bishop’s Hull Hub 100 Club poster: £2 a month, monthly draw, supporting a Sensory Trail in our village. Email bhhub100club@gmail.com to join. Over 16s only."
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 28rem"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section aria-label="The 100 Club at a glance" className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {facts.map(({ icon: Icon, big, small }) => (
          <div key={small} className="bg-white rounded-[2rem] border border-border border-t-4 border-t-primary shadow-lg p-5 md:p-8 text-center space-y-2">
            <Icon className="h-7 w-7 md:h-8 md:w-8 text-primary mx-auto" aria-hidden="true" />
            <p className="text-3xl md:text-4xl font-headline font-bold text-primary">{big}</p>
            <p className="text-sm md:text-base text-muted-foreground">{small}</p>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24 space-y-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">How the 100 Club works</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            It&apos;s a simple, friendly monthly draw. Join, pay £2 a month, and you&apos;re in with a chance of winning, while helping the village.
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-5 p-6 md:p-8 rounded-[2rem] bg-primary/5 border border-primary/10">
              <span className="h-12 w-12 shrink-0 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-xl font-headline font-bold" aria-hidden="true">
                {i + 1}
              </span>
              <div className="space-y-1">
                <h3 className="text-xl font-headline font-bold text-primary">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Monthly prizes */}
      <section className="rounded-[2.5rem] md:rounded-[3rem] bg-primary text-primary-foreground p-8 md:p-14 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-center shadow-2xl">
        <div className="h-20 w-20 md:h-28 md:w-28 rounded-3xl bg-accent text-primary flex items-center justify-center shadow-lg">
          <Trophy className="h-10 w-10 md:h-14 md:w-14" aria-hidden="true" />
        </div>
        <div className="space-y-3">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Three winners, every single month</h2>
          <p className="text-lg md:text-xl opacity-90 leading-relaxed">
            Each month we draw tickets at random and three lucky members win a prize. Join today and your ticket could be next.
          </p>
        </div>
      </section>

      {/* Where the money goes */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <div className="h-14 w-14 bg-accent text-primary rounded-2xl flex items-center justify-center">
            <Sprout className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Helping to build a Sensory Trail</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Your support will help raise funds for a Sensory Trail in our village: a fully accessible loop designed for all ages
            and abilities to connect with nature through touch, sight, sound and smell.
          </p>
          <Link href="/community#sensory-trail" className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all">
            See the Sensory Trail plans <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
        <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white">
          <Image src="/Phase 1.jpg" alt="Plan for the Bishops Hull Sensory Trail" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl space-y-6">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Questions</h2>
        <div className="space-y-3">
          {faqs.map(f => (
            <details key={f.q} className="group rounded-2xl border border-border bg-white px-6 py-4 shadow-sm open:shadow-md">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-primary text-lg">
                {f.q}
                <span className="text-2xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="pt-3 text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center py-14 md:py-16 px-6 space-y-6 border-t border-muted bg-primary/5 rounded-[3rem]">
        <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Join today!</h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Just £2 a month. Three prizes every month. A better village for everyone. For further details, email{' '}
          <a href={joinHref} className="font-semibold text-primary underline underline-offset-4">{CLUB_EMAIL}</a>.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Button asChild size="lg" className="rounded-xl px-8 h-14 text-lg">
            <a href={joinHref}><Mail className="mr-2 h-5 w-5" /> Email to join</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-xl px-8 h-14 text-lg">
            <a href="/images/100-club-poster.webp" download="Bishops-Hull-Hub-100-Club-poster.webp">
              <Download className="mr-2 h-5 w-5" /> Download the poster
            </a>
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">Over 16s only.</p>
      </section>
    </div>
  );
}

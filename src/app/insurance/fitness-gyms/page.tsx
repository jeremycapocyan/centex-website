import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { Activity, ArrowDown, ArrowUp, Building2, ClipboardList, Clock, Dumbbell, Phone, ShieldCheck } from "lucide-react";
import { QuoteFlow } from "@/components/quote-flow";
import { agency } from "@/lib/content";
import { commercialQuotePath, fitnessCampaignStatus, fitnessGymPath } from "@/lib/fitness-campaign";
import { getMailConfig } from "@/lib/microsoft-mail";
import { createFormToken } from "@/lib/quote-security";
import { coverageStructuredData, pageMetadata, serializeJsonLd } from "@/lib/seo";
import "../../quote/quote-form.css";
import "./fitness-gyms.css";

const image = {
  src: "/images/texas-fitness-gym.webp",
  alt: "AI-generated illustration of a sunlit gym with a dumbbell rack and weight benches",
};

const service = {
  slug: "fitness-gyms",
  name: "Fitness gym insurance in Texas",
  description: "Request a commercial insurance quote for your Texas gym or fitness studio. Review member injury, coaching liability, equipment, and business interruption risks.",
};

export const metadata: Metadata = {
  ...pageMetadata({
    title: service.name,
    description: service.description,
    path: fitnessGymPath,
    image,
  }),
  robots: { index: false, follow: process.env.VERCEL_ENV !== "preview" },
};

const coverageQuestions = [
  {
    icon: ShieldCheck,
    coverage: "General liability",
    question: "What if a member gets hurt on the gym floor?",
    text: "A trip over equipment or a slip in the locker room can lead to a claim. Ask how the policy treats injuries to members, trial visitors, and guests, including injuries during workouts.",
  },
  {
    icon: Activity,
    coverage: "Professional liability",
    question: "What if a client says a trainer’s instructions caused an injury?",
    text: "A claim about a training session can raise different questions from a slip on the premises. Ask which classes and coaching services the policy addresses and whether it includes independent trainers.",
  },
  {
    icon: Dumbbell,
    coverage: "Commercial property",
    question: "What would it cost to replace damaged equipment?",
    text: "Add up the cost of replacing racks, machines, and other equipment. Review how the policy values what you own, any leased equipment, and the improvements you’ve made to the space.",
  },
  {
    icon: Clock,
    coverage: "Business interruption",
    question: "How would you pay ongoing expenses if a covered loss forced you to close?",
    text: "Rent and other expenses can continue while repairs are underway. Ask when business income coverage can start, what expenses it can include, and how long it can last after a covered loss.",
  },
];

export default async function FitnessGymPage() {
  await connection();
  const status = fitnessCampaignStatus();

  if (status === "ended") redirect(commercialQuotePath);

  if (status === "upcoming") {
    return <section className="fitness-hero">
      <div className="container">
        <div className="fitness-intro">
          <p className="eyebrow">Insurance for Texas gyms and studios</p>
          <h1>Gym insurance campaign opens January 1</h1>
          <p>The campaign runs January 1 through March 31, 2027. For help before January, request a business insurance quote or call our Round Rock team.</p>
          <div className="fitness-actions">
            <Link className="button button-primary" href={commercialQuotePath}>Request a business insurance quote</Link>
            <a className="fitness-phone" href={agency.telephone}><Phone size={17} aria-hidden="true" /> Call {agency.phone}</a>
          </div>
        </div>
      </div>
    </section>;
  }

  const mail = getMailConfig();
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(coverageStructuredData(service)) }} />
    <section className="fitness-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span>
          <Link href="/insurance/commercial/">Business insurance</Link><span>/</span>
          <span aria-current="page">Gyms and studios</span>
        </nav>
        <div className="fitness-hero-grid">
          <div className="fitness-intro">
            <p className="eyebrow">Insurance for Texas gyms and studios</p>
            <h1>Get your gym insurance ready for <em>the January rush.</em></h1>
            <p>New members, fuller classes, and longer hours can change what your gym needs from its insurance. Talk with a Centex agent about coverage for the way your facility operates.</p>
            <div className="fitness-actions">
              <a className="button button-primary" href="#gym-quote">Request a gym insurance quote <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="fitness-phone" href={agency.telephone}><Phone size={17} aria-hidden="true" /> Call {agency.phone}</a>
            </div>
          </div>
          <section className="fitness-quote" id="gym-quote" tabIndex={-1} aria-label="Gym insurance quote form">
            <Suspense fallback={<p role="status">Loading the quote form…</p>}>
              <QuoteFlow formToken={mail ? createFormToken(mail.clientSecret) : null} campaign="fitness-gym" />
            </Suspense>
          </section>
          <figure className="fitness-hero-photo">
            <div className="fitness-photo-frame">
              <Image src={image.src} alt={image.alt} fill preload sizes="(max-width: 820px) 100vw, 50vw" />
            </div>
            <figcaption>AI-generated illustrative scene</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section fitness-risks" aria-labelledby="fitness-coverage-title">
      <div className="container">
        <div className="fitness-section-heading">
          <h2 id="fitness-coverage-title">Four coverage questions for gym owners</h2>
          <p>The right policy depends on how members use your facility, who teaches there, and what it would take to reopen after damage.</p>
        </div>
        <div className="fitness-risk-grid">
          {coverageQuestions.map(({ icon: CoverageIcon, coverage, question, text }) => (
            <article className="fitness-risk-card" key={coverage}>
              <span className="coverage-icon"><CoverageIcon size={24} aria-hidden="true" /></span>
              <p className="fitness-coverage-name">{coverage}</p>
              <h3>{question}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="fitness-coverage-note">Coverage availability, limits, and exclusions depend on the policy and insurer. <a href="https://www.tdi.texas.gov/general/business-insurance.html">Texas Department of Insurance business coverage guidance</a></p>
        <div className="fitness-review">
          <div>
            <h2>Tell us how your facility runs</h2>
            <p>Start with your contact and facility details. During your follow-up, a Centex agent can review how changes to your operations or lease might affect the coverage you need.</p>
            <a className="button button-primary" href="#gym-quote">Request a gym insurance quote <ArrowUp size={17} aria-hidden="true" /></a>
          </div>
          <ul>
            <li><Activity size={20} aria-hidden="true" /> New classes or personal training</li>
            <li><ClipboardList size={20} aria-hidden="true" /> Independent trainers and instructors</li>
            <li><Clock size={20} aria-hidden="true" /> Unstaffed hours or 24-hour access</li>
            <li><Building2 size={20} aria-hidden="true" /> Lease requirements and equipment upgrades</li>
          </ul>
        </div>
      </div>
    </section>
  </>;
}

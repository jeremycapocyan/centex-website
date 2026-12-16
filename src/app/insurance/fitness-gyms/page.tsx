import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { Activity, ArrowDown, ArrowRight, Building2, ClipboardList, Clock, Dumbbell, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { QuoteFlow } from "@/components/quote-flow";
import { agency } from "@/lib/content";
import { commercialQuotePath, fitnessCampaignEnded, fitnessGymPath } from "@/lib/fitness-campaign";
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
  name: "Insurance options for Texas gyms and fitness studios",
  description: "Explore liability, equipment, and business income coverage options for Texas gyms, boutique fitness studios, and personal training facilities. Request a quote from a Round Rock agent.",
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

const coverageOptions = [
  {
    icon: ShieldCheck,
    coverage: "General liability",
    question: "What if a member gets hurt on the gym floor?",
    text: "A locker room slip or a trip over equipment can lead to a claim. Ask how a policy treats injuries to members and guests, including injuries during workouts.",
  },
  {
    icon: Activity,
    coverage: "Professional liability",
    question: "What if a client says a trainer’s instructions caused an injury?",
    text: "Ask which classes and coaching services the policy includes, and whether independent trainers are covered or need their own insurance.",
  },
  {
    icon: Dumbbell,
    coverage: "Commercial property",
    question: "What would it cost to replace your equipment?",
    text: "Check your policy limits and how it values your equipment. If you lease equipment or have made improvements to the space, review what you’d be responsible for replacing.",
  },
  {
    icon: Clock,
    coverage: "Business income",
    question: "What happens to revenue if you have to close for repairs?",
    text: "Membership revenue can fall while rent and other bills continue. Ask how business income coverage could help after a covered loss, when it would start, and how long it could last.",
  },
];

export default async function FitnessGymPage() {
  await connection();
  if (fitnessCampaignEnded()) redirect(commercialQuotePath);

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
            <p className="eyebrow">Texas business insurance</p>
            <h1>Insurance options for <em>gyms &amp; fitness studios.</em></h1>
            <p><strong>Could your gym absorb a member injury claim or a month without membership revenue after a fire?</strong> Centex Insurance Solutions helps Texas gyms and studios review options for liability, equipment damage, and lost income after a covered loss.</p>
            <ul className="fitness-facility-list" aria-label="Facilities we can help">
              <li>Independent gyms</li>
              <li>Boutique studios</li>
              <li>Personal training studios</li>
            </ul>
            <div className="fitness-actions">
              <a className="button button-primary" href="#gym-quote">Request a quote <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="fitness-link" href="#fitness-coverage">Explore coverage options <ArrowDown size={17} aria-hidden="true" /></a>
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
    <section className="section fitness-risks" id="fitness-coverage" tabIndex={-1} aria-labelledby="fitness-coverage-title">
      <div className="container">
        <div className="fitness-section-heading">
          <h2 id="fitness-coverage-title">Choose coverage for how your gym operates</h2>
          <p>Adding classes, bringing in independent trainers, or offering unstaffed access can change the risks you need to insure. Reviewing limits and exclusions now can help you understand which costs could fall to your business after a claim.</p>
        </div>
        <div className="fitness-risk-grid">
          {coverageOptions.map(({ icon: CoverageIcon, coverage, question, text }) => (
            <article className="fitness-risk-card" key={coverage}>
              <header>
                <span className="coverage-icon"><CoverageIcon size={24} aria-hidden="true" /></span>
                <h3>{coverage}</h3>
              </header>
              <p className="fitness-coverage-question">{question}</p>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="fitness-coverage-note">Coverage availability, limits, and exclusions depend on the policy and insurer. <a href="https://www.tdi.texas.gov/general/business-insurance.html">Texas Department of Insurance business coverage guidance</a></p>
        <div className="fitness-review">
          <div>
            <h2>Opening, renewing, or expanding?</h2>
            <p>Tell us what you offer, who leads your classes, and what your lease requires. A Centex Insurance Solutions agent can help you compare available options and identify the expenses you might have to cover yourself.</p>
            <a className="button button-primary" href="#gym-quote">Request a quote <ArrowRight size={17} aria-hidden="true" /></a>
            <div className="fitness-contact">
              <a className="fitness-link" href={agency.telephone}><Phone size={17} aria-hidden="true" /> Call {agency.phone}</a>
              <a className="fitness-link" href={agency.sms}><MessageSquare size={17} aria-hidden="true" /> Text us</a>
            </div>
          </div>
          <ul>
            <li><Activity size={20} aria-hidden="true" /> New classes or personal training for the January rush</li>
            <li><ClipboardList size={20} aria-hidden="true" /> Independent trainers and instructors</li>
            <li><Clock size={20} aria-hidden="true" /> Unstaffed hours or 24-hour access</li>
            <li><Building2 size={20} aria-hidden="true" /> Lease requirements and equipment upgrades</li>
          </ul>
        </div>
      </div>
    </section>
  </>;
}

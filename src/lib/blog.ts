export type BlogPost = {
  slug: string; title: string; description: string; category: string;
  published: string; updated: string; sourceDate: string; sourceTitle: string; sourceUrl: string;
  additionalSources?: { title: string; url: string }[];
  image: string; imageAlt: string;
  coverage: string; sections: { heading: string; text: string }[];
};

export const posts: BlogPost[] = [
  {
    "slug": "texas-insurance-consumer-rights-notices-2027",
    "title": "Texas insurance consumer rights notices change January 1",
    "description": "Texas is updating the rights notices for personal auto, homeowners, dwelling, and renters insurance. Learn when to look for the new notice and how to use it.",
    "category": "Consumer news",
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "sourceDate": "2026-10-02",
    "sourceTitle": "TDI adopted rule: Consumer Bills of Rights, Commissioner’s Order No. 2026-10132",
    "sourceUrl": "https://www.tdi.texas.gov/rules/2026/documents/202610132.pdf",
    "additionalSources": [
      {
        "title": "Texas Register: Rule text and effective date",
        "url": "https://www.sos.texas.gov/sites/default/files/register/issue-edd7a0be-2026-10-02/html/October22026/Adopted%20Rules/28.INSURANCE.html"
      },
      {
        "title": "Personal auto notice (English)",
        "url": "https://www.tdi.texas.gov/rules/2026/documents/59970bautoenglish.pdf"
      },
      {
        "title": "Aviso de seguro de automóvil personal (español)",
        "url": "https://www.tdi.texas.gov/rules/2026/documents/59970bautospanish.pdf"
      },
      {
        "title": "Homeowners, dwelling, and renters notice (English)",
        "url": "https://www.tdi.texas.gov/rules/2026/documents/59971bhomeenglish.pdf"
      },
      {
        "title": "Aviso de seguro de vivienda e inquilinos (español)",
        "url": "https://www.tdi.texas.gov/rules/2026/documents/59971bhomespanish.pdf"
      }
    ],
    "image": "/images/texas-consumer-rights-notices.webp",
    "imageAlt": "AI-generated illustration of house keys and a car key beside two sets of papers on a wooden table",
    "coverage": "home",
    "sections": [
      {
        "heading": "When the updated notices take effect",
        "text": "The Texas Register published the adopted rule on October 2, 2026. It takes effect January 1, 2027. The rule updates two Consumer Bills of Rights, one for personal auto and one for homeowners, dwelling, and renters insurance. The Texas Windstorm Insurance Association and Texas FAIR Plan Association are outside this residential-property notice rule."
      },
      {
        "heading": "Where to find your copy",
        "text": "Beginning January 1, insurers subject to the rule must include the updated notice with new policies and send it with renewal notices if they haven’t already given the policyholder the updated version. If you prefer Spanish, ask your insurer for that version. You can also request an electronic copy. The forms are labeled “2026 Version,” even though distribution of the updated notices becomes mandatory in 2027."
      },
      {
        "heading": "Which questions the notice can help you ask",
        "text": "The updated notices describe rights involving policy decisions, claim appraisal, and the use of credit information. If your insurer uses credit information to rate your policy and you want it to consider more recent information, ask how to request a review and when the result would apply. The notices also explain protections against a different rate based on the death of a spouse."
      },
      {
        "heading": "Keep the notice with your policy documents",
        "text": "When your next policy packet arrives in Round Rock, save the notice alongside the declarations page and policy forms. Use the notice to look up a right or find the right contact, the declarations page to check dates and limits, and the policy forms to read the coverage terms. The English and Spanish notices for both policy types are linked below."
      }
    ]
  },
  {
    "slug": "how-to-file-texas-insurance-complaint",
    "title": "How to get help with a Texas insurance complaint",
    "description": "After TDI’s fiscal 2026 report, here’s how Round Rock residents can document a home or auto insurance problem and decide when to ask the state for help.",
    "category": "Consumer news",
    "published": "2026-12-07",
    "updated": "2026-12-07",
    "sourceDate": "2026-11-30",
    "sourceTitle": "TDI: Fiscal 2026 insurance complaint and recovery results",
    "sourceUrl": "https://www.tdi.texas.gov/news/2026/tdi11302026.html",
    "additionalSources": [
      {
        "title": "TDI: How to get help with a homeowners or renters insurance complaint",
        "url": "https://www.tdi.texas.gov/consumer/homeowners-renters-insurance-complaint.html"
      },
      {
        "title": "TDI: How to get help with an auto insurance complaint",
        "url": "https://www.tdi.texas.gov/consumer/auto-insurance-complaint.html"
      }
    ],
    "image": "/images/texas-insurance-complaint-paperwork.webp",
    "imageAlt": "AI-generated illustration of a hand sorting paperwork into a navy file folder beside an envelope and notebook",
    "coverage": "home",
    "sections": [
      {
        "heading": "What Texas reported on November 30",
        "text": "The Texas Department of Insurance (TDI) reported that it resolved more than 25,000 complaints and helped Texans recover $123.4 million in fiscal year 2026. Questions about service, claim handling, and settlement offers were among the most common concerns. The report summarizes past results and announces no new rule or effective date. The outcome of any individual complaint depends on its facts and the policy."
      },
      {
        "heading": "Ask the insurer for a written explanation",
        "text": "If you’re in Round Rock and a claim stalls or a decision surprises you, start with the insurer or your agent. Have your policy and claim numbers handy. Ask whether the insurer needs anything from you and when to expect the next update. If it has denied a claim or offered less than you expected, ask which policy terms and estimate items informed the decision."
      },
      {
        "heading": "Put the important records in one place",
        "text": "Keep the policy that was in effect at the time of the loss, the insurer’s letters or emails, and a short timeline of who you spoke with and when. For a repair dispute, keep the insurer’s estimate alongside the contractor’s or body shop’s estimate. Mark the items you believe were missed or priced differently. When asking for a review, state what you want clarified and include the records that explain why."
      },
      {
        "heading": "Know when to contact the state",
        "text": "If the issue is still unresolved, use the TDI guide below for your type of insurance to reach its online complaint system. TDI can contact a regulated company for a response and review what it says. Its auto guide explains that the department cannot decide who caused a crash and generally cannot help with a complaint against another person’s insurer. For a question about where to start, call TDI at 800-252-3439, weekdays from 8 a.m. to 5 p.m. Central time."
      }
    ]
  },
  {
    "slug": "round-rock-frozen-pipes-home-insurance-checklist",
    "title": "Frozen pipes in Round Rock: a home insurance checklist",
    "description": "Before a Central Texas freeze, find your water shutoff, protect exposed pipes, and review what your homeowners or renters policy says about sudden water damage.",
    "category": "Evergreen guide",
    "published": "2026-11-30",
    "updated": "2026-11-30",
    "sourceDate": "2026-01-23",
    "sourceTitle": "TDI: Avoid frozen pipes and costly water damage by taking steps now",
    "sourceUrl": "https://www.tdi.texas.gov/blog/avoid-frozen-pipes-and-costly-water-damage.html",
    "additionalSources": [
      {
        "title": "City of Round Rock: Winter Ready Water System",
        "url": "https://www.roundrocktexas.gov/water-spot/2022/01/winter-ready-water-system/"
      },
      {
        "title": "TDI: Winter storms and insurance coverage questions",
        "url": "https://www.tdi.texas.gov/tips/winter-safety.html"
      },
      {
        "title": "TDI: How to document damage when filing a claim",
        "url": "https://www.tdi.texas.gov/tips/getting-your-insurance-claim-paid.html"
      }
    ],
    "image": "/images/round-rock-frozen-pipes.webp",
    "imageAlt": "AI-generated illustration of an insulated outdoor faucet cover on a limestone wall beside frosted grass",
    "coverage": "home",
    "sections": [
      {
        "heading": "Find your water shutoff before you need it",
        "text": "Walk through where you would turn off the water if a pipe cracked. In a house, locate the homeowner’s shutoff and show the people you live with where it is. If you rent, save your property manager’s emergency maintenance number and ask which valves you can operate yourself. Keep that number and your insurer’s contact details somewhere you can reach during a power outage."
      },
      {
        "heading": "Look for pipes exposed to cold",
        "text": "Start with the attic, unheated garage, and outdoor faucets. Disconnect garden hoses, cover outdoor faucets, and insulate exposed pipes. Check the City of Round Rock’s guidance for preparing sprinklers and for when to drip a faucet. When cold weather arrives, opening the cabinets under a sink can help warm air reach the pipes."
      },
      {
        "heading": "Check how your policy treats sudden water damage",
        "text": "Ask your agent how your policy treats damage from a burst pipe and which deductible or limits may apply. The Texas Department of Insurance advises checking for sudden and accidental water damage coverage and warns that a claim may be affected if you did not take steps to protect pipes, such as leaving the heat on. Renters should ask how their belongings are treated and whom to contact about repairs to the building."
      },
      {
        "heading": "If a pipe bursts, stop the water and document the damage",
        "text": "If you can safely reach the shutoff, turn off the water. Contact your insurer promptly and notify your landlord or property manager if you rent. When it’s safe, take photos or video, take reasonable steps to prevent further damage, and save receipts for temporary repairs. Ask your insurer what it needs before you arrange permanent repairs."
      }
    ]
  },
  {
    "slug": "texas-home-auto-insurance-appraisal-rules-2026",
    "title": "Texas adopts new home and auto insurance appraisal rules",
    "description": "Texas published new appraisal rules on November 20. Learn which policies are affected starting March 1, 2027, and what to ask when repair estimates differ.",
    "category": "Consumer news",
    "published": "2026-11-24",
    "updated": "2026-11-24",
    "sourceDate": "2026-11-20",
    "sourceTitle": "TDI adopted appraisal requirements, Commissioner’s Order No. 2026-10210",
    "sourceUrl": "https://www.tdi.texas.gov/rules/2026/documents/202610210.pdf",
    "additionalSources": [
      {
        "title": "TDI rule calendar: publication and effective dates",
        "url": "https://www.tdi.texas.gov/rules/2026/index.html"
      }
    ],
    "image": "/images/texas-claim-appraisal-estimates.webp",
    "imageAlt": "AI-generated illustration of home and auto repair estimates beside a tape measure and car key",
    "coverage": "home",
    "sections": [
      {
        "heading": "Three dates to keep straight",
        "text": "Texas published the adopted appraisal rules on November 20, 2026. The rules take effect November 24, 2026, and the new process applies to eligible Texas personal auto and residential property policies that are delivered, issued for delivery, or renewed on or after March 1, 2027. Check when your policy was issued or renewed if you are dealing with a claim near that date."
      },
      {
        "heading": "What appraisal can resolve",
        "text": "If your insurer and repair shop give you different estimates after a collision, or a contractor and insurer put different amounts on home repairs, ask what accounts for the difference. Appraisal addresses a dispute about the amount of the loss. It does not decide whether the policy covers the damage or change the policy’s terms. Commercial policies and Texas Windstorm Insurance Association policies are outside these rules."
      },
      {
        "heading": "What to look for in your claim notice",
        "text": "For policies subject to the rules, the insurer must explain the appraisal process when it sends its notice accepting or rejecting the claim. Look for where to find the provision in your policy, how to request appraisal, which deadlines apply, and what expenses you may be responsible for. If you are relying on an earlier policy, ask which appraisal terms apply to that claim."
      },
      {
        "heading": "What to bring to the conversation",
        "text": "Keep the policy in force when the damage occurred, the insurer’s written decision and itemized estimate, and any contractor or repair shop estimate. Compare the documents line by line and flag differences such as labor rates or repair scope. If you have questions about where to find the appraisal provision or who to contact at your insurer, Centex Insurance Solutions can help you find the right starting point."
      }
    ]
  },
  {
    "slug": "texas-insurance-fraud-task-force-consumer-update-2026",
    "title": "Texas launches an insurance fraud task force: what to know in Round Rock",
    "description": "TDI announced a new fraud task force on October 21. Learn what it will do, what the announcement does not change, and where Texans can report concerns.",
    "category": "Consumer news",
    "published": "2026-10-27",
    "updated": "2026-10-27",
    "sourceDate": "2026-10-21",
    "sourceTitle": "TDI launches Insurance Fraud Task Force to clamp down on fraud and protect Texas consumers",
    "sourceUrl": "https://www.tdi.texas.gov/news/2026/tdi10212026.html",
    "image": "/images/insurance-fraud-awareness.webp",
    "imageAlt": "AI-generated illustrative still life of a magnifying glass on paperwork beside a miniature house and blue car",
    "coverage": "home",
    "sections": [
      {
        "heading": "A new statewide effort",
        "text": "On October 21, 2026, the Texas Department of Insurance announced a new insurance fraud task force. Its planned work includes coordinating investigations, exchanging fraud intelligence, preparing consumer guidance after disasters, and expanding public education."
      },
      {
        "heading": "What the announcement means for your policy",
        "text": "October 21 is the announcement date, not a new policy effective date. The release describes an effort to address fraud and its costs; it does not promise a premium reduction, approve an individual claim, or change your coverage. Round Rock customers should continue reviewing their own policy documents and notices."
      },
      {
        "heading": "A practical step for Round Rock households",
        "text": "Keep your policy, payment records, and correspondence organized so you can describe a concern clearly. For questions about a home insurance document or a message you received, contact your insurer or Centex Insurance Solutions through a contact method you already trust. A question or billing discrepancy alone does not establish fraud."
      },
      {
        "heading": "Where to report suspected fraud",
        "text": "TDI directs Texans to its online reporting service, linked from the official announcement below, or its Help Line at 800-252-3439. The release describes statewide work, not a specific Round Rock incident."
      }
    ]
  },
  {
    slug: "texas-auto-insurance-transparency-tool-october-2026",
    title: "New Texas auto insurance data: a starting point after a policy notice",
    description: "TDI expanded its transparency tool on October 15. Learn how Round Rock drivers can use the update to prepare questions after an insurance notice.",
    category: "Consumer news", published: "2026-10-19", updated: "2026-10-19", sourceDate: "2026-10-15",
    sourceTitle: "TDI adds auto data to transparency tool showing why policies are declined, canceled, or not renewed",
    sourceUrl: "https://tdi.texas.gov/news/2026/tdi10152026.html",
    image: "/images/coverage-auto.webp",
    imageAlt: "AI-generated illustration of a navy sedan parked at a Texas Hill Country overlook",
    coverage: "auto",
    sections: [
      { heading: "What changed on October 15", text: "The Texas Department of Insurance announced that its transparency webpage now includes personal auto insurance. Texans can explore reported reasons for declined applications, cancellations, and nonrenewals in their area, alongside counts of those actions and insured vehicles. October 15 is the announcement date for this data expansion, not a new coverage effective date." },
      { heading: "Use the update as context", text: "Area-wide reporting can help frame questions, but it does not explain every individual decision. Keep your own insurer's written notice: that is the document to discuss when asking why your application or policy was affected. The tool does not promise acceptance, a lower premium, or reinstatement." },
      { heading: "Prepare for a Round Rock coverage conversation", text: "Gather the notice, your current declarations page, and your vehicle and driver details. Note any dates in the notice. Ask what the stated reason means for your situation and what options may be available. Centex Insurance Solutions can help you organize a conversation about auto coverage; eligibility and terms depend on the insurer." },
      { heading: "Read the official announcement", text: "The TDI source linked below explains the expansion and links to the reporting tool. For insurance questions, TDI lists its Help Line at 800-252-3439. Treat the dashboard as background information alongside your own policy documents." },
    ],
  },
  {
    "slug": "life-insurance-planning-round-rock-families",
    "title": "Life insurance planning: a starting point for Round Rock families",
    "description": "An evergreen guide to term and permanent life insurance, family priorities, and questions to bring to a Centex Insurance Solutions coverage conversation.",
    "category": "Evergreen guide",
    "published": "2026-10-13",
    "updated": "2026-10-13",
    "sourceDate": "2026-09",
    "sourceTitle": "Consider life insurance to protect your loved ones",
    "sourceUrl": "https://www.tdi.texas.gov/column/consider-life-insurance-to-protect-your-loved-ones.html",
    "image": "/images/family-life-planning.webp",
    "imageAlt": "AI-generated illustration of two parents and their child sitting together on a limestone porch",
    "coverage": "life",
    "sections": [
      {
        "heading": "Start with the people who depend on you",
        "text": "This evergreen guide draws on the Texas Department of Insurance's September 2026 consumer column. Life insurance can help support the people you name as beneficiaries after your death. TDI highlights needs such as housing, child care, education, debts, and everyday expenses."
      },
      {
        "heading": "Match the policy conversation to your timeline",
        "text": "Term life insurance covers a set period and is generally the simpler, less expensive option. Permanent coverage is designed to last throughout your life when its requirements are met, usually costs more, and can be more complex. TDI recommends discussing permanent coverage with a financial planner to assess its fit."
      },
      {
        "heading": "Bring a short family checklist",
        "text": "Before a Round Rock coverage conversation, write down who relies on your income or care, the expenses you want help addressing, and how long those responsibilities may last. Bring details of any existing life coverage and a budget you can sustain. Ask the agent to explain premium requirements, policy limits, and what happens when a term ends."
      },
      {
        "heading": "Make the next step personal",
        "text": "A growing family, a home purchase, or support for an aging parent can prompt a fresh conversation. Centex Insurance Solutions can help you explore life insurance options and the questions that matter to your household. The appropriate amount and type of coverage depend on your circumstances; this guide does not establish eligibility or guarantee a benefit."
      }
    ]
  },
  {
    slug: "texas-home-auto-insurance-rate-update-october-2026",
    image: "/images/texas-home-auto.webp", imageAlt: "Illustration of a limestone Texas home with a blue crossover in the driveway",
    title: "Texas home and auto rate filings show signs of relief",
    description: "An October 2026 Texas insurance update: what lower rate filings mean, and what to compare before your next home or auto renewal.",
    category: "Market update", published: "2026-10-09", updated: "2026-10-09", sourceDate: "2026-10-08",
    sourceTitle: "Home and auto insurance rates trending down for many Texans",
    sourceUrl: "https://agate.tdi.texas.gov/news/2026/tdi10082026.html", coverage: "auto",
    sections: [
      { heading: "What the latest report says", text: "On October 8, the Texas Department of Insurance reported that homeowners rate changes filed over the previous 90 days averaged a 4.3% decrease. Most homeowners insurers filing changes since July 1 proposed reductions, affecting about 700,000 policyholders. Auto rate decreases filed since July 1 affected 4.4 million policyholders." },
      { heading: "A market trend is not your renewal price", text: "These figures describe rate filings, not a guaranteed discount on every policy. Your renewal still deserves an individual review. A lower premium is most useful when the coverage continues to fit your home, vehicles, and budget." },
      { heading: "A practical next step for Central Texas households", text: "Before comparing quotes, put your current declarations page and renewal offer side by side. Ask an agent to explain differences in limits, deductibles, and coverage. Centex Insurance Solutions can help Round Rock and Texas customers organize that conversation without assuming the lowest price is the best fit." },
    ],
  },
  {
    slug: "texas-roof-age-home-insurance-guidance-2026",
    image: "/images/texas-roof.webp", imageAlt: "Illustration of charcoal roof shingles on a limestone home in the Texas Hill Country",
    title: "An older roof does not tell the whole insurance story",
    description: "TDI clarifies the distinction between roof age and physical condition in Texas home insurance decisions. Here is what homeowners should know.",
    category: "Home insurance", published: "2026-10-09", updated: "2026-10-09", sourceDate: "2026-09-29",
    sourceTitle: "Texas homeowners protected from being denied insurance based on roof age",
    sourceUrl: "https://www.tdi.texas.gov/news/2026/tdi09292026.html", coverage: "home",
    sections: [
      { heading: "Age and condition are different", text: "In its September 29 update, the Texas Department of Insurance clarified that insurers cannot decline or nonrenew a home policy solely because the house or roof is older. Physical condition can still factor into underwriting decisions, including the condition of roofing, wiring, plumbing, and other components." },
      { heading: "What this does—and does not—mean", text: "The distinction matters for homeowners with older properties. It does not mean every home must qualify for every policy, or that roof damage is automatically covered. Read the insurer’s explanation and ask how the property’s condition affected the decision." },
      { heading: "Prepare for your next conversation", text: "Gather any inspection reports, repair receipts, and correspondence from your insurer. Ask which specific concerns need attention and how to document completed repairs. A Centex Insurance Solutions agent can help you discuss available home insurance options. For questions about the state’s guidance, contact TDI at 800-252-3439." },
    ],
  },
  {
    slug: "texas-insurance-pricing-customer-loyalty-guidance",
    image: "/images/coverage-conversation.webp", imageAlt: "Illustration of customers discussing coverage with an adviser in a bright office",
    title: "Texas reminds insurers: price risk, not customer loyalty",
    description: "A September TDI bulletin addresses pricing unrelated to insurance risk. Learn what to ask when reviewing your Texas home or auto renewal.",
    category: "Consumer news", published: "2026-10-09", updated: "2026-10-09", sourceDate: "2026-09-02",
    sourceTitle: "TDI issues guidance to safeguard consumers from discriminatory pricing",
    sourceUrl: "https://tdi.texas.gov/news/2026/tdi09022026.html", coverage: "home",
    sections: [
      { heading: "What TDI announced", text: "On September 2, the Texas Department of Insurance reminded insurers that home and auto rates must be based on insurance risk. The agency identified charging loyal customers more because they are less likely to shop around as an example of prohibited price optimization." },
      { heading: "A higher renewal needs context", text: "The guidance does not establish that every premium increase is improper. TDI explains that insurers use multiple risk factors, such as location and claims history. Ask your insurer or agent to explain the changes affecting your renewal before drawing conclusions." },
      { heading: "Make your comparison useful", text: "Keep a record of your current premium, renewal price, coverage limits, and deductibles. Request comparable options and ask about any differences before switching. Centex Insurance Solutions can help you review your choices. If you have a concern about an insurer’s pricing practices, TDI’s consumer help line is 800-252-3439." },
    ],
  },
];

export const getPosts = () => [...posts].sort((a, b) => b.published.localeCompare(a.published));
export const getPost = (slug: string) => posts.find(post => post.slug === slug);
export const readingMinutes = (post: BlogPost) => Math.max(1, Math.ceil(post.sections.reduce((n, section) => n + section.text.split(/\s+/).length, 0) / 200));
// Preserve month-only source dates instead of inventing a publication day.
export const formatDate = (date: string) => {
  const monthOnly = /^\d{4}-\d{2}$/.test(date);
  return new Intl.DateTimeFormat("en-US", { month: "long", ...(monthOnly ? {} : { day: "numeric" as const }), year: "numeric", timeZone: "UTC" }).format(new Date(`${date}${monthOnly ? "-01" : ""}T12:00:00Z`));
};

/**
 * DEFAULT CONTENT
 *
 * Every piece of text on the site lives in this one object. The admin panel at
 * /admin edits a copy of it; saved edits are merged on top of these defaults.
 * Editing this file changes the fallback content; editing in /admin overrides it.
 *
 * In text fields, {count} is replaced with the number of items in the related list.
 */
import { site, footerNav } from '../data/site';
import { industries } from '../data/industries';
import { insightCategories, articles } from '../data/insights';
import { stages, products } from '../data/journey';
import { marketingPillars, manufacturingServices } from '../data/marketing';
import { launchPackage } from '../data/package';
import { disciplines } from '../data/proof';
import { stageMeta, categories, featureServices } from '../data/services';

export const defaults = {
  site: {
    name: site.name,
    legalName: site.legalName,
    tagline: site.tagline,
    description: site.description,
    metaTitle: 'The Umami Labs — Food Product Development, Compliance & Manufacturing Consultancy',
    logoUrl: '',
    email: site.email,
    phone: site.phone,
    address: site.address,
    navCtaLabel: 'Start a Project',
    mobileCtaLabel: 'Start a Project →',
    nav: [
      { label: 'Services', to: '/services' },
      { label: 'Our Approach', to: '/approach' },
      { label: 'Journey', to: '/journey' },
      { label: 'Industries', to: '/industries' },
      { label: 'Manufacturing', to: '/manufacturing' },
      { label: 'Marketing', to: '/marketing' },
      { label: 'Insights', to: '/insights' },
      { label: 'About', to: '/about' },
    ],
    mobileExtraNav: [{ label: 'Navigator', to: '/navigator' }],
    footerHeadingExplore: 'Explore',
    footerHeadingCompany: 'Company & Tools',
    footerExplore: footerNav.slice(0, 5).map(({ label, href }) => ({ label, to: href })),
    footerCompany: [
      ...footerNav.slice(5).map(({ label, href }) => ({ label, to: href })),
      { label: 'Food Venture Navigator', to: '/navigator' },
    ],
    footerLegal: [
      { label: 'Privacy Notice', to: '/privacy' },
      { label: 'Terms of Use', to: '/terms' },
    ],
  },

  home: {
    hero: {
      eyebrow: 'Food Product Consultancy',
      titleBefore: 'From First Formulation to',
      titleAccent: 'Full-Scale',
      titleAfter: 'Production.',
      lead: 'We help food brands turn ideas into shelf-ready products through formulation, compliance, manufacturing and launch support.',
      primaryCta: { label: 'Start a Project →', to: '/contact' },
      secondaryCta: { label: 'See How a Product Is Made', to: '/journey' },
      chips: [
        { label: 'Product Formulation', to: '/services/product-development' },
        { label: 'FSSAI & Compliance', to: '/services/regulatory-compliance' },
        { label: 'Plant Setup', to: '/services/plant-setup' },
        { label: 'Manufacturing Partners', to: '/manufacturing' },
        { label: 'Branding & Marketing', to: '/marketing' },
      ],
      jarSteps: ['Your idea', 'A recipe that works', 'Label checked FSSAI ✓', 'Ready for the factory'],
      jarHint: 'Scroll to open the jar ↓',
    },
    stats: {
      show: true,
      services: 'Service disciplines',
      pillars: 'Pillars, one team',
      industries: 'Industry categories',
      articles: 'Practical insights',
    },
    pillarsSection: {
      eyebrow: 'How It Works',
      title: 'One Team. The Entire Journey.',
      intro: 'Most founders hire separate consultants for recipe, compliance, factory and branding — and lose time in every handoff. We plan all of it together from day one, so nothing has to be redone later.',
      note: '',
      linkLabel: 'Read Our Approach →',
      linkTo: '/approach',
    },
    pillars: [
      { n: '01', icon: 'flask', title: 'Develop', description: 'We turn your idea into a recipe that tastes right, costs right and runs on a real line.', items: ['Formulation & R&D', 'Prototypes & pilot batches', 'Shelf-life & testing'], to: '/services/product-development' },
      { n: '02', icon: 'shield', title: 'Comply', description: 'Category, labels and claims are checked before trials — not discovered at the end.', items: ['FSSAI licensing', 'Label & claims review', 'Food safety systems'], to: '/services/regulatory-compliance' },
      { n: '03', icon: 'factory', title: 'Produce', description: 'Your own plant or the right contract manufacturer — planned, costed and commissioned.', items: ['Plant setup & DPR', 'Co-packers & partners', 'Cost optimisation'], to: '/services/plant-setup' },
      { n: '04', icon: 'megaphone', title: 'Launch', description: 'Packaging, positioning and channels that fit what the product actually is.', items: ['Packaging & labelling', 'Brand & go-to-market', 'E-commerce & D2C'], to: '/marketing' },
    ],
    roadmapSection: {
      eyebrow: 'Explore Your Next Step',
      title: 'One Clear Path, From Idea to Shelf.',
      intro: 'Select a stage to see how our teams connect development, regulation and production.',
      stages: [
        { title: 'Discover', detail: 'Define the product, target customer, requirements and feasibility.', to: '/approach' },
        { title: 'Develop', detail: 'Formulate, prototype and validate the product for its intended market.', to: '/services' },
        { title: 'Comply', detail: 'Review the category, safety, label and regulatory requirements.', to: '/services/regulatory-compliance' },
        { title: 'Produce', detail: 'Plan scale-up, production partners, quality and cost.', to: '/manufacturing' },
        { title: 'Launch', detail: 'Prepare packaging, positioning and go-to-market execution.', to: '/marketing' },
      ],
      ctaLabel: 'Explore the full interactive journey',
      ctaTo: '/journey',
    },
    clientsSection: {
      eyebrow: 'Our Work',
      title: 'The People and Brands We Work With.',
      intro: 'We believe good work speaks for itself. Explore verified collaborations and feedback as they are added.',
      empty: 'Client names and approved feedback will appear here.',
      ctaLabel: 'Discuss Your Project',
      ctaTo: '/contact',
    },
    clients: [],
    teamSection: {
      show: false,
      eyebrow: 'Meet the Team',
      title: 'Expertise Behind Every Product.',
      intro: 'The people coordinating product development, compliance, manufacturing and launch.',
    },
    team: [],
    servicesSection: {
      eyebrow: 'Services / {count} Disciplines',
      title: 'Seventeen Ways In. One Way Through.',
      intro: 'Most food projects need several of these at once. We organise them as one team, so formulation, compliance, manufacturing and market decisions are made together.',
      featuredCount: 3,
      cardLinkLabel: 'Explore Discipline',
      buttonLabel: 'View All {count} Services →',
    },
    tools: [
      { badge: 'Interactive Walkthrough', icon: 'flask', title: 'From Formulation to Shelf', description: 'Follow a millet protein bar, an electrolyte drink mix, or an umami chilli sauce through all eight stages: idea, formulation, pilot batch, testing, compliance, packaging, manufacturing, and shelf.', to: '/journey', linkLabel: 'View More' },
      { badge: 'Interactive Roadmap', icon: 'star', title: 'Food Venture Navigator', description: 'Answer a few quick questions about what you are building, your current stage, and your priorities to generate a clear sequence of next steps.', to: '/navigator', linkLabel: 'View More' },
    ],
    industriesSection: {
      eyebrow: 'Industries / {count} Categories',
      title: 'Every Category Has Its Own Rules.',
      intro: 'A millet snack, a probiotic beverage and a pet food share almost nothing — not the process, not the regulation, not the consumer.',
      featuredCount: 4,
      cardLinkLabel: 'View More',
      buttonLabel: 'View All {count} Industries →',
    },
    beyondSection: {
      eyebrow: 'Beyond the Lab',
      title: 'From Product to Market.',
      intro: 'Structured engagements and commercial partnerships designed to take validated recipes into production and retail.',
    },
    beyondCards: [
      { badge: 'Manufacturing', icon: 'factory', title: 'Don’t Want to Build a Factory Yet?', description: 'We find and evaluate contract manufacturers and co-packers that fit your process, volumes and quality needs — and manage the technical transfer.', to: '/manufacturing', linkLabel: 'View More' },
      { badge: 'Brand & Digital', icon: 'megaphone', title: 'Built in the Lab. Built for the Market.', description: 'Positioning, packaging direction, launch strategy, e-commerce and digital marketing — grounded in what the product really is.', to: '/marketing', linkLabel: 'View More' },
      { badge: 'Proposed Structure', icon: 'shield', title: 'The Launch-Ready Package', description: launchPackage.summary, to: '/approach', linkLabel: 'View More' },
    ],
    insightsSection: {
      eyebrow: 'Insights / Knowledge Hub',
      title: 'Notes From the Lab Floor.',
      intro: 'Practical thinking on developing, registering, making and selling food products.',
      featuredCount: 3,
      cardLinkLabel: 'Read Article',
    },
    bottomButtons: [
      { label: 'View All Insights →', to: '/insights', style: 'outline' },
      { label: 'About The Umami Labs →', to: '/about', style: 'outline' },
      { label: 'Start a Project →', to: '/contact', style: 'primary' },
    ],
  },

  services: {
    page: {
      label: 'Services / {count} Disciplines',
      title: 'Seventeen Ways In. One Way Through.',
      intro: 'Most food projects need several of these at once. We organise them as one team, so formulation, compliance, manufacturing and market decisions are made together — and nothing is lost between handoffs.',
      searchPlaceholder: 'Search capabilities (e.g. shelf life, HACCP, millets, DPR)...',
      allLabel: 'All',
      cardLinkLabel: 'View Full Scope',
      emptyText: 'No matching capabilities found. Try a broader search term or reset the filter.',
      ctaTitle: 'Not Sure Where to Start? That’s Normal.',
      ctaPrimary: { label: 'Use the Navigator →', to: '/navigator' },
      ctaSecondary: { label: 'Start a Project', to: '/contact' },
    },
    detail: {
      coverTitle: 'What We Cover',
      questionsTitle: 'Common Questions We Help Answer',
      questionLabel: 'Question',
      relatedTitle: 'Related Disciplines',
      relatedLinkLabel: 'View Discipline',
      defaultCtaLabel: 'Discuss This Service',
      notFoundTitle: 'Service Not Found',
      notFoundText: 'We could not find that discipline.',
      backLabel: 'Back to All Services',
    },
    stages: stageMeta,
    categories,
    featureServices,
  },

  approach: {
    page: {
      label: 'Our Approach',
      title: 'Designed in the Lab. Built for Production.',
      intro: 'A food product has to work for taste, safety, cost and scale at the same time. Our approach is simple: consider all of them together, from the beginning.',
    },
    principlesTitle: { eyebrow: 'Four Working Principles', title: 'How Every Project Starts' },
    principles: [
      { title: 'Plan Together', description: 'Formulation, compliance, cost and production feasibility are considered at the same table, from the first workshop.' },
      { title: 'Compliance First', description: 'Regulatory direction is set before trials, so development effort goes into products that can be registered and sold.' },
      { title: 'Design for the Line', description: 'Every recipe is developed with the equipment, yields and hygiene of real production in mind.' },
      { title: 'Honest Feasibility', description: 'If an idea doesn’t work commercially, we say so early — and look for the version that does.' },
    ],
    problem: {
      eyebrow: 'The Fragmented Problem',
      title: 'Food Innovation Is a Connected Process. So Why Is It Usually Fragmented?',
      paragraph1: 'A founder may need separate consultants for formulation, compliance, plant design, machinery, costing, manufacturing and branding. Each handoff adds delay, repeated work and unclear responsibility — and a recipe that works in the lab can quietly conflict with the label or the line.',
      paragraph2: 'We bring formulation, compliance, manufacturing feasibility, and commercial planning together from the beginning — so your product is designed to work beyond the lab.',
      pathwayLabel: 'One Coordinated Pathway',
      pathwaySteps: ['Idea', 'Formula', 'Compliance', 'Costing', 'Factory', 'Market'],
      pathwayNote: 'No broken handoffs between lab, label, and factory line.',
    },
    complianceTitle: {
      eyebrow: 'Compliance-First Sequence',
      title: 'Compliance Isn’t the Final Step. It’s the First.',
      intro: 'Every formulation should be checked against applicable regulatory requirements before trials and scale-up — so requirements are considered early rather than discovered at the end.',
    },
    complianceSteps: [
      { title: 'Formulation', description: 'Ingredients, levels and processing are proposed.' },
      { title: 'Regulatory Review — Checkpoint', description: 'Category, ingredient conditions, labelling and claims direction are checked.' },
      { title: 'Trials', description: 'Prototypes are made against a formulation that can be registered.' },
      { title: 'Validation', description: 'Testing, sensory and shelf-life work confirm performance.' },
      { title: 'Scale-Up', description: 'Pilot and production plans build on decisions already reviewed.' },
    ],
  },

  launchPackage: {
    ...launchPackage,
    eyebrow: 'Proposed Structure · Confirmed During Discovery',
    deliverablesTitle: 'Proposed Deliverables ({count} Items)',
    confirmedLabel: 'Confirmed',
    proposedLabel: 'Proposed',
    addOnsTitle: 'Optional Add-Ons',
    ctaLabel: 'Discuss the Launch-Ready Package →',
    ctaTo: '/contact?type=launch-ready-package',
    faqTitle: 'Frequently Asked Questions',
  },

  journey: {
    page: {
      label: 'Formulation to Shelf',
      title: 'How a Food Product Is Made.',
      intro: 'Follow one product through every stage — from initial concept and formulation to testing, compliance, packaging, manufacturing and launch. Examples below are illustrative.',
      productLabel: 'Illustrative Product',
      recipeLabel: 'Illustrative Formulation Split',
      decisionsLabel: 'Key Decisions',
      deliverablesLabel: 'Deliverables',
      relatedLabel: 'Related Discipline:',
      prevLabel: '← Prev',
      nextLabel: 'Next →',
      ctaTitle: 'Have a Product in Mind? Let’s Map Its Journey.',
      ctaPrimary: { label: 'Start a Project →', to: '/contact' },
      ctaSecondary: { label: 'Find Your Next Step', to: '/navigator' },
    },
    stages,
    products,
  },

  industries: {
    page: {
      label: 'Industries / {count} Categories',
      title: 'Every Category Has Its Own Rules.',
      intro: 'A millet snack, a probiotic beverage and a pet food share almost nothing — not the process, not the regulation, not the consumer. We bring category-specific technical thinking to each.',
      cardLinkLabel: 'Enquire About Category',
      specialisedEyebrow: 'Full Index',
      specialisedTitle: 'Specialised Product Categories',
      specialisedSlug: 'specialized-categories',
      specialisedCta: 'Discuss Your Category →',
    },
    list: industries,
  },

  manufacturing: {
    page: {
      label: 'Manufacturing Partnerships',
      title: 'Your Product. The Right Production Partner.',
      intro: 'Building a factory isn’t always the right first move. We help you find and evaluate contract manufacturers and co-packers, and manage the technical transfer so the product made at scale matches the one you developed.',
    },
    scopeTitle: { eyebrow: 'Scope of Support', title: 'Ten Ways We Support Co-Packing & Transfer' },
    services: manufacturingServices,
    stepsTitle: { eyebrow: 'Six-Step Process', title: 'From Formulation to Someone Else’s Line.' },
    steps: [
      { title: 'Define the Requirement', description: 'Your formulation, process steps, volumes, packaging and quality expectations — written down clearly.' },
      { title: 'Identify Candidates', description: 'Manufacturers and co-packers whose equipment and categories plausibly fit your product.' },
      { title: 'Evaluate Fit', description: 'Process compatibility, capacity, MOQs, hygiene standards, licences and documentation.' },
      { title: 'Trial', description: 'Coordinated trials to confirm the product can be made to specification on their line.' },
      { title: 'Transfer & Agree', description: 'Technical transfer documentation and guidance on the points your agreement should cover.' },
      { title: 'Scale', description: 'Production ramp-up, quality checks and a plan for what changes as volumes grow.' },
    ],
    note: 'Start where you can learn fastest — then build when volume makes the case.',
    caption: 'We do not publish a partner directory. Candidate manufacturers are identified and evaluated for each project.',
    ctaPrimary: { label: 'Find Your Manufacturing Path →', to: '/contact?service=manufacturing' },
    ctaSecondary: { label: 'Or Plan Your Own Factory', to: '/services/plant-setup' },
  },

  marketing: {
    page: {
      label: 'Brand, Marketing & Digital',
      title: 'Built in the Lab. Built for the Market.',
      intro: 'A creative studio with food-science credibility. We build brands, packs and launches around what the product really is — its formulation, its claims and its cost — so the promise on the front of pack holds up on the back.',
    },
    cta: { label: 'Build Your Food Brand →', to: '/contact?service=brand-marketing' },
    cardLinkLabel: 'Discuss This Pillar',
    pillars: marketingPillars,
    bottomTitle: 'Great Products Need More Than Great Recipes.',
  },

  navigator: {
    page: {
      label: 'Food Venture Navigator',
      title: 'Map Your Next Steps.',
      intro: 'Answer three quick questions about your food product, brand, factory or kitchen to generate a practical sequence of steps.',
      question1: '1. What Are You Building?',
      question2: '2. Where Are You Right Now?',
      question3: '3. What Do You Need Help With?',
      sequenceLabel: 'Suggested Sequence',
      stepsBadge: '{count} Steps',
      roadmapTitle: 'Your Tailored Roadmap',
      stepLabel: 'Step',
      exploreLabel: 'Explore Discipline →',
      ctaLabel: 'Bring This Roadmap to Discovery →',
    },
    buildOptions: [
      { id: 'product', label: 'A New Food Product' },
      { id: 'functional', label: 'Functional Food / Nutraceutical' },
      { id: 'brand', label: 'A Full Consumer Brand' },
      { id: 'facility', label: 'My Own Manufacturing Plant' },
      { id: 'foodservice', label: 'Cloud Kitchen / QSR' },
      { id: 'improve', label: 'Improve an Existing Product' },
    ],
    stageOptions: [
      { id: 'idea', label: 'Idea Stage' },
      { id: 'formulation', label: 'In Formulation' },
      { id: 'prototype', label: 'Have a Prototype' },
      { id: 'compliance', label: 'Need Compliance' },
      { id: 'scale', label: 'Ready to Scale' },
    ],
    needOptions: [
      { id: 'formulation', label: 'Formulation & R&D' },
      { id: 'regulatory', label: 'FSSAI & Labels' },
      { id: 'costing', label: 'COGS & Margin' },
      { id: 'packaging', label: 'Packaging' },
      { id: 'manufacturing', label: 'Co-Packer / Plant' },
      { id: 'branding', label: 'Brand & Go-to-Market' },
    ],
    roadmap: {
      discovery: { title: 'Discovery, Feasibility & Category Check', detail: 'Pin down target consumer, format, FSSAI category and early margin before trials.', to: '/services/startup-support' },
      formulation: { title: 'Formulation & Pilot Batch Validation', detail: 'Develop the recipe against taste, texture, shelf life and real factory equipment.', to: '/services/product-development' },
      regulatory: { title: 'FSSAI Classification, Labels & Claims', detail: 'Verify ingredients, nutritional tables and compliant claims before printing.', to: '/services/regulatory-compliance' },
      packaging: { title: 'Packaging Barrier & COGS Modelling', detail: 'Match material barrier and pack format to shelf-life studies and target unit cost.', to: '/services/packaging-labeling' },
      plant: { title: 'Plant Layout, Utilities & DPR', detail: 'Plan process flow, equipment selection and bankable DPR for your facility.', to: '/services/plant-setup' },
      copacker: { title: 'Co-Packer Evaluation & Technical Transfer', detail: 'Identify compatible contract manufacturers, run production trials and transfer QC specs.', to: '/manufacturing' },
      branding: { title: 'Brand Positioning & Go-to-Market', detail: 'Align packaging creative direction, pricing, D2C, e-commerce and retail launch plans.', to: '/marketing' },
    },
  },

  insights: {
    page: {
      label: 'Insights / Knowledge Hub',
      title: 'Notes From the Lab Floor.',
      intro: 'Practical thinking on developing, registering, making and selling food products.',
      allLabel: 'All',
      cardLinkLabel: 'Read Full Article',
      emptyText: 'No published articles in this category yet.',
      minReadLabel: 'min read',
      ctaEyebrow: 'Working on Something Similar?',
      ctaTitle: 'Talk to a Team That Plans the Whole Journey.',
      ctaLabel: 'Discuss Your Product →',
      relatedTitle: 'Related Reading',
      relatedLinkLabel: 'Read Article',
      notFoundTitle: 'Article Not Found',
      backLabel: 'Back to Insights',
    },
    categories: insightCategories,
    articles,
  },

  about: {
    page: { label: 'About The Umami Labs', title: 'We Believe Good Food Deserves Good Engineering.', intro: '' },
    why: {
      eyebrow: '01 — Why We Exist',
      title: 'Between a Great Recipe and a Product on a Shelf Sits a Gap Most Food Ideas Fall Into.',
      paragraphs: [
        'Food entrepreneurs and businesses usually meet that gap one specialist at a time: a formulator, then a regulatory consultant, then an engineer, then a costing advisor, then a manufacturer, then an agency. Each does good work. But decisions made in isolation collide later — in the label, on the line or in the margin.',
        'The Umami Labs brings those disciplines into one coordinated team. The product, its compliance, its costing, its manufacturing feasibility and its commercial strategy are considered together from the beginning — so ideas become products that can actually be made, registered and sold.',
      ],
    },
    philosophy: { eyebrow: '02 — Philosophy', before: 'Science.', accent: 'Taste.', after: 'Commercial Reality.' },
    valuesTitle: { eyebrow: '03 — Values', title: 'Five Principles We Work By' },
    values: [
      { title: 'Science + Taste', description: 'Products should be delicious and technically sound. One without the other doesn’t last.' },
      { title: 'Commercial Reality', description: 'Cost, yield and scale are design inputs, not afterthoughts.' },
      { title: 'Compliance From Day One', description: 'We consider regulation before trials, not after launch plans.' },
      { title: 'Founder-Friendly', description: 'Clear language, honest feasibility and plans sized to your stage.' },
      { title: 'Long-Term Partnership', description: 'We stay available for the questions that come after launch.' },
    ],
    peopleTitle: {
      eyebrow: '04 — The People Behind the Process',
      title: 'Eight Disciplines Under One Roof.',
      intro: 'Food technologists, regulatory specialists, engineers, quality professionals and brand strategists — working on the same brief.',
    },
    disciplines,
    vision: {
      eyebrow: '05 — Vision',
      title: 'More Good Food Ideas, Made Real.',
      intro: 'Our long-term aim is simple: to make the path from idea to commercial food product clearer, faster and less wasteful for the businesses who take it — and to help build products people trust.',
    },
    ctaPrimary: { label: 'Start a Project →', to: '/contact' },
    ctaSecondary: { label: 'Our Approach', to: '/approach' },
  },

  contact: {
    page: {
      label: 'Start a Project',
      title: 'Let’s Turn Your Idea Into Something Real.',
      intro: 'Tell us about your food product, brand, factory or kitchen. A short enquiry — we’ll reply with next steps.',
    },
    enquiryHeading: 'THE UMAMI LABS — PROJECT ENQUIRY',
    nextTitle: 'What Happens Next',
    expectations: [
      { title: 'We Read It Properly', description: 'A member of the technical team reviews your enquiry — not an autoresponder.' },
      { title: 'We Reply With Questions', description: 'Usually a few clarifying questions, and whether we’re the right fit.' },
      { title: 'We Suggest a First Step', description: 'A discovery call, a scoped engagement or a pointer elsewhere if that serves you better.' },
    ],
    form: {
      nameLabel: 'Your Name *',
      namePlaceholder: 'Full name',
      emailLabel: 'Work Email *',
      emailPlaceholder: 'you@company.com',
      companyLabel: 'Company / Brand (Optional)',
      companyPlaceholder: 'Company name',
      stageLabel: 'Current Stage',
      stageOptions: [
        'Idea / Concept Stage',
        'Early Recipe / Kitchen Prototype',
        'Pilot Trials & Shelf-Life',
        'Ready for Co-Packer / Plant Setup',
        'Existing Brand Scaling / Reformulating',
      ],
      briefLabel: 'Project Brief *',
      briefPlaceholder: 'Tell us what you are building, target launch timeline, and key questions...',
      errorText: 'Please enter your name, a valid email address, and a brief description of your project.',
      submitLabel: 'Prepare Enquiry Brief →',
      readyEyebrow: 'Enquiry Brief Ready',
      readyTitle: 'Copy & Send Your Summary',
      readyText: 'No backend endpoint is connected in local preview mode. Copy your formatted brief below:',
      copyLabel: 'Copy Brief',
      copiedLabel: 'Copied to Clipboard ✓',
      editLabel: 'Edit Brief',
    },
  },

  privacy: {
    label: 'Legal · Draft for Review',
    title: 'Privacy Notice',
    sections: [
      { heading: 'What We Collect', text: 'When you submit an enquiry we receive the details you provide: your name, email address, and optionally your phone number, company and project information. If you use the Food Venture Navigator, your answers stay in your browser unless you choose to attach them to an enquiry.' },
      { heading: 'How We Use It', text: 'We use your details only to respond to your enquiry and to discuss a potential project with you. We do not sell your personal information.' },
      { heading: 'Storage & Processors', text: 'Enquiries are delivered to The Umami Labs through a configured service provider (for example an email or form-handling service). [Business to confirm the provider, storage location and retention period before publishing.]' },
      { heading: 'Browser Storage', text: 'This site stores your colour theme preference in your browser’s local storage and a session flag so the loading sequence plays only once per visit. No advertising cookies are set by the website itself.' },
      { heading: 'Your Choices', text: 'You can ask us to access, correct or delete the information you have sent us by replying to any email from us. [Business to add a contact method and any jurisdiction-specific rights before publishing.]' },
    ],
  },

  terms: {
    label: 'Legal · Draft for Review',
    title: 'Terms of Use',
    sections: [
      { heading: 'Information, Not Advice', text: 'Content on this website — including insights articles and the Food Venture Navigator — is general information. It is not regulatory, legal, financial or technical advice for your specific situation, and it does not create a client relationship.' },
      { heading: 'No Guarantees', text: 'Regulatory approvals and licences are granted by the relevant authorities. Nothing on this website guarantees an approval, a timeline or a commercial outcome.' },
      { heading: 'Intellectual Property', text: 'Text, design and code on this website belong to The Umami Labs unless otherwise stated. Photography is used under the Unsplash License.' },
      { heading: 'Engagements', text: 'Projects are governed by a separate written agreement that sets out scope, deliverables, fees and responsibilities. [Business to review these terms with legal counsel before publishing.]' },
    ],
  },
};

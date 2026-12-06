/* Shameer portfolio content — all sample-person content replaced. */
export const profile = {
  name: "B. Muhammad Shameer",
  first: "Shameer",
  role: "Digital Creative · Designer · Web Creator",
  stack: ["Branding", "Graphic Design", "Video Editing", "Web Design", "Creative Direction"],
  location: "Tamil Nadu, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  intro:
    "I bring ideas to life through visual design, cinematic edits, brand identity and interactive digital experiences. I enjoy shaping a concept from its first sketch to a polished final screen.",
  links: {
    github: "mailto:shameer2001smr@gmail.com",
    linkedin: "https://wa.me/916383458200",
    email: "shameer2001smr@gmail.com",
    resume: "/resume.pdf",
  },
};

export const site = {
  url: "",
  title: "Shameer · Digital Creative Portfolio",
  description: "A creative portfolio featuring branding, graphic design, video editing, web concepts and digital projects by Shameer.",
};

export const signature = { text: "Shameer" };

export const copy = {
  status: "Available for creative collaborations",
  headline: "I turn ideas into digital experiences.",
  work: {
    heading: "Design with a purpose. Create with a point of view.",
    intro: "A closer look at selected creative directions, digital concepts and the thinking behind them.",
  },
  projects: {
    heading: "A collection of ideas brought to screen.",
    moreTitle: "More things in progress.",
  },
  roadmapHeading: "A creative journey, still unfolding.",
  skillsHeading: "The tools behind the ideas.",
  contactIntro:
    "Have a project, a visual idea or a collaboration in mind? Let's make something thoughtful, useful and memorable.",
  deskNote: "Open to design, video, web and creator collaborations",
  deskNoteSmall: "Tamil Nadu · India",
  photoCaption: "Shameer · Creative portfolio",
  year: "2026",
};

export const about = {
  paragraphs: [
    "I'm Shameer, a digital creative interested in the space where design, storytelling and technology meet. My work spans visual identity, social content, cinematic video edits and web experiences.",
    "I enjoy experimenting, learning new tools and turning rough ideas into clear, engaging digital work. This desk is a small window into the projects and creative directions I'm exploring.",
  ],
  values: [
    "Make the message clear before making the design loud.",
    "Keep the details intentional: spacing, type, motion and colour.",
    "Treat every project as a chance to learn and improve.",
    "Build experiences that feel thoughtful on both desktop and mobile.",
  ],
  award: "",
};

export const screenCode = {
  shipped: [
    { key: "focus", value: "Design + Storytelling" },
    { key: "craft", value: "Visual + Digital" },
    { key: "status", value: "Always creating" },
  ],
};

export const metrics = [
  { value: "09", label: "featured project concepts" },
  { value: "04", label: "creative disciplines" },
  { value: "03", label: "digital focus areas" },
  { value: "∞", label: "ideas to explore" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "cafe",
    tag: "Branding · Social Design",
    title: "Giving a cafe a recognisable digital personality.",
    summary: "A visual direction for a cafe brand, its menu communication and social presence.",
    problem: "A neighbourhood food brand needs a consistent look that feels welcoming, easy to recognise and clear across different formats.",
    approach: [
      "Explore a warm visual identity that suits the cafe's food and beverage offering",
      "Create a consistent layout direction for menus, promotions and social posts",
      "Keep typography, colour and imagery aligned across the brand touchpoints",
    ],
    result: [],
    stack: ["Brand Identity", "Graphic Design", "Social Media", "Layout Design"],
    diagram: [
      { label: "Brand idea", kind: "in" },
      { label: "Visual direction", kind: "aws" },
      { label: "Design system", kind: "ai" },
      { label: "Social formats", kind: "db" },
      { label: "Cafe identity", kind: "out" },
    ],
  },
  {
    id: "connect",
    tag: "Product Concept · PWA",
    title: "Making team communication feel simple.",
    summary: "A concept for a clean internal communication experience across groups, updates and shared media.",
    problem: "Teams need a simple place to share announcements, group messages and updates without losing important information.",
    approach: [
      "Map the main employee journeys: join, read updates, share media and participate in groups",
      "Shape a clear mobile-first interface for announcements and conversations",
      "Explore read status and lightweight navigation for a focused experience",
    ],
    result: [],
    stack: ["Product Thinking", "UI Design", "HTML", "CSS", "JavaScript", "PWA Concept"],
    diagram: [
      { label: "Team needs", kind: "in" },
      { label: "User flows", kind: "aws" },
      { label: "Interface", kind: "ai" },
      { label: "Shared updates", kind: "db" },
      { label: "Connect concept", kind: "out" },
    ],
  },
  {
    id: "creator",
    tag: "Creator Collaboration",
    title: "Turning a creator idea into a campaign direction.",
    summary: "A collaboration concept combining creator content, visual consistency and audience-first storytelling.",
    problem: "A collaboration needs a clear story and a recognisable visual direction across the content pieces.",
    approach: [
      "Define the core message and audience for the collaboration",
      "Plan a connected set of visual and short-form content ideas",
      "Keep the campaign tone consistent while allowing the creator's personality to lead",
    ],
    result: [],
    stack: ["Content Strategy", "Reels", "Video Editing", "Visual Design"],
    diagram: [
      { label: "Creator brief", kind: "in" },
      { label: "Story angle", kind: "aws" },
      { label: "Content plan", kind: "ai" },
      { label: "Visual assets", kind: "db" },
      { label: "Campaign concept", kind: "out" },
    ],
  },
];

export const experience = [
  {
    role: "Independent Digital Creator",
    company: "Personal & concept projects",
    period: "Ongoing",
    place: "Tamil Nadu, India",
    points: [
      "Explore brand identity, graphic design and social media creatives",
      "Create cinematic edits, short-form videos and visual storytelling concepts",
      "Build web and app concepts with a focus on clear user experiences",
      "Experiment with creative tools and new digital workflows",
    ],
  },
];

export const projects = [
  {
    title: "ATaa",
    tag: "Digital Project · Concept",
    description: "A digital product concept exploring a clear, modern visual experience.",
    stack: ["UI Direction", "Visual Design", "Digital Concept"],
    repo: "",
    live: "",
    image: "/images/project-ataa.svg",
  },
  {
    title: "Heritage Farm",
    tag: "Nature · Brand Concept",
    description: "A nature-focused project direction built around heritage, cultivation and visual storytelling.",
    stack: ["Branding", "Content", "Visual Storytelling"],
    repo: "",
    live: "",
    image: "/images/project-heritage.svg",
  },
  {
    title: "Finseva KYC",
    tag: "Fintech · UI Concept",
    description: "A KYC journey concept focused on making a document-led digital flow feel clear and approachable.",
    stack: ["UI Design", "User Flow", "Digital Product"],
    repo: "",
    live: "",
    image: "/images/project-finseva.svg",
  },
  {
    title: "Cafe Project",
    tag: "Food & Beverage · Branding",
    description: "Cafe identity, menu communication and social creative direction for a food and beverage brand.",
    stack: ["Brand Identity", "Graphic Design", "Social Media"],
    repo: "",
    live: "",
    image: "/images/project-cafe.svg",
  },
  {
    title: "Optical Project",
    tag: "Retail · Brand Concept",
    description: "A clean retail visual direction for an optical store, balancing product focus and customer clarity.",
    stack: ["Branding", "Retail Design", "Web Concept"],
    repo: "",
    live: "",
    image: "/images/project-optical.svg",
  },
  {
    title: "Connect",
    tag: "Communication · PWA Concept",
    description: "An internal communication concept for groups, announcements, photo sharing and read status.",
    stack: ["Product Concept", "UI Design", "PWA"],
    repo: "",
    live: "",
    image: "/images/project-connect.svg",
  },
  {
    title: "Chennai Auto 2.0",
    tag: "Game Concept · Unity",
    description: "An open-world Chennai-inspired driving game concept with local atmosphere and city exploration.",
    stack: ["Unity", "Game Design", "World Building"],
    repo: "",
    live: "",
    image: "/images/project-chennai-auto.svg",
  },
  {
    title: "Creator Collaboration",
    tag: "Content · Campaign Concept",
    description: "A creator partnership concept shaped through campaign ideas, reels and coordinated visual content.",
    stack: ["Creator Strategy", "Reels", "Video Editing"],
    repo: "",
    live: "",
    image: "/images/project-collab.svg",
  },
  {
    title: "Creator Portfolio",
    tag: "Web · Personal Brand",
    description: "A personal digital home bringing creative work, projects and contact details together.",
    stack: ["HTML", "CSS", "JavaScript", "React"],
    repo: "",
    live: "",
    image: "/images/project-portfolio.svg",
  },
];

export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Shameer", sub: "Digital Creative", color: "#1c2a5c" },
  about: { title: "About me", sub: "The person behind the work", color: "#22396e" },
  work: { title: "Selected work", sub: "Ideas into experiences", color: "#8a6420" },
  projects: { title: "Projects", sub: "Creative explorations", color: "#7a2a22" },
  journey: { title: "My journey", sub: "Still unfolding", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The creative toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's create together", color: "#8f5a1e" },
};

export const journey = [
  { year: "01", title: "Visual curiosity", place: "Design & imagery", text: "Exploring how colour, type and composition shape the way a message feels.", tag: "Design" },
  { year: "02", title: "Brand thinking", place: "Identity & communication", text: "Turning a name or idea into a recognisable visual direction.", tag: "Branding" },
  { year: "03", title: "Video storytelling", place: "Editing & motion", text: "Using pacing, sound and colour to make short-form stories more engaging.", tag: "Video" },
  { year: "04", title: "Digital experiences", place: "Web & product concepts", text: "Exploring responsive interfaces and useful digital journeys.", tag: "Web" },
  { year: "05", title: "Content direction", place: "Social & creator work", text: "Connecting content ideas with a clear message and visual language.", tag: "Content" },
  { year: "06", title: "Creative experiments", place: "Tools & workflows", text: "Trying new tools and workflows to expand the way ideas can be made.", tag: "Explore" },
  { year: "07", title: "Collaboration", place: "Shared creative work", text: "Bringing different perspectives together to shape a stronger outcome.", tag: "Together" },
  { year: "Next", title: "The next idea", place: "Open possibilities", text: "A new brief, a new challenge and another opportunity to create.", tag: "Next" },
];

export const moreRepos = [
  { name: "Graphic Design", note: "Posters, layouts and visual communication" },
  { name: "Cinematic Editing", note: "Short-form edits, pacing and colour" },
  { name: "Brand Identity", note: "Names, visual systems and brand assets" },
  { name: "Web Experiments", note: "Responsive interfaces and interactive concepts" },
];

export const skills = [
  { group: "Creative Direction & Branding", items: ["Creative Direction", "Concept Development", "Brand Identity", "Logo Design", "Visual Storytelling", "Brand Positioning", "Campaign Ideas"] },
  { group: "Graphic & Visual Design", items: ["Graphic Design", "Poster Design", "Social Media Creatives", "Advertisement Design", "Thumbnails", "Typography", "Layout Design", "Marketing Collateral"] },
  { group: "Video & Motion", items: ["Video Editing", "Cinematic Editing", "Colour Correction", "Cinematic Colour Grading", "Reels & Shorts", "Promotional Videos", "Transitions", "Motion Graphics", "Sound Design"] },
  { group: "Digital Marketing & Content", items: ["Digital Marketing", "Social Media Strategy", "Content Strategy", "Campaign Planning", "Audience Research", "Content Creation", "YouTube Concepts", "Basic SEO"] },
  { group: "Web & Digital Products", items: ["HTML5", "CSS3", "JavaScript", "React", "Responsive Web Design", "UI Concepts", "Progressive Web Apps", "Landing Pages"] },
  { group: "Tools & Workflow", items: ["Adobe Photoshop", "Adobe Premiere Pro", "Adobe Illustrator", "CapCut", "Figma", "Canva", "GitHub", "Vercel", "VS Code", "AI-assisted Creative Workflows"] },
];

/*
  ============================================================
  YOUR CONTENT LIVES HERE
  ============================================================
  Edit the text between the quotes. Save, then refresh the page.

  Work pieces:   drop files in assets/work/<Category>/  then run "Update website.bat"
  Case studies:  one folder each in case-studies/       then run "Update website.bat"
  Videos: use .mp4 (H.264).
  ============================================================
*/

window.SITE = {
  // ---------- About you ----------
  name: "Siddharth Tripathi",                     // top-left of every page, About heading, footer, browser tab
  role: "Senior Marketing Designer",       // your title
  roleTags: "SaaS · Motion",               // small line above the big headline
  email: "siddharthtripathi18@gmail.com",  // every "Email me" button opens this
  cv: "assets/cv/cv.pdf",                  // used only if assets/cv/ is empty (any PDF there is picked up)
  photo: "",                               // used only if assets/photo/ is empty (any photo there is picked up)
  available: "Open to full-time roles and freelance projects",   // the green-dot chip

  // ---------- Your links ----------
  // Shown as buttons in Contact and as links in the footer. Add, remove or reorder freely.
  // Leave url empty ("") to hide one.
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/siddharth-tripathi-b13570162" },
    { label: "Behance", url: "" },
    { label: "Dribbble", url: "" },
    { label: "Instagram", url: "" }
  ],

  // ---------- Big headline + intro (top of the home page) ----------
  // The part in *stars* gets the teal-to-blue gradient.
  headline: "Designing brands, building experiences, and *bringing ideas to life.*",
  intro:
    "7+ years of experience in creative and marketing design, working across brand identities, digital campaigns, marketing communication, and motion design. With a strong focus on SaaS and technology brands.",

  // How many pieces per page in each work section (then a "Next page" button)
  perPage: 25,

  // ---------- Numbers strip ----------
  // Replace [50+] with real numbers when you have them.
  stats: [
    { value: "7+", label: "years in marketing design" },
    { value: "5+", label: "years inside SaaS teams" },
    { value: "50+", label: "brands and products designed for" },
    { value: "1200+", label: "creatives, ebooks and videos shipped" }
  ],

  // ---------- Categories (the tabs above your work) ----------
  categories: ["Video & motion", "Social", "Ebooks & case studies", "Product Marketing", "Print"],

  // ---------- Case studies: placeholders only ----------
  // You don't edit case studies here. Make a folder for each one in case-studies/
  // (see "case-studies/HOW TO ADD A CASE STUDY.txt") and run "Update website.bat".
  // These [placeholders] disappear as soon as you have one real case study folder.
  projects: [
    {
      id: "product-launch",
      title: "[Product launch campaign]",
      client: "[Company]",
      year: "2026",
      category: "Product marketing",
      cover: "",
      video: "",                       // optional .mp4 that plays on the cover
      summary: "[One line: what the launch was and what you made for it]",
      role: "Campaign design, social, launch video",
      results: ["[Result or number]", "[Result or number]"],
      sections: [
        { heading: "The brief", text: "[What the team needed and why]", images: [] },
        { heading: "What I made", text: "[The assets you designed: social set, landing visuals, video, email]", images: [] },
        { heading: "Outcome", text: "[What happened after launch]", images: [] }
      ]
    },
    {
      id: "social-system",
      title: "[Social creative system]",
      client: "[Company]",
      year: "2025",
      category: "Social",
      cover: "",
      video: "",
      summary: "[A reusable set of social templates that kept the brand consistent]",
      role: "Social design, templates, brand guidelines",
      results: ["[Result or number]"],
      sections: [
        { heading: "The brief", text: "[Problem]", images: [] },
        { heading: "What I made", text: "[Solution]", images: [] }
      ]
    },
    {
      id: "motion-explainer",
      title: "[Motion explainer video]",
      client: "[Company]",
      year: "2025",
      category: "Video & motion",
      cover: "",
      video: "",
      summary: "[A short animated video explaining the product]",
      role: "Storyboard, motion design, edit",
      results: ["[Result or number]"],
      sections: [
        { heading: "The brief", text: "[Problem]", images: [] },
        { heading: "What I made", text: "[Solution]", images: [] }
      ]
    },
    {
      id: "ebook-series",
      title: "[Ebook series]",
      client: "[Company]",
      year: "2024",
      category: "Ebooks & case studies",
      cover: "",
      video: "",
      summary: "[Lead-generation ebooks designed for the marketing team]",
      role: "Editorial layout, illustration, covers",
      results: ["[Result or number]"],
      sections: [
        { heading: "The brief", text: "[Problem]", images: [] },
        { heading: "What I made", text: "[Solution]", images: [] }
      ]
    }
  ],

  // ---------- More work (the filterable grid) ----------
  // EASIEST WAY: drop files into assets/work/<Category>/ and double-click
  // "Update website.bat". You don't need to touch this list at all.
  // These [placeholders] only show until you have real work in those folders.
  // You can still add pieces here by hand (with image or video filled in).
  gallery: [
    { title: "[LinkedIn carousel]", category: "Social", image: "", video: "" },
    { title: "[Launch teaser]", category: "Video & motion", image: "", video: "" },
    { title: "[Feature one-pager]", category: "Product marketing", image: "", video: "" },
    { title: "[Customer case study]", category: "Ebooks & case studies", image: "", video: "" },
    { title: "[Event booth]", category: "Print", image: "", video: "" },
    { title: "[Instagram series]", category: "Social", image: "", video: "" },
    { title: "[Webinar promo]", category: "Video & motion", image: "", video: "" },
    { title: "[Product brochure]", category: "Print", image: "", video: "" },
    { title: "[Pricing page visuals]", category: "Product marketing", image: "", video: "" }
  ],

  // ---------- What I do ----------
  services: [
    { icon: "social", title: "Social creatives", text: "Scroll-stopping posts, carousels and ad sets that stay on brand." },
    { icon: "rocket", title: "Product marketing", text: "Launch kits, feature visuals, one-pagers and sales decks." },
    { icon: "book", title: "Ebooks & case studies", text: "Long-form layouts that make complex ideas easy to read." },
    { icon: "play", title: "Video & motion", text: "Explainers, social videos and motion graphics." },
    { icon: "print", title: "Print", text: "Brochures, event booths, standees and merch." },
    { icon: "spark", title: "Brand systems", text: "Templates and guidelines so the whole team ships faster." }
  ],

  tools: ["ClaudAI", "Photoshop", "Illustrator", "After Effects", "Premiere Pro", "Figma", "ChatGPT", "Generative AI"],

  // ---------- About ----------
  // One line per paragraph. The first one shows a little bigger, as the lead.
  about: [
    "A Senior Marketing Designer who helps brands turn ideas into effective visual communication.",
    "With experience across digital marketing, branding, social media campaigns, presentations, event creatives, and motion graphics, I bring a versatile approach to solving creative challenges.",
    "From understanding a brief and developing the visual direction to designing and delivering the final creative, I take ownership of the process and focus on getting the details right.",
    "I enjoy working with ambitious brands and marketing teams to create thoughtful, consistent, and engaging design that strengthens their communication and makes their brand stand out."
  ],

  // ---------- Contact section ----------
  contactText: "Looking for someone who understands both design and marketing? Let's create something meaningful together."
};

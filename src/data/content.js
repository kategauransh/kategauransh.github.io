// All facts come from Gauransh_Kate_CV_Product_Associate.pdf (Dec 2026).
// PLACEHOLDERS TO REPLACE BEFORE PUBLISHING:
// - [ADD YOUR PHOTO] drop a real photo at public/images/profile/gauransh.jpg and add it in the hero if you want one.
// - [ADD YOUR DOMAIN] set it in src/pages/_document.js or the metadata below after the first deploy.

export const person = {
  name: "Gauransh Kate",
  role: "Product Associate candidate and full-stack builder",
  location: "Pune, India",
  email: "gauranshkate.it@gmail.com",
  phone: "+91 88153 83700",
  github: "https://github.com/kategauransh",
  linkedin: "https://www.linkedin.com/in/gauranshkate26",
  languages: ["English", "Hindi", "Marathi"],
};

export const hero = {
  greeting: "Hi, I am Gauransh Kate",
  headline: "I turn messy workflows into working products.",
  intro:
    "B.E. Information Technology (2025). I look for a messy workflow, map the steps, build a small working version and test it like a user. I use AI tools to move faster, and I can talk to engineers in their own language.",
  availability: "Open to Product Associate roles in Pune · Immediate joiner",
};

export const focus = [
  {
    tone: "teal",
    title: "Map the workflow",
    text: "Write down the steps people take today, who hands what to whom, and where it breaks.",
  },
  {
    tone: "indigo",
    title: "Build the small version",
    text: "Ship a working slice the team can try, in Java, Spring Boot, React and SQL or plain HTML, CSS and JavaScript.",
  },
  {
    tone: "saffron",
    title: "Test it like a user",
    text: "Walk the full flow by hand, find the weak spots and say clearly what is tested and what is not.",
  },
];

// Three colour-coded groups, in the style of the Peacock & Saffron reference.
export const skills = [
  {
    title: "Product",
    tone: "teal",
    note: "From a messy workflow to a testable plan.",
    items: [
      "Workflow mapping",
      "User flows",
      "Feature scoping",
      "Manual testing",
      "Domain research",
      "AI-assisted prototyping",
    ],
    proof: { text: "the SampleSathi case study", href: "/projects/samplesathi" },
  },
  {
    title: "Back-end & data",
    tone: "indigo",
    note: "Services and data that stay correct under load.",
    items: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "SQL (MySQL, Oracle)",
      "Apache Kafka",
      "AWS S3",
      "Razorpay (test mode)",
    ],
    proof: { text: "Wallet & Ledger, Multi-tenant SaaS & Kafka, Red Ink", href: "/projects" },
  },
  {
    title: "Front-end & workflow",
    tone: "saffron",
    note: "Working interfaces and the tools to ship them.",
    items: ["React", "JavaScript", "HTML / CSS", "Git / GitHub"],
    proof: { text: "the SampleSathi board and the Red Ink dashboard", href: "/projects" },
  },
];

export const experience = [
  {
    role: "Trainee, Full-stack Java",
    place: "Naresh i Technologies, Hyderabad",
    time: "Sep 2025 - Present",
    points: [
      "Full-stack Java training covering Spring Boot, REST APIs, React and SQL.",
      "Built and load-tested the wallet, multi-tenant SaaS and Kafka notification projects below.",
    ],
  },
];

export const education = [
  {
    title: "B.E. Information Technology",
    place: "Smt. Kashibai Navale College of Engineering, Pune",
    time: "2021 - 2025",
    detail: "HSC (12th): 76%",
  },
  {
    title: "Java Certificate",
    place: "HackerRank",
    time: "",
    detail: "",
  },
];

export const projects = [
  {
    slug: "samplesathi",
    title: "SampleSathi",
    kicker: "Main case study",
    status: "Live demo",
    year: "2026",
    summary:
      "A browser-based sample tracker for small diagnostic labs. Every sample gets a promised turnaround time, urgent samples get half of it, and late samples turn red.",
    stack: ["HTML", "CSS", "JavaScript"],
    cover: "/images/projects/samplesathi-cover.svg",
    live: "https://kategauransh.github.io/samplesathi/",
    caseStudy: "/projects/samplesathi",
    featured: true,
  },
  {
    slug: "red-ink",
    title: "Red Ink",
    kicker: "Print shop app",
    status: "Not launched",
    year: "2026",
    summary:
      "Printing and delivery app for print shops: a price calculator for colour, sides, binding and copies, an admin order dashboard, secure file upload and Razorpay checkout in test mode.",
    stack: ["Spring Boot", "React", "AWS S3", "Razorpay (test mode)"],
    cover: "/images/projects/red-ink-cover.svg",
    next: "Next step: a pilot with a local print shop.",
  },
  {
    slug: "wallet-ledger",
    title: "Wallet & Ledger Backend",
    kicker: "Backend",
    status: "Load-tested",
    year: "2026",
    summary:
      "A wallet backend using optimistic locking to keep balances correct under concurrent debits. Load-tested with 40-50 concurrent debits, 1,000+ wallets and 20,000+ test transactions, with no drift.",
    stack: ["Java", "Spring Boot", "SQL"],
    cover: "/images/projects/wallet-ledger-cover.svg",
  },
  {
    slug: "multi-tenant-kafka",
    title: "Multi-tenant SaaS & Kafka",
    kicker: "Backend",
    status: "Load-tested",
    year: "2026",
    summary:
      "A tenant-isolated task backend tested with 10 tenants, 100+ users and 3,000+ test tasks. Plus a Kafka notification service with 5 topics, tested at 250-300 events per second.",
    stack: ["Spring Boot", "SQL", "Apache Kafka"],
    cover: "/images/projects/kafka-cover.svg",
  },
];

// Short resume lines. Same facts as above, written to fit one page.
export const resume = {
  role: "Product Associate candidate · Full-stack builder",
  summary:
    "Product-minded full-stack builder with a B.E. in Information Technology (2025). I map a messy workflow, build a small working version and test it like a user. I work in Java, Spring Boot, React and SQL, and use AI tools to move faster.",
  projects: [
    {
      title: "SampleSathi",
      stack: "HTML / CSS / JavaScript",
      text: "Sample tracker for small diagnostic labs. Every sample gets a promised turnaround time, urgent samples get half of it, and late samples turn red. Tested end to end by hand; not tested with a real lab yet.",
    },
    {
      title: "Red Ink",
      stack: "Spring Boot, React, AWS S3, Razorpay (test mode)",
      text: "Printing and delivery app for print shops: a price calculator for colour, sides, binding and copies, an admin order dashboard, secure file upload and checkout in test mode. Not launched yet.",
    },
    {
      title: "Wallet & Ledger Backend",
      stack: "Java, Spring Boot, SQL",
      text: "Wallet backend using optimistic locking to keep balances correct under concurrent debits. Load-tested with 40-50 concurrent debits, 1,000+ wallets and 20,000+ test transactions, with no drift.",
    },
    {
      title: "Multi-tenant SaaS & Kafka",
      stack: "Spring Boot, SQL, Apache Kafka",
      text: "Tenant-isolated task backend tested with 10 tenants, 100+ users and 3,000+ test tasks. Kafka notification service with 5 topics, tested at 250-300 events per second.",
    },
  ],
};

export const sampleSathi = {
  title: "SampleSathi",
  subtitle: "Sample tracking for small diagnostic labs",
  meta: "Independent product demo · Dec 2026 · HTML / CSS / JavaScript",
  live: "https://kategauransh.github.io/samplesathi/",
  stages: ["Collected", "In Lab", "Report Ready", "Verified", "Delivered"],
  problem:
    "Small diagnostic labs often track samples on paper. Reception writes the patient and test details in a register. The lab desk gets the tube, but it does not know which sample is late. Patients then call the lab to ask about their reports, and the front desk has to search the register for each call.",
  built: [
    "One simple board for the lab desk, with the five stages a sample goes through laid out in order.",
    "A promised time for each sample, set from the test's turnaround time (TAT).",
    "Urgent samples get half the normal TAT automatically.",
    "Overdue samples turn red, so the lab desk sees the late sample at a glance.",
    "One tap copies a short WhatsApp message for the patient when a report is ready.",
    "It runs in the browser with no server. Data stays on one device.",
  ],
  decisions: [
    {
      title: "One board, not a full lab system",
      text: "No billing, inventory or doctor logins. The board only answers two questions: what stage is this sample at, and is it late?",
    },
    {
      title: "A promised time, not a stopwatch",
      text: "A sample is useful when the lab knows when the report is due. TAT is the number the lab already thinks in.",
    },
    {
      title: "Half the TAT for urgent samples, with no override",
      text: "A simple rule any staff member can predict. An override would add a setting and a decision at the busiest moment.",
    },
    {
      title: "A copied message instead of WhatsApp integration",
      text: "The lab already uses WhatsApp on its own phone. Copying the message needs no API account and no server, and still removes the typing.",
    },
    {
      title: "Browser only, one device",
      text: "Free to host and easy to try. It also sets the limit: two desks cannot share one board yet.",
    },
  ],
  learned:
    "Writing down the five stages and the TAT rule made the app simple. Most of the value is in the rule, not in the code. And it is easy to call a demo a product. I tested the full flow myself (registration, stage changes and message copy), but I have not tested it with a real lab, and I do not know yet how it fits the way a real desk works.",
  limits: [
    "It is a demo, not a launched product.",
    "Prices and TAT values are sample data.",
    "It has not been tested with a real lab yet.",
  ],
  nextStep:
    "Run a two-week pilot with one lab. Sit at the lab desk, log real samples with the staff, and check whether TATs match what the lab promises, whether the board fits the peak-hour rush, and whether the copied WhatsApp message reduces calls. If the pilot works, add barcode labels for tubes so a sample is scanned instead of typed.",
};

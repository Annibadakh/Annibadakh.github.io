// Case studies rendered at /case-studies/:slug.
// `architecture` is drawn as a left-to-right flow of lanes; each lane holds one or more nodes.

// `featured: true` puts a case study on the home page (keep it to two); all appear on /case-studies/.
// Security note: these pages are public. Describe what the system guarantees, not exact limits,
// thresholds, timeouts or validation rules that someone could use to probe the live apps.
export const caseStudies = [
  {
    slug: "football-tournament-manager",
    featured: true,
    title: "Football Tournament Manager",
    // Short decision record shown on the home page.
    adr: {
      context: "Entry fees had to be collected online and trusted before a team could play.",
      decision:
        "Create Razorpay orders on the server and verify every payment signature there; record failures as well as successes.",
      why: "The browser can be tampered with. Server-side verification closes the easiest way to fake a paid registration.",
      result: "Registration, payments, fixtures and live scores ran through the app for 400+ users.",
    },
    subtitle: "Running a live college tournament for 400+ users on one full-stack app",
    period: "2025",
    role: "Solo developer: design, frontend, backend, deployment",
    links: {
      live: "https://maidaanapp.netlify.app/",
      repo: "https://github.com/Annibadakh/football-tournament-manager-frontend",
    },
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MySQL", "Razorpay", "JWT"],
    metrics: [
      { value: "400+", label: "users during the event" },
      { value: "4", label: "role-based dashboards" },
      { value: "30 s", label: "live score refresh" },
    ],
    problem:
      "Sanjivani's Football Unity Cup 2025 needed one place for organisers, teams and spectators: team registration, entry-fee collection, fixtures and live scores across a multi-day event.",
    architecture: [
      { label: "Clients", nodes: ["Public site", "Admin / captain / scorer dashboards"] },
      { label: "API", nodes: ["Express REST API", "JWT + role checks"], hot: true },
      { label: "Services", nodes: ["Razorpay orders & verify", "Photo uploads"] },
      { label: "Data", nodes: ["MySQL"] },
    ],
    flows: [
      {
        title: "Entry-fee payment",
        steps: [
          "Captain starts payment; the API creates a Razorpay order.",
          "Razorpay Checkout collects the payment in the browser.",
          "The API verifies the payment signature on the server before marking the team paid.",
          "Failed or cancelled payments are recorded too, so admins can follow up.",
        ],
      },
      {
        title: "Live match updates",
        steps: [
          "The scorer changes match status (start, pause, end) and logs goals and fouls.",
          "The public live page refreshes every 30 seconds and skips a refresh while the previous one is still running, so requests never pile up.",
          "A separate commentary feed shows events as they're logged.",
        ],
      },
    ],
    decisions: [
      {
        title: "Four roles, one app",
        text: "Super admin, admin, team captain and scorer each get their own dashboard behind protected routes. Sessions expire automatically after an hour.",
      },
      {
        title: "Verify payments on the server",
        text: "The browser never decides whether a payment succeeded. The API checks Razorpay's signature first, which closes the easiest way to fake a paid registration.",
      },
      {
        title: "Polling over sockets",
        text: "A guarded 30-second poll was simpler to host and good enough for football scores. The guard stopped duplicate requests when the API slowed under load.",
      },
      {
        title: "Exports people actually use",
        text: "Fixtures, team lists and points tables download as PDFs, because organisers printed and shared them on WhatsApp.",
      },
    ],
    outcome: [
      "Used to run the whole tournament: registration, payments, fixtures and live scores.",
      "Fixed data-sync issues that surfaced under concurrent load during the live event.",
      "Tested registration, payment and score flows end to end before go-live.",
    ],
  },
  {
    slug: "prepportal-messaging",
    featured: true,
    title: "PrepPortal messaging pipeline",
    adr: {
      context: "Batches of 1,000+ WhatsApp messages, often scheduled, sent from an app that must stay responsive.",
      decision:
        "Enqueue sends on AWS SQS and process them with Lambda workers triggered by EventBridge Scheduler; store delivery status per message.",
      why: "A queue absorbs bursts and retries failures; serverless workers scale with exam-time spikes and cost nothing in between.",
      result: "1,000+ messages per batch with scheduling and delivery tracking for 5,000+ students.",
    },
    subtitle: "Event-driven WhatsApp delivery for an exam platform serving 5,000+ students",
    period: "2025 – 2026",
    role: "Freelance developer for Dnyanganga Education: design, build, deployment and support",
    links: {
      live: "https://dnyangangaeducation.com/",
      repo: "https://github.com/Annibadakh/dnyanganga-eduaction-frontend",
    },
    stack: ["Node.js", "AWS SQS", "AWS Lambda", "EventBridge Scheduler", "AWS S3", "MySQL", "WhatsApp API"],
    metrics: [
      { value: "5,000+", label: "students on the platform" },
      { value: "1,000+", label: "messages per batch" },
      { value: "4", label: "AWS services wired together" },
    ],
    problem:
      "PrepPortal had to send hall tickets, reminders and results to thousands of students on WhatsApp, often at a fixed time. Sending them inside a web request would be slow, would run into provider rate limits and would leave no record of what was delivered.",
    architecture: [
      { label: "Trigger", nodes: ["Admin dashboard", "EventBridge Scheduler"] },
      { label: "Producer", nodes: ["Node.js API"], hot: true },
      { label: "Queue", nodes: ["AWS SQS"], hot: true },
      { label: "Workers", nodes: ["AWS Lambda"] },
      { label: "Delivery", nodes: ["WhatsApp API", "Status webhook → DB"] },
    ],
    flows: [
      {
        title: "Scheduled batch send",
        steps: [
          "An admin picks a template and audience, then sends now or schedules it.",
          "EventBridge Scheduler fires at the chosen time; the API turns the batch into queue messages.",
          "Lambda workers take messages off SQS and call the WhatsApp API at a controlled rate.",
          "Delivery status comes back by webhook and is stored, so admins can see what was delivered.",
        ],
      },
      {
        title: "Admissions chatbot",
        steps: [
          "Students message the WhatsApp number with questions.",
          "A webhook receives each message and replies with admissions information.",
        ],
      },
    ],
    decisions: [
      {
        title: "Queue instead of looping in the request",
        text: "The API only enqueues. SQS absorbs bursts, retries failed sends and keeps the dashboard responsive while a batch of 1,000+ goes out.",
      },
      {
        title: "Serverless workers",
        text: "Lambda scales with the queue and costs nothing between batches, which suited a client whose traffic spikes around exams and results.",
      },
      {
        title: "Track every message",
        text: "Delivery status is stored per message, so the team can answer “did my hall ticket arrive?” without guessing.",
      },
      {
        title: "Protect the edges",
        text: "Files go to S3, sensitive documents are encrypted, and public endpoints are rate-limited.",
      },
    ],
    outcome: [
      "1,000+ WhatsApp messages per batch with scheduling and delivery tracking.",
      "Ran QA/UAT before every release; wrote the deployment docs and a user manual.",
      "Handled production support and client communication through the engagement.",
    ],
  },
  {
    slug: "prepportal-book-distribution",
    title: "PrepPortal book distribution & challans",
    adr: {
      context:
        "Book sets moved from head office to sub-admins, counsellors and students on paper challans, so stock counts drifted and disputes had no record.",
      decision:
        "Give every package a QR sticker and a status row. Challans are built by scanning, and stock is counted from package rows, never stored as a number.",
      why: "Counting rows means the numbers can't drift, and database constraints stop a copied sticker or a second package per student.",
      result: "Live stock per person, standard and branch, and every book set traceable from sticker to student.",
    },
    subtitle: "QR-tracked delivery of study material from head office to counsellors to students",
    period: "2025 – 2026",
    role: "Freelance developer for Dnyanganga Education: design, build, deployment and support",
    links: { live: "https://dnyangangaeducation.com/" },
    stack: ["Node.js", "Express.js", "MySQL (Sequelize)", "React.js", "jsQR", "pdf-lib", "WhatsApp API", "AWS S3"],
    metrics: [
      { value: "100%", label: "packages tracked individually" },
      { value: "~150 ms", label: "to save a 500-package challan" },
      { value: "1,000", label: "stickers per print run" },
    ],
    problem:
      "Book sets went from head office to sub-admins and counsellors across many exam centres, and then to students at admission, all on paper challans. Nobody could say who held how many sets of which standard, whether a set had reached the student, or whether a sticker had been copied. Stock counts drifted, and disputes had no record to settle them.",
    architecture: [
      { label: "Label", nodes: ["QR sticker sheets"] },
      { label: "Dispatch", nodes: ["Challan built by scanning"], hot: true },
      { label: "Transit", nodes: ["Packages in transit"] },
      { label: "Receive", nodes: ["Receiver confirms delivery"], hot: true },
      { label: "Distribute", nodes: ["Scanned at student registration"] },
      { label: "Record", nodes: ["Status, holder, challan trail"] },
    ],
    flows: [
      {
        title: "Head office dispatch",
        steps: [
          "Logistics prints QR sticker sheets for the packages.",
          "They build a challan by scanning packages with any camera on the device: a phone's back camera or a USB scanner camera picked from a list. Each scan confirms with a beep, and a code can also be typed in.",
          "Saving the challan marks the packages in transit to the receiver and creates a challan PDF that is sent to them on WhatsApp.",
        ],
      },
      {
        title: "Sub-admin to counsellor",
        steps: [
          "A sub-admin creates a sub-challan from their own stock; only packages they currently hold are accepted.",
          "The receiver marks it delivered, optionally with a receipt photo, and the packages move into their stock.",
        ],
      },
      {
        title: "Student hand-over",
        steps: [
          "When a fully paid student registers, the counsellor scans the package for the student's standard and branch.",
          "The package is recorded as given to that student, and staff can open its full history, with every challan it travelled in, from the registration table.",
        ],
      },
    ],
    decisions: [
      {
        title: "Count stock, never store it",
        text: "Each package row has a status (in transit, in stock, distributed) and a holder. Stock pages count these rows, so the numbers can't drift away from reality.",
      },
      {
        title: "The database rejects copies",
        text: "Codes carry a checksum that catches typos, and a unique key means a photocopied sticker can't enter the system twice. A student can receive only one package per standard.",
      },
      {
        title: "Only the receiver completes delivery",
        text: "The sender can change or cancel a challan only while it's still on its way. Delivery is confirmed by the receiver, which gives both sides a record.",
      },
      {
        title: "One rule, checked twice, in one transaction",
        text: "The same check runs on every scan and again when the challan is saved, in a few set-based queries rather than one per package. Every change is a single locked transaction, so two people can't hand out the same package.",
      },
    ],
    outcome: [
      "Live stock per person, standard and branch: in stock, incoming and distributed.",
      "Every book set can be traced from the sticker to the student.",
      "Challan PDFs go out on WhatsApp automatically; no more paper challans.",
      "Built for phones and tablets in the field: camera choice, scan feedback and searchable dropdowns.",
    ],
  },
  {
    slug: "prepportal-student-assistant",
    title: "PrepPortal student assistant",
    adr: {
      context:
        "Students and parents called counsellors for fees, books, scores and results. The answers were in the database, but a chatbot reading personal records could leak data.",
      decision:
        "Let the AI call only a fixed set of read-only functions. The code decides whose data is read, from the verified WhatsApp number, and checks every reply.",
      why: "The AI never touches the database or picks the student, so it can't be talked into reading or revealing someone else's records.",
      result: "Self-service answers on WhatsApp for 5,000+ students, with read-only access and every request logged.",
    },
    subtitle: "A WhatsApp assistant that answers students' and parents' questions from live data, without leaking it",
    period: "2025 – 2026",
    role: "Freelance developer for Dnyanganga Education: design, security, build, deployment, the user handbook and support",
    links: { live: "https://dnyangangaeducation.com/" },
    stack: ["Node.js", "Express.js", "MySQL", "Sequelize", "LLM function calling", "WhatsApp Cloud API", "node-cron", "PM2"],
    metrics: [
      { value: "5,000+", label: "students who can use it" },
      { value: "0", label: "database writes on business data" },
      { value: "59", label: "automated tests" },
    ],
    problem:
      "Students and parents kept calling counsellors with the same questions: pending fees and due dates, whether books were issued, quiz marks, hall tickets and results. The answers were already in PrepPortal's database, but there was no safe way to share them on WhatsApp. A chatbot would have to read personal records, so one wrong answer could leak another student's data.",
    architecture: [
      { label: "Incoming", nodes: ["WhatsApp message"] },
      { label: "Gate", nodes: ["Identify by number", "Limits & de-duplication"], hot: true },
      { label: "AI", nodes: ["LLM: function calls only"] },
      { label: "Functions", nodes: ["Read-only queries"], hot: true },
      { label: "Reply check", nodes: ["Blocks personal data"], hot: true },
      { label: "Delivery", nodes: ["Text, buttons, PDFs"] },
    ],
    architectureNote:
      "Simplified view. The assistant's own data lives in a separate database; business data is read through a read-only account.",
    flows: [
      {
        title: "Answering a question",
        steps: [
          "A student or parent asks in their own words, in English, Hindi or Marathi.",
          "The sender's WhatsApp number is matched to an active student. The number is the only identity accepted; a name or ID typed in a message is ignored.",
          "The AI chooses from a fixed set of functions (fees, payments, books, quiz scores, exam details, results). The code supplies the student itself, so the AI never chooses whose data to read.",
          "The AI writes the reply from the function results, and a final check blocks any contact details or links that weren't in those results.",
        ],
      },
      {
        title: "Sending documents",
        steps: [
          "The student asks for a receipt, registration form, hall ticket or result.",
          "The function applies the same rules as the portal, such as fees paid and results declared.",
          "The PDF is sent in the chat; if it isn't available yet, the reply explains why.",
        ],
      },
      {
        title: "Shared family numbers",
        steps: [
          "If one number is registered for more than one student, the assistant asks which student with reply buttons.",
          "The choice expires after a period of inactivity, so a later question can't reach the wrong child.",
          "Numbers shared by many students, such as office numbers, get no student data.",
        ],
      },
    ],
    decisions: [
      {
        title: "Functions, not database access",
        text: "The AI never sees SQL or tables. It can only request a defined function, its arguments are validated, and results are filtered so sensitive fields never leave the system.",
      },
      {
        title: "Read-only by design",
        text: "The assistant's database account can only read the columns it needs; it can't write business data. Its own logs and sessions live in a separate database.",
      },
      {
        title: "Context per student, not per chat",
        text: "Follow-ups like \"and chemistry?\" work because a few recent turns are kept for each number-and-student pair. Only the conversation is stored, never the data returned, and a nightly job clears old context.",
      },
      {
        title: "Let the AI write, then check what matters",
        text: "Instead of hard-coding replies, the AI writes from well-structured results. Code blocks only what would be a real leak, with per-number usage limits, full logging, an instant off switch and zero data retention at the AI provider.",
      },
    ],
    outcome: [
      "Students and parents check fees, payments, books, scores, hall tickets and results on WhatsApp, any time, without calling a counsellor.",
      "Read-only access, limited to the student behind the number, with every request logged.",
      "59 automated tests cover the gate, the functions, the AI loop and the clean-up job.",
      "Wrote the deployment guide, a usage report script and a student and parent handbook in English, Hindi and Marathi.",
    ],
  },
];

export const featuredCaseStudies = caseStudies.filter((c) => c.featured);

export const findCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug);

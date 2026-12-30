// Checked against the published packages (npm and PyPI) on 30 December 2026.
// Update "version" and re-check options, endpoints and examples with every release.
export const packagesData = [
  {
    id: "trail",
    slug: "trail",
    seoTitle: "@junglans/trail: Website Analytics in Your Own Database",
    seoDescription: "An npm package that adds website analytics to your app and keeps the visitor data in your own database.",
    name: "@junglans/trail",
    group: "analytics",
    registry: "npm",
    version: "0.6.0",
    runtime: "React 18+ with Express or Next.js",
    registryUrl: "https://www.npmjs.com/package/@junglans/trail",
    tagline: "Website analytics that stay in your own database",
    summary: "Everything you need to measure how people use your React website. It includes the browser part and the server part, and saves the data in a SQLite file on your server.",
    install: [
      {
        label: "npm",
        code: "npm install @junglans/trail"
      },
      {
        label: "pnpm",
        code: "pnpm add @junglans/trail"
      },
      {
        label: "yarn",
        code: "yarn add @junglans/trail"
      },
      {
        label: "bun",
        code: "bun add @junglans/trail"
      }
    ],
    examples: [
      {
        label: "Express",
        filename: "server.js",
        code: "import express from 'express';\nimport { jungtrailMiddleware } from '@junglans/trail/server';\n\nif (!process.env.TRAIL_ADMIN_KEY) throw new Error('Set TRAIL_ADMIN_KEY');\n\nconst app = express();\napp.use(express.json());\n\napp.use('/api/jungtrail', jungtrailMiddleware({\n  dbPath: './data/analytics.db',\n  adminKey: process.env.TRAIL_ADMIN_KEY,\n}));\n\napp.listen(3000);"
      },
      {
        label: "Next.js",
        filename: "route.ts",
        code: "// app/api/jungtrail/[...jungtrail]/route.ts\nimport { createJungtrailRoute } from '@junglans/trail/server';\n\nif (!process.env.TRAIL_ADMIN_KEY) throw new Error('Set TRAIL_ADMIN_KEY');\n\nexport const { GET, POST, DELETE } = createJungtrailRoute({\n  dbPath: './data/analytics.db',\n  adminKey: process.env.TRAIL_ADMIN_KEY,\n});"
      },
      {
        label: "React",
        filename: "App.jsx",
        code: "import { TrailProvider } from '@junglans/trail/react';\n\nexport default function App() {\n  return (\n    <TrailProvider endpoint=\"/api/jungtrail\">\n      <YourApp />\n    </TrailProvider>\n  );\n}"
      },
      {
        label: "Heatmap panel",
        filename: "AnalyticsPanel.jsx",
        code: "import { TrailWidget } from '@junglans/trail/react';\n\n// Put this only on a page your staff sign in to.\n// adminKey should come from your server after sign-in,\n// never from code that every visitor downloads.\nexport function AnalyticsPanel({ adminKey }) {\n  return <TrailWidget adminKey={adminKey} position=\"bottom-right\" />;\n}"
      }
    ],
    features: [
      {
        title: "Page and click tracking",
        text: "Records page views, clicks, scroll depth, time on page, downloads and form use."
      },
      {
        title: "Heatmaps",
        text: "Shows where people click, drawn on top of your own page."
      },
      {
        title: "Signs of trouble",
        text: "Picks up JavaScript errors, slow pages, and repeated clicks on things that don’t respond."
      },
      {
        title: "Shop and sign-in events",
        text: "Records carts, orders, coupons, sign-ins and registrations when you add the tracking calls."
      },
      {
        title: "Your data, your server",
        text: "Events are saved in a SQLite file you control. You can export them as JSON or CSV."
      }
    ],
    commands: [
      {
        name: "npx @junglans/trail init",
        desc: "Looks at your project and prints setup steps."
      },
      {
        name: "npx @junglans/trail status",
        desc: "Looks for a local database and shows its size."
      }
    ],
    notes: [
      "Always set an admin key. Without one, anyone who knows the address can read your statistics.",
      "It records what visitors do, so tell them in your privacy policy and ask for consent where the law requires it.",
      "Old events aren’t deleted automatically in version 0.6.0. Plan your own clean-up."
    ],
    faq: [
      {
        q: "Do I need the other two Trail packages as well?",
        a: "No. This one installs both. Choose @junglans/trail-server or @junglans/trail-react only if you want one part."
      },
      {
        q: "Is there a monthly fee?",
        a: "No. The package is free under the MIT licence. You pay only for your own hosting."
      },
      {
        q: "Will it work on serverless hosting?",
        a: "It needs a disk that keeps files between requests, because the data is stored in a SQLite file. Many serverless hosts don’t provide that."
      }
    ]
  },
  {
    id: "trail-server",
    slug: "trail-server",
    name: "@junglans/trail-server",
    group: "analytics",
    registry: "npm",
    version: "0.6.0",
    runtime: "Node.js with Express or Next.js",
    registryUrl: "https://www.npmjs.com/package/@junglans/trail-server",
    tagline: "The server part of Trail, for Node.js",
    summary: "Adds analytics addresses to your Express or Next.js app. It receives events, saves them in SQLite and returns the statistics.",
    install: [
      {
        label: "npm",
        code: "npm install @junglans/trail-server"
      },
      {
        label: "pnpm",
        code: "pnpm add @junglans/trail-server"
      },
      {
        label: "yarn",
        code: "yarn add @junglans/trail-server"
      },
      {
        label: "bun",
        code: "bun add @junglans/trail-server"
      }
    ],
    examples: [
      {
        label: "Express",
        filename: "server.js",
        code: "import express from 'express';\nimport { jungtrailMiddleware } from '@junglans/trail-server';\n\nif (!process.env.TRAIL_ADMIN_KEY) throw new Error('Set TRAIL_ADMIN_KEY');\n\nconst app = express();\napp.use(express.json());\n\napp.use('/api/jungtrail', jungtrailMiddleware({\n  dbPath: './data/analytics.db',\n  adminKey: process.env.TRAIL_ADMIN_KEY,\n}));\n\napp.listen(3000);"
      },
      {
        label: "Next.js",
        filename: "route.ts",
        code: "// app/api/jungtrail/[...jungtrail]/route.ts\nimport { createJungtrailRoute } from '@junglans/trail-server';\n\nif (!process.env.TRAIL_ADMIN_KEY) throw new Error('Set TRAIL_ADMIN_KEY');\n\nexport const { GET, POST, DELETE } = createJungtrailRoute({\n  dbPath: './data/analytics.db',\n  adminKey: process.env.TRAIL_ADMIN_KEY,\n});"
      }
    ],
    features: [
      {
        title: "Works inside your app",
        text: "Add it to an existing Express or Next.js project. There’s no separate server to run."
      },
      {
        title: "Creates its own database",
        text: "The SQLite file and tables are made the first time it starts."
      },
      {
        title: "Protected statistics",
        text: "Reading data needs the key you set, sent in the X-Jungtrail-Key header."
      },
      {
        title: "Export and deletion",
        text: "Download events as JSON or CSV, or delete one person’s data on request."
      }
    ],
    options: [
      {
        name: "dbName",
        def: "jungtrail.db",
        desc: "Name of the database file."
      },
      {
        name: "dbPath",
        def: "./data/<dbName>",
        desc: "Where the database file is kept."
      },
      {
        name: "adminKey",
        def: "None",
        desc: "Secret needed to read the statistics. Without it, anyone can read them."
      }
    ],
    endpoints: [
      {
        method: "POST",
        path: "/api/jungtrail/events",
        desc: "Receives events from your site",
        key: "No"
      },
      {
        method: "GET",
        path: "/api/jungtrail/heatmap",
        desc: "Click positions for one page",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats",
        desc: "Views, clicks, scroll depth, errors and page speed",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/ecommerce",
        desc: "Orders, revenue and abandoned carts",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/experiments",
        desc: "Results of A/B tests and feature flags",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/feedback",
        desc: "Ratings and written feedback",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/auth",
        desc: "Sign-ins, registrations and password resets",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/session",
        desc: "Session length, bounce rate and activity",
        key: "Yes"
      },
      {
        method: "POST",
        path: "/api/jungtrail/session/purge",
        desc: "Deletes the data for one session or user",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/export",
        desc: "Downloads events as JSON or CSV",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/health",
        desc: "Shows whether the service is running",
        key: "No"
      }
    ],
    notes: [
      "Always set an admin key. Without one, anyone who knows the address can read your statistics.",
      "The settings include retentionDays, but version 0.6.0 doesn’t delete old events by itself."
    ],
    faq: [
      {
        q: "Which database does it use?",
        a: "SQLite, through the better-sqlite3 package. You don’t need to install a database server."
      },
      {
        q: "How do I send the admin key?",
        a: "Send it in the X-Jungtrail-Key request header. It isn’t accepted in the web address."
      }
    ]
  },
  {
    id: "trail-react",
    slug: "trail-react",
    name: "@junglans/trail-react",
    group: "analytics",
    registry: "npm",
    version: "0.6.0",
    runtime: "React 18 or later",
    registryUrl: "https://www.npmjs.com/package/@junglans/trail-react",
    tagline: "The browser part of Trail, for React",
    summary: "Wrap your React app once and it starts recording visits, clicks and errors. It sends them to a Trail server that you run.",
    install: [
      {
        label: "npm",
        code: "npm install @junglans/trail-react"
      },
      {
        label: "pnpm",
        code: "pnpm add @junglans/trail-react"
      },
      {
        label: "yarn",
        code: "yarn add @junglans/trail-react"
      },
      {
        label: "bun",
        code: "bun add @junglans/trail-react"
      }
    ],
    examples: [
      {
        label: "Set up",
        filename: "App.jsx",
        code: "import { TrailProvider } from '@junglans/trail-react';\n\nexport default function App() {\n  return (\n    <TrailProvider endpoint=\"/api/jungtrail\">\n      <YourApp />\n    </TrailProvider>\n  );\n}"
      },
      {
        label: "Track an order",
        filename: "BuyButton.jsx",
        code: "import { useAnalytics } from '@junglans/trail-react';\n\nexport function BuyButton({ order }) {\n  const { trackPurchase } = useAnalytics();\n\n  return (\n    <button onClick={() => trackPurchase(order.id, order.total, order.items)}>\n      Buy now\n    </button>\n  );\n}"
      },
      {
        label: "Heatmap panel",
        filename: "AnalyticsPanel.jsx",
        code: "import { TrailWidget } from '@junglans/trail-react';\n\n// Put this only on a page your staff sign in to.\n// adminKey should come from your server after sign-in,\n// never from code that every visitor downloads.\nexport function AnalyticsPanel({ adminKey }) {\n  return <TrailWidget adminKey={adminKey} position=\"bottom-right\" />;\n}"
      }
    ],
    features: [
      {
        title: "Automatic tracking",
        text: "Page views, clicks, scrolling, forms and errors are recorded once the provider is in place."
      },
      {
        title: "Turn parts off",
        text: "Switch off any tracker you don’t want, such as clipboard or form tracking."
      },
      {
        title: "Your own events",
        text: "The useAnalytics hook has calls for orders, carts, ratings, A/B tests and more."
      },
      {
        title: "Short connection drops",
        text: "Unsent events are kept in the browser and sent when the connection returns."
      }
    ],
    optionsTitle: "Settings for TrailProvider",
    options: [
      {
        name: "endpoint",
        def: "Required",
        desc: "Address of your Trail server, such as /api/jungtrail."
      },
      {
        name: "enableScrollTracking",
        def: "On",
        desc: "Scroll depth."
      },
      {
        name: "enableTimeTracking",
        def: "On",
        desc: "Time on each page."
      },
      {
        name: "enableErrorTracking",
        def: "On",
        desc: "JavaScript errors."
      },
      {
        name: "enableFormTracking",
        def: "On",
        desc: "Form use."
      },
      {
        name: "enableClipboardTracking",
        def: "On",
        desc: "Copied text events."
      },
      {
        name: "enableWebVitals",
        def: "On",
        desc: "Page speed measurements."
      },
      {
        name: "enableAuthTracking",
        def: "On",
        desc: "Sign-in and password reset events."
      }
    ],
    notes: [
      "Never put the admin key in code that visitors download. Anyone could copy it and read your statistics.",
      "You also need a server part: @junglans/trail-server for Node.js or junglans-trail for Python."
    ],
    faq: [
      {
        q: "Does it work with Next.js?",
        a: "Yes. Put the provider in a client component by adding “use client” at the top of the file."
      },
      {
        q: "Does it send data to Junglans?",
        a: "No. It sends events only to the address you set as the endpoint."
      }
    ]
  },
  {
    id: "junglans-trail",
    slug: "junglans-trail",
    name: "junglans-trail",
    group: "analytics",
    registry: "PyPI",
    version: "0.6.0",
    runtime: "Python 3.8+ with FastAPI",
    registryUrl: "https://pypi.org/project/junglans-trail/",
    tagline: "The server part of Trail, for Python",
    summary: "Adds the same analytics addresses to a FastAPI app, so you can use Trail without Node.js on the server.",
    install: [
      {
        label: "pip",
        code: "pip install junglans-trail"
      },
      {
        label: "uv",
        code: "uv add junglans-trail"
      },
      {
        label: "poetry",
        code: "poetry add junglans-trail"
      }
    ],
    examples: [
      {
        label: "FastAPI",
        filename: "main.py",
        code: "import os\nfrom fastapi import FastAPI\nfrom junglans_trail import jungtrail_fastapi_middleware\n\napp = FastAPI()\n\njungtrail_fastapi_middleware(\n    app,\n    db_path=\"data/analytics.db\",\n    admin_key=os.environ[\"TRAIL_ADMIN_KEY\"],\n)"
      },
      {
        label: "Track from Python",
        filename: "orders.py",
        code: "from junglans_trail import TrailClient\n\nclient = TrailClient(endpoint=\"http://localhost:8000/api/jungtrail\")\n\nclient.track(\n    event_type=\"purchase\",\n    route=\"/checkout/success\",\n    meta={\"order_id\": \"ord_9901\", \"revenue\": 149.00},\n)\n\nclient.flush()"
      }
    ],
    features: [
      {
        title: "Fits into FastAPI",
        text: "One function call adds the analytics addresses to your existing app."
      },
      {
        title: "Same data as the Node.js version",
        text: "It works with @junglans/trail-react in the browser."
      },
      {
        title: "Track from your backend",
        text: "Send events such as orders and sign-ins straight from Python."
      },
      {
        title: "Local storage",
        text: "Events are saved in a SQLite file on your server."
      }
    ],
    options: [
      {
        name: "db_name",
        def: "jungtrail.db",
        desc: "Name of the database file."
      },
      {
        name: "db_path",
        def: "./data/<db_name>",
        desc: "Where the database file is kept."
      },
      {
        name: "admin_key",
        def: "None",
        desc: "Secret needed to read the statistics. Without it, anyone can read them."
      }
    ],
    endpoints: [
      {
        method: "POST",
        path: "/api/jungtrail/events",
        desc: "Receives events from your site",
        key: "No"
      },
      {
        method: "GET",
        path: "/api/jungtrail/heatmap",
        desc: "Click positions for one page",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats",
        desc: "Views, clicks, scroll depth, errors and page speed",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/ecommerce",
        desc: "Orders, revenue and abandoned carts",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/experiments",
        desc: "Results of A/B tests and feature flags",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/feedback",
        desc: "Ratings and written feedback",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/auth",
        desc: "Sign-ins, registrations and password resets",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/stats/session",
        desc: "Session length, bounce rate and activity",
        key: "Yes"
      },
      {
        method: "POST",
        path: "/api/jungtrail/session/purge",
        desc: "Deletes the data for one session or user",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/export",
        desc: "Downloads events as JSON or CSV",
        key: "Yes"
      },
      {
        method: "GET",
        path: "/api/jungtrail/health",
        desc: "Shows whether the service is running",
        key: "No"
      }
    ],
    notes: [
      "Always set an admin key. Without one, anyone who knows the address can read your statistics."
    ],
    faq: [
      {
        q: "Can I use it with the React package?",
        a: "Yes. Point the endpoint in TrailProvider at your FastAPI address."
      },
      {
        q: "Does it work with Django or Flask?",
        a: "There’s no ready-made setup for them. It’s built for FastAPI and Starlette."
      }
    ]
  },
  {
    id: "jung",
    slug: "jung",
    name: "jung",
    group: "ai",
    registry: "PyPI",
    version: "0.4.4",
    runtime: "Python 3.11+ and Git",
    registryUrl: "https://pypi.org/project/jung/",
    productLink: "/product/jung",
    tagline: "See which code came from AI, and why",
    summary: "A command-line tool that works beside Git. It links code changes to the AI conversation, plan and cost behind them.",
    install: [
      {
        label: "pip",
        code: "pip install jung"
      },
      {
        label: "uv",
        code: "uv add jung"
      },
      {
        label: "poetry",
        code: "poetry add jung"
      }
    ],
    examples: [
      {
        label: "First steps",
        filename: "Terminal",
        code: "cd my-project\njung init      # create the .jung folder\njung watch     # start watching in the background\njung log       # see recorded AI sessions\njung cost      # see token use and estimated cost\njung blame src/main.py\n\njung dashboard --open"
      }
    ],
    features: [
      {
        title: "Who wrote each line",
        text: "See whether a line came from a person or an AI agent, with a link to the conversation."
      },
      {
        title: "The full story of a change",
        text: "Read the prompt, plan and tool calls that led to it."
      },
      {
        title: "Cost by day, session or model",
        text: "Estimates are based on the tokens each session used."
      },
      {
        title: "Undo and branch",
        text: "Save checkpoints of AI changes, go back a version or try something on a branch."
      },
      {
        title: "Stored on your computer",
        text: "History is kept in a .jung folder in your project. Sharing it with a remote is optional."
      }
    ],
    commands: [
      {
        name: "jung init",
        desc: "Sets up jung in the current project."
      },
      {
        name: "jung watch",
        desc: "Starts watching for AI sessions and file changes."
      },
      {
        name: "jung stop",
        desc: "Stops watching."
      },
      {
        name: "jung status",
        desc: "Shows whether it’s running and what has changed."
      },
      {
        name: "jung log",
        desc: "Lists recorded sessions."
      },
      {
        name: "jung show <turn-id>",
        desc: "Shows one exchange with the AI in full."
      },
      {
        name: "jung diff <turn-id>",
        desc: "Shows the file changes from an exchange."
      },
      {
        name: "jung blame <file>",
        desc: "Shows who or what wrote each line."
      },
      {
        name: "jung cost",
        desc: "Adds up tokens and estimated cost."
      },
      {
        name: "jung search <query>",
        desc: "Searches past conversations."
      },
      {
        name: "jung commit",
        desc: "Saves a checkpoint of AI changes."
      },
      {
        name: "jung revert <file>",
        desc: "Puts a file or line back to an earlier version."
      },
      {
        name: "jung report",
        desc: "Creates daily, weekly or cost reports."
      },
      {
        name: "jung dashboard",
        desc: "Opens the web dashboard."
      }
    ],
    notes: [
      "Google Antigravity support is ready. Cursor support is in beta and switched off until you enable it.",
      "Matching a change to an AI session is based on timing, so it can sometimes be wrong.",
      "The .jung folder holds your AI conversations. Check what’s in it before you share a project."
    ],
    faq: [
      {
        q: "Does jung replace Git?",
        a: "No. It works beside Git and doesn’t commit to Git by itself."
      },
      {
        q: "Which AI coding tools does it support?",
        a: "Google Antigravity is supported, and Cursor support is in beta. There’s a setting for Claude Code, but the documentation doesn’t list it as finished."
      },
      {
        q: "Is it free?",
        a: "Yes. It’s published under the MIT licence."
      }
    ]
  }
];

export const allCapabilitiesList = [
  {
    category: "Core Tracking",
    count: 27,
    icon: "Activity",
    description: "Fundamental user navigation, interaction behavior, and device environment analytics.",
    items: [
      { name: "Page Views", desc: "Real-time page views and route transitions with automatic SPA detection." },
      { name: "Click Tracking", desc: "Automated event capture on buttons, links, and actionable DOM targets." },
      { name: "Rage Clicks", desc: "Flags rapid repetitive clicking (≥3 clicks within 500ms) on unresponsive elements." },
      { name: "Dead Clicks", desc: "Detects clicks on interactive-looking elements that trigger no DOM mutations or navigation." },
      { name: "Scroll Depth Funnel", desc: "Milestone beacons triggered at 25%, 50%, 75%, and 100% vertical viewport scroll." },
      { name: "Time Spent on Page", desc: "Active visible engagement time excluding background tab states." },
      { name: "Exit Intent", desc: "Mouse velocity vector tracking toward browser top bar or tab closure." },
      { name: "File Downloads", desc: "Automatic tracking of PDFs, ZIPs, APKs, and documents without manual code hooks." },
      { name: "Clipboard Copy", desc: "Captures text copying actions on documentation code snippets and key quotes." },
      { name: "Largest Contentful Paint (LCP)", desc: "Core Web Vital timing metric for primary visual rendering speed." },
      { name: "Cumulative Layout Shift (CLS)", desc: "Calculates visual layout stability score across user lifecycle." },
      { name: "Interaction to Next Paint (INP)", desc: "Measures overall responsiveness to user clicks, taps, and key presses." },
      { name: "UTM Campaign Parsing", desc: "Extracts utm_source, utm_medium, utm_campaign, and referral parameters." },
      { name: "Device & Viewport Detection", desc: "Classifies Desktop, Mobile, Tablet with exact screen width/height." },
      { name: "Browser & OS Fingerprint", desc: "Privacy-preserving user agent parsing for Chrome, Safari, Firefox, Edge, etc." }
    ]
  },
  {
    category: "Auth & Identity",
    count: 18,
    icon: "ShieldCheck",
    description: "Auditing user authentication lifecycles, role permissions, and access patterns.",
    items: [
      { name: "Login Success & Failure Rates", desc: "Tracks authentication attempts and highlights credential stuffing patterns." },
      { name: "Registration Funnel", desc: "Step-by-step completion rate from sign-up form visit to email confirmation." },
      { name: "Password Reset Audits", desc: "Logs recovery token requests and password update completions." },
      { name: "MFA / 2FA Verification", desc: "Tracks TOTP and SMS token verification time and drop-off rates." },
      { name: "OAuth Provider Distribution", desc: "Breakdown of Google, GitHub, Microsoft, and SAML identity log-ins." },
      { name: "User Pseudonym Stitching", desc: "Attaches anonymous pre-login browsing history to authenticated user profiles." },
      { name: "Role & Permission Logs", desc: "Audits administrative role changes, team privilege updates, and invite states." }
    ]
  },
  {
    category: "Session Lifecycle",
    count: 17,
    icon: "Clock",
    description: "Multi-tab synchronization, idle detection, engagement segmentation, and GDPR compliance.",
    items: [
      { name: "Active Session Concurrency", desc: "Maintains real-time heartbeat of online users across browser tabs." },
      { name: "Session Duration", desc: "Calculates total span from initial landing to final interaction." },
      { name: "Bounce Rate Calculation", desc: "Identifies single-interaction visits under 10 seconds duration." },
      { name: "Idle vs Active Time Ratio", desc: "Disaggregates periods of inactivity from true user focus." },
      { name: "Multi-Tab BroadcastChannel Sync", desc: "Synchronizes session ID and cart changes across tabs in real-time." },
      { name: "Engagement Tiers", desc: "Classifies visitors into Low, Medium, High, or Power user segments." },
      { name: "GDPR One-Click Erasure", desc: "Endpoint allowing complete purge of a user's telemetry records upon request." }
    ]
  },
  {
    category: "Heatmap & Spatial",
    count: 7,
    icon: "Flame",
    description: "Visual on-page radial heatmaps, element click density maps, and spatial interaction overlays.",
    items: [
      { name: "Live Canvas Heatmap Overlay", desc: "Renders smooth radial gradients directly over the active website DOM." },
      { name: "Element Click Leaderboard", desc: "Ranked list of top-clicked CSS selectors and button components." },
      { name: "Target Tagging & Filters", desc: "Filter click heatmaps by route, date range, or device viewport." },
      { name: "Scroll Depth Gradient", desc: "Visual color overlay illustrating the percentage of users reaching each fold." },
      { name: "Dynamic Responsive Scaling", desc: "Recalculates click coordinates accurately when elements reflow on resize." }
    ]
  },
  {
    category: "Diagnostics & Performance",
    count: 8,
    icon: "Bug",
    description: "Client-side error monitoring, network drops, and performance bottleneck diagnostics.",
    items: [
      { name: "Unhandled JS Error Logging", desc: "Captures window.onerror and unhandled promise rejections with stack traces." },
      { name: "Console Error Interception", desc: "Logs console.error events with sanitized context arguments." },
      { name: "Network Offline Detection", desc: "Monitors online/offline transitions and queues telemetry for later dispatch." },
      { name: "Slow API Request Flags", desc: "Identifies backend calls exceeding configurable latency thresholds (e.g. >1000ms)." },
      { name: "Client Memory Diagnostics", desc: "Tracks JS heap memory limits on supported browsers to spot memory leaks." }
    ]
  },
  {
    category: "Database & Admin",
    count: 7,
    icon: "Database",
    description: "SQLite WAL persistence, backup automation, zero-config migrations, and data export.",
    items: [
      { name: "SQLite Write-Ahead Logging", desc: "High-concurrency database engine supporting thousands of events/second." },
      { name: "JSON & CSV Bulk Export", desc: "Download full historical event logs for offline analysis or spreadsheet import." },
      { name: "Automatic Database Backups", desc: "Creates timestamped snapshot copies without stopping the ingestion pipeline." },
      { name: "Admin Key Token Guard", desc: "Ensures administrative endpoints are accessible only by authorized team leads." },
      { name: "Automatic Rolling Prune", desc: "Automatically trims aged events beyond the configured retention window." }
    ]
  },
  {
    category: "E-Commerce & Revenue",
    count: 8,
    icon: "ShoppingCart",
    description: "Cart funnels, conversion tracking, checkout stages, revenue metrics, and coupon analytics.",
    items: [
      { name: "Product Impression Tracking", desc: "Records whenever product cards or catalog listings enter the viewport." },
      { name: "Add / Remove from Cart", desc: "Tracks item quantities, variations, and catalog drop-offs." },
      { name: "Multi-Step Checkout Funnel", desc: "Monitors shipping address, payment method, and confirmation steps." },
      { name: "Purchase & Revenue Attribution", desc: "Calculates total order value, average cart size, and product margin trends." },
      { name: "Cart Abandonment Detection", desc: "Identifies sessions where items were added to cart but checkout was incomplete." },
      { name: "Coupon & Discount Auditing", desc: "Logs promotional voucher redemption rates and discount margin impact." }
    ]
  },
  {
    category: "A/B Testing & Feature Flags",
    count: 4,
    icon: "FlaskConical",
    description: "Experiment exposure tracking, variant conversion, and statistical confidence scoring.",
    items: [
      { name: "Variant Exposure Logging", desc: "Records which experiment variant (Control vs Test A/B) each user viewed." },
      { name: "Variant Conversion Funnel", desc: "Compares conversion rates between variations across multiple milestones." },
      { name: "Feature Flag Evaluation", desc: "Tracks client-side feature toggle checks and roll-out percentages." }
    ]
  },
  {
    category: "Feedback, NPS & CSAT",
    count: 4,
    icon: "HeartHandshake",
    description: "In-app customer sentiment surveys, Net Promoter Scores, and qualitative notes.",
    items: [
      { name: "NPS Survey Engine", desc: "Scores users from 0-10 and categorizes Promoters, Passives, and Detractors." },
      { name: "CSAT Satisfaction Ratings", desc: "Captures 1-to-5 star ratings on key task completion moments." },
      { name: "Customer Feedback Notes", desc: "Accepts free-form feedback commentary attached to session timelines." }
    ]
  },
  {
    category: "Resilience & Latency",
    count: 4,
    icon: "Zap",
    description: "IndexedDB buffer queues, backpressure handling, and latency benchmarking.",
    items: [
      { name: "Offline IndexedDB Persistence", desc: "Stores pending events in browser IndexedDB if internet connectivity is lost." },
      { name: "Buffer Overflow Backpressure", desc: "Safeguards against memory exhaustion under burst traffic by dropping low-priority pings." },
      { name: "Client API Latency Benchmarking", desc: "Measures round-trip time between client and ingestion endpoint." }
    ]
  }
];

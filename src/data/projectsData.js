// Product copy. Each entry is written from the notes in /projects.
// Keep it that way: no speeds, accuracy figures or audit claims without a source.
// "status" is shown only when the notes state one. "note" is the limits section and is required.
export const projectsData = [
  {
    id: "project-0",
    slug: "junglans-project-manager",
    seoTitle: "Junglans Project Manager: Track Your Software Projects",
    name: "Junglans Project Manager",
    category: "dev-tools",
    platform: "Desktop app",
    isMainProduct: true,
    tagline: "Keep track of every software project on your computer",
    summary: "A desktop app that lists your software projects, scans their code, logs your time and writes documentation for each one.",
    highlights: [
      "Scan a project for size, languages, duplicates and unused files",
      "Log hours and plan milestones",
      "Create project documentation with AI"
    ],
    features: [
      {
        title: "One list of all your projects",
        desc: "Store each project’s folder, category, tags, notes and links, then search and filter them."
      },
      {
        title: "Code scanning",
        desc: "See file sizes, languages and line counts, and find duplicate files or files nothing else imports."
      },
      {
        title: "Time and milestones",
        desc: "Log working hours, plan work on a timeline or Kanban board, and export a weekly report to Excel."
      },
      {
        title: "Website and GitHub checks",
        desc: "Watch whether a hosted site is up and when its certificate expires, and browse linked GitHub repositories."
      },
      {
        title: "AI documentation",
        desc: "Create a Markdown report about a project using a model on your computer or a cloud service you choose."
      }
    ],
    howItWorks: [
      {
        step: "Add a project",
        desc: "Choose its folder and fill in the details, or start from a template."
      },
      {
        step: "Scan it",
        desc: "The app reads the files and shows what the project contains."
      },
      {
        step: "Export a report",
        desc: "Save the documentation as Markdown, or the activity log as Excel."
      }
    ],
    note: "Your project list and logs are stored on your computer. If you choose a cloud AI service for reports, parts of your source code are sent to that service.",
    faq: [
      {
        q: "Does it upload my code?",
        a: "Not by default. Code leaves your computer only if you choose a cloud AI service such as Gemini or OpenRouter to write a report."
      },
      {
        q: "Do I need an account?",
        a: "No. The app has no account system. You can add your own GitHub token or AI service key if you want those features."
      },
      {
        q: "Can I use it without cloud AI?",
        a: "Yes. It can write reports with a local model through Ollama, and scanning works without AI."
      }
    ],
    seoKeywords: "project manager for developers, codebase scanner, code documentation tool, desktop project tracker",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z\"></path><path d=\"M12 11v6\"></path><path d=\"M9 14h6\"></path></svg>"
  },
  {
    id: "project-1",
    slug: "jung",
    seoTitle: "Jung: See Which Code Came From AI, and Why",
    name: "Jung AI Version Control Sidecar",
    category: "dev-tools",
    platform: "Command line, Python 3.11+",
    isMainProduct: true,
    packageLink: "/packages/jung",
    tagline: "See which code came from AI, and why",
    summary: "A command-line tool that works beside Git and links each code change to the AI conversation, plan and cost behind it.",
    highlights: [
      "See which lines came from a person or an AI agent",
      "Track tokens and cost",
      "Search past AI conversations"
    ],
    features: [
      {
        title: "Line-by-line attribution",
        desc: "Run “jung blame” on a file to see whether each line was written by a person or an AI agent."
      },
      {
        title: "The reason behind a change",
        desc: "Open a change to see the prompt, the agent’s plan and the tools it used."
      },
      {
        title: "Cost tracking",
        desc: "See token use and estimated cost by session, day or model."
      },
      {
        title: "Search and dashboard",
        desc: "Search past conversations in the terminal, or browse them in a local web dashboard."
      },
      {
        title: "Checkpoints",
        desc: "Save a snapshot of AI changes, try a separate branch, or undo a single change."
      }
    ],
    howItWorks: [
      {
        step: "Install it",
        desc: "Run “pip install jung”, then “jung init” inside your project."
      },
      {
        step: "Start watching",
        desc: "“jung watch” reads your coding assistant’s logs and notices file changes."
      },
      {
        step: "Look back",
        desc: "Use “jung log”, “jung blame” or the dashboard to see what happened."
      }
    ],
    note: "Jung is in active development. It works alongside Git and doesn’t replace it.",
    faq: [
      {
        q: "Which coding assistants does it work with?",
        a: "Google Antigravity is supported, and Cursor support is in beta. More tools can be added through adapters."
      },
      {
        q: "Where is the history stored?",
        a: "In a folder called .jung inside your project, on your own computer. Syncing to a remote is optional."
      },
      {
        q: "Does it change my Git history?",
        a: "It reads your Git state and doesn’t commit to Git on its own."
      }
    ],
    seoKeywords: "AI code attribution, AI version control, git blame AI, AI coding cost tracking",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 3v12\"></path><circle cx=\"18\" cy=\"6\" r=\"3\"></circle><circle cx=\"6\" cy=\"18\" r=\"3\"></circle><path d=\"M18 9a9 9 0 0 1-9 9\"></path><path d=\"M12 2v4\"></path></svg>"
  },
  {
    id: "project-2",
    slug: "junglans-ide",
    name: "Junglans IDE",
    category: "ai-tools",
    platform: "Desktop and web app",
    status: "Beta",
    isMainProduct: true,
    tagline: "A code editor where AI agents work with you",
    summary: "A code editor where several AI agents understand a task, break it into steps and write the code, while you approve the changes.",
    highlights: [
      "Agents plan and write code in steps",
      "Accept or reject every AI change",
      "Use local or cloud models"
    ],
    features: [
      {
        title: "Agents with separate jobs",
        desc: "One works out the request, others improve it and split it into steps, and another writes the code."
      },
      {
        title: "Finds the right files",
        desc: "The editor looks for files related to your request, so you don’t have to pick them all."
      },
      {
        title: "You stay in control",
        desc: "Approve steps before they run, then accept or reject each change after seeing the difference."
      },
      {
        title: "Editor and terminal together",
        desc: "Edit code, compare versions and run commands in the same window."
      },
      {
        title: "Local or cloud models",
        desc: "Run models on your computer with Ollama, or connect OpenAI, Anthropic, Groq or OpenRouter."
      }
    ],
    howItWorks: [
      {
        step: "Describe the task",
        desc: "Write what you want to change in plain language."
      },
      {
        step: "Review the plan",
        desc: "Check the steps before the agents start."
      },
      {
        step: "Accept the changes",
        desc: "Look at each edit and keep only what you want."
      }
    ],
    note: "Junglans IDE is in beta. Cloud fallback can be on by default, so turn it off in the settings if your code must stay on your computer.",
    faq: [
      {
        q: "Can it work with local models only?",
        a: "Yes. It runs local models through Ollama. Turn off cloud fallback in the settings to keep requests on your computer."
      },
      {
        q: "Do I need a powerful computer?",
        a: "It depends on the model. Small local models run on many modern computers, while larger ones need a good graphics card or a cloud service."
      },
      {
        q: "Will it change files without asking?",
        a: "Interactive mode asks before each step, and the code tracker lets you accept or reject what was changed."
      }
    ],
    seoKeywords: "AI code editor, AI IDE, multi-agent coding, Ollama IDE",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"16 18 22 12 16 6\"></polyline><polyline points=\"8 6 2 12 8 18\"></polyline><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"></rect></svg>"
  },
  {
    id: "project-3",
    slug: "junglans-chat",
    seoTitle: "JunglansChat: Encrypted Team Messages, Calls and Files",
    name: "JunglansChat",
    category: "productivity",
    platform: "Web app",
    isMainProduct: true,
    tagline: "Encrypted messages, calls and files for your team",
    summary: "A team chat app with encrypted messages, audio and video calls, file sharing, polls and scheduled meetings.",
    highlights: [
      "Encrypted messages and files",
      "Audio and video calls",
      "Groups, polls and meetings"
    ],
    features: [
      {
        title: "Encrypted messages",
        desc: "Messages are designed to be encrypted in the browser before they are sent."
      },
      {
        title: "Audio and video calls",
        desc: "Call a colleague from the same app you use for messages."
      },
      {
        title: "Groups and threads",
        desc: "Set up groups with invite codes, reply in threads and forward messages."
      },
      {
        title: "File sharing",
        desc: "Share files up to 50 MB. They are encrypted when stored on the server."
      },
      {
        title: "Polls and meetings",
        desc: "Ask the group a question or schedule a meeting without leaving the chat."
      }
    ],
    howItWorks: [
      {
        step: "Set up the server",
        desc: "JunglansChat runs on a server, which can be your own."
      },
      {
        step: "Invite your team",
        desc: "People create accounts and join groups with an invite code."
      },
      {
        step: "Start talking",
        desc: "Send messages, share files and make calls from the browser."
      }
    ],
    note: "If your organisation has strict security rules, ask us for the technical details and arrange your own review before using it.",
    faq: [
      {
        q: "Can we host it ourselves?",
        a: "Yes. It’s built to run on a server you control. We can talk through what that needs."
      },
      {
        q: "Do we have to install an app?",
        a: "No. It runs in a web browser."
      },
      {
        q: "Has it had an outside security audit?",
        a: "We don’t claim one. If you need an audit, we can discuss it as part of your project."
      }
    ],
    seoKeywords: "encrypted team chat, self-hosted chat, secure business messaging, team video calls",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path><path d=\"M8 11h8\"></path><path d=\"M12 7v8\"></path></svg>"
  },
  {
    id: "project-5",
    slug: "talktodb",
    name: "TalkToDB",
    category: "ai-tools",
    platform: "Web app you host",
    isMainProduct: true,
    tagline: "Ask your database a question in plain language",
    summary: "Type or speak a question and TalkToDB writes the database query, runs it and shows the answer as a table, chart and short summary.",
    highlights: [
      "Ask by typing or speaking",
      "See the SQL behind each answer",
      "Answers as tables and charts"
    ],
    features: [
      {
        title: "Questions in plain language",
        desc: "Ask something like “How many orders were placed last month?” without writing SQL."
      },
      {
        title: "Voice questions",
        desc: "Speak your question and get a short summary back."
      },
      {
        title: "Tables and charts",
        desc: "Results appear as a table, with a chart when the data suits one."
      },
      {
        title: "Read-only checks",
        desc: "Queries that try to change data are blocked, and long queries are stopped."
      },
      {
        title: "Local or cloud AI",
        desc: "Use a model on your own machine, or connect OpenAI, Anthropic or Gemini."
      }
    ],
    howItWorks: [
      {
        step: "Connect a database",
        desc: "It works with PostgreSQL, MySQL, SQL Server and SQLite."
      },
      {
        step: "Ask a question",
        desc: "TalkToDB finds the right tables and writes the query."
      },
      {
        step: "Check the answer",
        desc: "See the result and the SQL that produced it."
      }
    ],
    note: "AI can misread a question, so check the SQL before using an answer for an important decision. Always connect with a read-only database user.",
    faq: [
      {
        q: "Can it change or delete our data?",
        a: "It allows only queries that read data. We also recommend connecting with a read-only database user as a second safeguard."
      },
      {
        q: "Does our data go to an AI company?",
        a: "Not if you use a local model. If you choose a cloud model, your question and details about your tables are sent to that provider."
      },
      {
        q: "Is it always right?",
        a: "No. It can misunderstand unclear questions or table names. Showing the SQL lets someone check how the answer was reached."
      }
    ],
    seoKeywords: "talk to database, natural language SQL, text to SQL, ask database in English",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"></ellipse><path d=\"M21 12c0 1.66-4 3-9 3s-9-1.34-9-3\"></path><path d=\"M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5\"></path><path d=\"M12 12v6\"></path></svg>"
  },
  {
    id: "project-6",
    slug: "junglans-ai-notes",
    name: "Junglans AI Notes",
    category: "ai-tools",
    platform: "Mobile and web app",
    tagline: "Notes that show how your ideas connect",
    summary: "A notes app that reads what you write and draws a map of the people, projects and ideas in it.",
    highlights: [
      "Write and tag notes",
      "See ideas as a connected map",
      "AI runs through Ollama"
    ],
    features: [
      {
        title: "Simple notes",
        desc: "Write, edit, tag and delete notes, with the newest at the top."
      },
      {
        title: "A map of your ideas",
        desc: "The app finds people, projects, places and topics in your notes and shows how they relate."
      },
      {
        title: "Back to the source",
        desc: "Each item on the map points to the note it came from."
      },
      {
        title: "Your own AI model",
        desc: "It uses an open model through Ollama instead of sending notes to a public AI service."
      }
    ],
    howItWorks: [
      {
        step: "Write notes",
        desc: "Add them as you normally would."
      },
      {
        step: "Build the map",
        desc: "AI reads your notes in the background and finds the connections."
      },
      {
        step: "Explore",
        desc: "Zoom around the map and open the related notes."
      }
    ],
    note: "The app needs a server to store notes and run the AI model. It doesn’t work fully offline.",
    faq: [
      {
        q: "Do I have to tag my notes for the map to work?",
        a: "No. The AI finds names and topics in the text. Tags are optional."
      },
      {
        q: "Where are my notes stored?",
        a: "In the database on the server the app is connected to. That can be a server you control."
      },
      {
        q: "Can the AI get connections wrong?",
        a: "Yes. You can edit your notes and build the map again."
      }
    ],
    seoKeywords: "AI notes app, knowledge graph notes, second brain app, mind map from notes",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"6\" r=\"3\"></circle><circle cx=\"18\" cy=\"6\" r=\"3\"></circle><circle cx=\"12\" cy=\"18\" r=\"3\"></circle><line x1=\"8.5\" y1=\"7.5\" x2=\"15.5\" y2=\"7.5\"></line><line x1=\"7.5\" y1=\"8.5\" x2=\"10.5\" y2=\"15.5\"></line><line x1=\"16.5\" y1=\"8.5\" x2=\"13.5\" y2=\"15.5\"></line></svg>"
  },
  {
    id: "project-7",
    slug: "junglans-expense-tracker",
    seoTitle: "Junglans Expense Tracker: Track Spending From Bank SMS",
    name: "Junglans Expense Tracker",
    category: "finance",
    platform: "Android and iOS app",
    tagline: "Track spending from your bank messages",
    summary: "A mobile app that reads bank SMS messages on Android, records each transaction and shows where your money goes.",
    highlights: [
      "Adds transactions from bank SMS on Android",
      "Budgets with warnings",
      "PIN and fingerprint lock"
    ],
    features: [
      {
        title: "Fewer manual entries",
        desc: "On Android, the app can read bank messages and turn them into transactions."
      },
      {
        title: "Budgets",
        desc: "Set a limit for each category and get a warning at 80% and 100%."
      },
      {
        title: "Clear charts",
        desc: "See spending by week, month or year, and by category."
      },
      {
        title: "App lock",
        desc: "Protect the app with a PIN or your phone’s fingerprint or face unlock."
      },
      {
        title: "Export",
        desc: "Download your records as CSV or JSON."
      }
    ],
    howItWorks: [
      {
        step: "Create an account",
        desc: "Sign in and set a PIN."
      },
      {
        step: "Add transactions",
        desc: "Allow SMS access on Android, or enter them yourself."
      },
      {
        step: "Review your spending",
        desc: "Check charts and budgets as the month goes on."
      }
    ],
    note: "Bank message reading needs your permission and works only on Android. Transactions are sent to the app’s server to be processed and stored with encryption.",
    faq: [
      {
        q: "Does it connect to my bank account?",
        a: "No. It reads transaction messages on your phone and never asks for your bank login."
      },
      {
        q: "Does message reading work on iPhone?",
        a: "No. iOS doesn’t let apps read SMS messages, so you add transactions by hand."
      },
      {
        q: "Which currencies can I use?",
        a: "Rupees, US dollars, euros, pounds, yen, and Canadian and Australian dollars."
      }
    ],
    seoKeywords: "expense tracker India, bank SMS expense tracker, budget app Android",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"></path><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"16\"></line><line x1=\"8\" y1=\"12\" x2=\"16\" y2=\"12\"></line></svg>"
  },
  {
    id: "project-8",
    slug: "junglans-leads",
    seoTitle: "Junglans Leads: Turn a Spreadsheet Into a Call List",
    name: "Junglans Leads",
    category: "finance",
    platform: "Mobile app",
    tagline: "Turn a spreadsheet of leads into a call list",
    summary: "A mobile app for sales teams. Import leads from Excel, call them, record what happened and export the list again, all without internet.",
    highlights: [
      "Import Excel and CSV files",
      "Tap to call and record the result",
      "Works offline"
    ],
    features: [
      {
        title: "Spreadsheet import",
        desc: "Choose an Excel or CSV file and match its columns to name, phone and other details."
      },
      {
        title: "Tap to call",
        desc: "Call a lead straight from the list."
      },
      {
        title: "Clear statuses",
        desc: "Mark leads as not called, called, interested, not interested or follow up."
      },
      {
        title: "Notes and history",
        desc: "See every call, note and status change for a lead."
      },
      {
        title: "Export and backup",
        desc: "Save the updated list to Excel, or move a full backup to another phone."
      }
    ],
    howItWorks: [
      {
        step: "Import your list",
        desc: "Pick the file and match the columns."
      },
      {
        step: "Work through it",
        desc: "Call, update the status and add notes."
      },
      {
        step: "Export the results",
        desc: "Send the updated Excel file to your manager or team."
      }
    ],
    note: "Leads are stored on one phone and don’t sync between team members. Follow-up reminders need extra setup.",
    faq: [
      {
        q: "Does it need the internet?",
        a: "No. Leads, notes and history are stored on the phone."
      },
      {
        q: "Can several people share one list?",
        a: "Not live. You can pass on an Excel export or a backup file. If you need live sharing, we can discuss building it."
      },
      {
        q: "What if I change phones?",
        a: "Export a backup from the old phone and restore it on the new one."
      }
    ],
    seoKeywords: "offline CRM app, lead management app, Excel lead import, sales calling app",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\"></path><circle cx=\"8.5\" cy=\"7\" r=\"4\"></circle><polyline points=\"17 11 19 13 23 9\"></polyline></svg>"
  },
  {
    id: "project-9",
    slug: "junglans-focus-calendar",
    seoTitle: "Junglans Focus Calendar: Calendar, Tasks and Timer",
    name: "Junglans Focus Calendar",
    category: "productivity",
    platform: "Mobile app",
    status: "In development",
    tagline: "Your calendar, tasks and focus timer together",
    summary: "A mobile app that puts your events, a task board and a focus timer in one place and stores them on your device.",
    highlights: [
      "Month and day calendar",
      "Task board with subtasks",
      "Focus timer and streaks"
    ],
    features: [
      {
        title: "Calendar",
        desc: "See your month or day, add events and set reminders. Indian holidays are included up to 2026."
      },
      {
        title: "Task board",
        desc: "Move tasks between To Do, In Progress and Done, with priorities and subtasks."
      },
      {
        title: "Focus timer",
        desc: "Start a timer from a task and work until it ends."
      },
      {
        title: "Streaks",
        desc: "Build a streak by finishing focus sessions and daily habits."
      },
      {
        title: "Quick scheduling",
        desc: "Turn a task into a calendar event at the start of the next hour with one tap."
      }
    ],
    howItWorks: [
      {
        step: "Add your tasks",
        desc: "Give each one a priority and a time estimate."
      },
      {
        step: "Put them on the calendar",
        desc: "Schedule a task or add an event."
      },
      {
        step: "Focus",
        desc: "Start the timer and mark the task done."
      }
    ],
    note: "This app is still in development. Repeating events aren’t available yet.",
    faq: [
      {
        q: "Do I need an account?",
        a: "No. Events and tasks are stored on your device."
      },
      {
        q: "Does it sync with Google Calendar?",
        a: "No, not at the moment."
      },
      {
        q: "How long is a focus session?",
        a: "It uses the task’s time estimate, or 25 minutes if you haven’t set one."
      }
    ],
    seoKeywords: "focus calendar app, pomodoro calendar, kanban calendar app",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"></rect><line x1=\"16\" y1=\"2\" x2=\"16\" y2=\"6\"></line><line x1=\"8\" y1=\"2\" x2=\"8\" y2=\"6\"></line><line x1=\"3\" y1=\"10\" x2=\"21\" y2=\"10\"></line><circle cx=\"12\" cy=\"15\" r=\"2\"></circle></svg>"
  },
  {
    id: "project-10",
    slug: "botforge",
    name: "BotForge",
    category: "ai-tools",
    platform: "Web app",
    tagline: "Build a chatbot for your website without code",
    summary: "A web tool for designing a chatbot by dragging steps onto a canvas, adding your company’s information and placing it on your website.",
    highlights: [
      "Drag-and-drop conversation builder",
      "Answers based on your information",
      "Add it with one line of code"
    ],
    features: [
      {
        title: "Visual builder",
        desc: "Drag greetings, questions, conditions and AI replies onto a canvas and connect them."
      },
      {
        title: "Your own knowledge",
        desc: "Add questions and answers yourself, or import text from your website."
      },
      {
        title: "Your branding",
        desc: "Set the name, logo, colour and tone of the bot."
      },
      {
        title: "Collect details",
        desc: "Ask visitors for a name, email or phone number during the chat."
      },
      {
        title: "Work as a team",
        desc: "Invite colleagues with different levels of access and read past conversations."
      }
    ],
    howItWorks: [
      {
        step: "Design the chat",
        desc: "Set out what the bot says and asks."
      },
      {
        step: "Add your information",
        desc: "Enter answers or import them from your website."
      },
      {
        step: "Put it on your site",
        desc: "Paste one line of code into your web page."
      }
    ],
    note: "BotForge works on websites. WhatsApp, Telegram and usage analytics are planned but not available yet.",
    faq: [
      {
        q: "Do I need to know how to code?",
        a: "Not to build the bot. You, or whoever manages your website, will need to paste one line of code into the site."
      },
      {
        q: "Which AI does it use?",
        a: "You can connect Anthropic’s Claude or OpenAI. Their usage charges apply."
      },
      {
        q: "Can a person take over a chat?",
        a: "Not live at the moment. The bot can collect contact details so that your team can follow up."
      }
    ],
    seoKeywords: "no-code chatbot builder, website chatbot, AI chatbot for business",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"10\" rx=\"2\"></rect><circle cx=\"12\" cy=\"5\" r=\"2\"></circle><path d=\"M12 7v4\"></path><line x1=\"8\" y1=\"15\" x2=\"8.01\" y2=\"15\"></line><line x1=\"16\" y1=\"15\" x2=\"16.01\" y2=\"15\"></line></svg>"
  },
  {
    id: "project-11",
    slug: "junglans-offline-expense-tracker",
    seoTitle: "Junglans Offline Expense Tracker: No Account Needed",
    name: "Junglans Offline Expense Tracker",
    category: "finance",
    platform: "Android and iOS app",
    tagline: "Private expense tracking with no account",
    summary: "A simple expense app that works fully offline. There’s no login or cloud, and everything stays on your phone.",
    highlights: [
      "No account or internet needed",
      "Price × quantity entries",
      "Month, year and lifetime totals"
    ],
    features: [
      {
        title: "Quick entries",
        desc: "Add an amount and a note in a few taps."
      },
      {
        title: "Quantity mode",
        desc: "Enter a unit price and quantity, such as litres of petrol, and the app works out the total."
      },
      {
        title: "Your own categories",
        desc: "Start with nine categories and add more with your choice of icon and colour."
      },
      {
        title: "Calendar and history",
        desc: "Tap a day to see what you spent, or filter the full list."
      },
      {
        title: "Totals and charts",
        desc: "Compare categories by month, by year or across all time."
      }
    ],
    howItWorks: [
      {
        step: "Pick a category",
        desc: "Choose one or create your own."
      },
      {
        step: "Enter the expense",
        desc: "Type an amount, or a price and quantity."
      },
      {
        step: "See your totals",
        desc: "Open the dashboard to check your spending."
      }
    ],
    note: "Your data exists only on your phone. If you lose the phone or delete the app, the records may be lost.",
    faq: [
      {
        q: "Is any data sent online?",
        a: "No. The app has no server, login or cloud sync."
      },
      {
        q: "How is this different from Junglans Expense Tracker?",
        a: "This one is manual and fully offline. Junglans Expense Tracker can read bank messages on Android and uses an account and server."
      },
      {
        q: "Can I delete a category that has expenses?",
        a: "Yes. You choose whether to move its expenses to “Other” or delete them."
      }
    ],
    seoKeywords: "offline expense tracker, private expense app, expense app no login",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"3\"></rect><line x1=\"2\" y1=\"10\" x2=\"22\" y2=\"10\"></line><circle cx=\"6\" cy=\"15\" r=\"1.5\"></circle></svg>"
  },
  {
    id: "project-12",
    slug: "junglasncode",
    name: "JunglasNCode",
    category: "dev-tools",
    platform: "Runs in the browser",
    liveUrl: "https://jungcode.junglans.in/",
    image: "jungcode",
    tagline: "Watch your code run, one line at a time",
    summary: "A browser tool that runs code step by step and shows the variables, call stack, output and estimated complexity as it goes.",
    highlights: [
      "Step forwards and backwards",
      "See variables and the call stack",
      "Seven programming languages"
    ],
    features: [
      {
        title: "Step through code",
        desc: "Run a program line by line, go back a step or jump to any point."
      },
      {
        title: "See what changes",
        desc: "Watch variables update and functions join and leave the call stack."
      },
      {
        title: "Breakpoints",
        desc: "Click beside a line to pause there."
      },
      {
        title: "Complexity estimate",
        desc: "See an estimate of how time and memory grow with the size of the input."
      },
      {
        title: "Memory view",
        desc: "See lists and arrays drawn as blocks."
      }
    ],
    howItWorks: [
      {
        step: "Paste your code",
        desc: "Or start from one of the examples."
      },
      {
        step: "Press Run",
        desc: "The tool records every step."
      },
      {
        step: "Move through it",
        desc: "Step, scrub or play at the speed you like."
      }
    ],
    note: "JavaScript and Python are traced directly. C, C++, Java, Go and Rust are translated to JavaScript first, so some programs in those languages won’t run.",
    faq: [
      {
        q: "Who is it for?",
        a: "Students, teachers and anyone preparing for coding interviews."
      },
      {
        q: "Do I need to install anything?",
        a: "No. It runs in your browser, but you need an internet connection to load it."
      },
      {
        q: "Is the complexity result exact?",
        a: "No. It’s an estimate based on the loops and recursion in the code."
      }
    ],
    seoKeywords: "code visualizer, step through code online, algorithm visualizer, call stack visualizer",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"5 3 19 12 5 21 5 3\"></polygon><line x1=\"19\" y1=\"5\" x2=\"19\" y2=\"19\"></line></svg>"
  },
  {
    id: "project-13",
    slug: "cinematic-ai-engine",
    name: "Cinematic AI Engine",
    category: "ai-tools",
    platform: "Command line, Python",
    tagline: "Find the best still frames in a video",
    summary: "A command-line tool that scores the frames in a video for sharpness, faces, lighting and composition, then saves the best ones as images.",
    highlights: [
      "Scores frames on many qualities",
      "Removes near-identical shots",
      "Saves the best as JPG"
    ],
    features: [
      {
        title: "Frame scoring",
        desc: "Each frame it samples is judged on faces, composition, sharpness, lighting, motion and more."
      },
      {
        title: "No near-duplicates",
        desc: "Similar shots are removed, and the picks are spread across the video."
      },
      {
        title: "Text filter",
        desc: "It can skip frames covered with overlays such as “Subscribe”."
      },
      {
        title: "Final touch-up",
        desc: "Chosen frames get a light enhancement, which you can turn off."
      },
      {
        title: "A report for every pick",
        desc: "A JSON file records the scores behind each selected frame."
      }
    ],
    howItWorks: [
      {
        step: "Point it at a video",
        desc: "Say how many images you want."
      },
      {
        step: "Let it score",
        desc: "It works through the video in batches."
      },
      {
        step: "Pick your favourite",
        desc: "Open the output folder, ranked from best to worst."
      }
    ],
    note: "It runs on an ordinary processor, but a graphics card makes it faster. Some features need extra Python packages.",
    faq: [
      {
        q: "What can I use the images for?",
        a: "Video thumbnails, social media covers and stills."
      },
      {
        q: "Is there an app with buttons?",
        a: "No. It’s used from the command line or from Python code."
      },
      {
        q: "Can I change what counts as a good frame?",
        a: "Yes. You can adjust the settings in a configuration file."
      }
    ],
    seoKeywords: "best frame from video, video thumbnail extractor, AI frame selector",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"2.18\" ry=\"2.18\"></rect><line x1=\"7\" y1=\"2\" x2=\"7\" y2=\"22\"></line><line x1=\"17\" y1=\"2\" x2=\"17\" y2=\"22\"></line><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"></line></svg>"
  },
  {
    id: "project-14",
    slug: "automated-video-generator",
    seoTitle: "Automated Video Generator: Daily Tamil Teaching Videos",
    name: "Automated Video Generator",
    category: "ai-tools",
    platform: "Server tool with Telegram control",
    tagline: "Daily Tamil teaching videos, approved by you",
    summary: "A tool that writes, voices and edits short Tamil videos about civil engineering, then waits for your approval before uploading them to YouTube.",
    highlights: [
      "Tamil script and voice",
      "Wide and vertical versions",
      "Nothing uploads without approval"
    ],
    features: [
      {
        title: "Script and pictures",
        desc: "AI writes a short Tamil script and finds or creates an image for each scene."
      },
      {
        title: "Tamil narration",
        desc: "A computer voice reads the script."
      },
      {
        title: "Editing",
        desc: "Subtitles, movement, transitions and your logo are added automatically."
      },
      {
        title: "Two formats",
        desc: "It makes a wide video for YouTube and a vertical one for Shorts."
      },
      {
        title: "Approval in Telegram",
        desc: "Approve the video, edit its description or ask for a new version from your phone."
      }
    ],
    howItWorks: [
      {
        step: "Add topics",
        desc: "Give it a list. It avoids repeating them."
      },
      {
        step: "Review the video",
        desc: "It arrives in Telegram when it’s ready."
      },
      {
        step: "Approve the upload",
        desc: "It goes to YouTube only after you agree."
      }
    ],
    note: "It was built for Tamil civil engineering lessons, so another subject or language needs changes. It uses outside AI, image and voice services, which may charge.",
    faq: [
      {
        q: "Can it make videos in other languages?",
        a: "Not as it stands. We can discuss adapting it to your language and subject."
      },
      {
        q: "Can it publish by mistake?",
        a: "The main version waits for a person to approve each video."
      },
      {
        q: "Are the facts always right?",
        a: "No. AI can make mistakes, so someone who knows the subject should check each video."
      }
    ],
    seoKeywords: "Tamil video generator, AI educational video, YouTube automation Tamil",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M23 7l-7 5 7 5V7z\"></path><rect x=\"1\" y=\"5\" width=\"15\" height=\"14\" rx=\"2\" ry=\"2\"></rect></svg>"
  },
  {
    id: "project-15",
    slug: "junglans-arcade",
    name: "Junglans Arcade",
    category: "leisure",
    platform: "Mobile app",
    tagline: "Classic games that work offline",
    summary: "A mobile collection of familiar games, including 2048, Sudoku, chess, Ludo and tic-tac-toe. No internet needed.",
    highlights: [
      "Several classic games in one app",
      "Play alone or share one phone",
      "No internet needed"
    ],
    features: [
      {
        title: "Puzzle games",
        desc: "Play 2048, Sudoku and a falling-block game."
      },
      {
        title: "Board games",
        desc: "Play chess, Ludo and tic-tac-toe."
      },
      {
        title: "Two or more players",
        desc: "Pass the phone around. Ludo takes up to four players."
      },
      {
        title: "High scores",
        desc: "Keep your best results in the puzzle games."
      }
    ],
    howItWorks: [
      {
        step: "Pick a game",
        desc: "They’re all on the home screen."
      },
      {
        step: "Choose how to play",
        desc: "Some games let you play the computer or a friend."
      },
      {
        step: "Beat your best",
        desc: "High scores are saved on your phone."
      }
    ],
    note: "The computer player is simple: in chess it makes random moves. It suits children and beginners, not experienced players.",
    faq: [
      {
        q: "Can I play online with friends?",
        a: "No. Players share the same phone."
      },
      {
        q: "Does it need an account?",
        a: "No. High scores stay on your phone."
      },
      {
        q: "Is the chess computer hard to beat?",
        a: "No. It moves at random, so it’s best for learning how the pieces move."
      }
    ],
    seoKeywords: "offline games app, offline Ludo, Sudoku offline, 2048 offline",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"6\" y1=\"12\" x2=\"10\" y2=\"12\"></line><line x1=\"8\" y1=\"10\" x2=\"8\" y2=\"14\"></line><circle cx=\"15\" cy=\"13\" r=\"1\"></circle><circle cx=\"18\" cy=\"11\" r=\"1\"></circle><rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"6\"></rect></svg>"
  },
  {
    id: "project-16",
    slug: "junglans-secure-notes",
    seoTitle: "Junglans Secure Notes: Offline Notes With a Lock",
    name: "Junglans Secure Notes",
    category: "productivity",
    platform: "Android and iOS app",
    status: "In development",
    tagline: "Offline notes with a lock for the private ones",
    summary: "A notes app that works offline, keeps earlier versions and hides chosen notes behind your fingerprint, face or password.",
    highlights: [
      "Works offline",
      "Lock hidden notes",
      "Keeps earlier versions"
    ],
    features: [
      {
        title: "Two ways to write",
        desc: "Use a formatted editor or Markdown."
      },
      {
        title: "Hidden notes",
        desc: "Keep private notes out of the main list and open them with your fingerprint, face or password."
      },
      {
        title: "Earlier versions",
        desc: "Each update keeps a copy of the previous text."
      },
      {
        title: "Search and folders",
        desc: "Search the text of your notes and sort them with folders and tags."
      },
      {
        title: "Automatic saving",
        desc: "Changes are saved shortly after you stop typing."
      }
    ],
    howItWorks: [
      {
        step: "Write a note",
        desc: "It saves on your phone as you go."
      },
      {
        step: "Organise it",
        desc: "Add a folder, tag or colour, or pin it to the top."
      },
      {
        step: "Hide it if you need to",
        desc: "Hidden notes stay behind the lock."
      }
    ],
    note: "This app is still in development. The lock hides notes inside the app, but the notes database isn’t encrypted yet, so don’t store passwords or highly sensitive information in it.",
    faq: [
      {
        q: "Are my notes encrypted?",
        a: "Not yet. Database encryption is planned but isn’t switched on in the current version."
      },
      {
        q: "Do my notes sync to other devices?",
        a: "No. They stay on your phone."
      },
      {
        q: "Can I get back an older version?",
        a: "The app keeps a copy of the earlier text each time a note is updated."
      }
    ],
    seoKeywords: "offline notes app, notes with fingerprint lock, markdown notes app",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 11c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2s2-.9 2-2v-2c0-1.1-.9-2-2-2z\"></path><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></path><rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"></rect></svg>"
  },
  {
    id: "project-17",
    slug: "stock-video-intelligence",
    seoTitle: "Stock Video Intelligence: Market Data Into Video",
    name: "Stock Video Intelligence",
    category: "ai-tools",
    platform: "Command line, Python",
    status: "Research project",
    tagline: "An experiment in turning market data into video",
    summary: "A research project that combines news, price history and economic data into a stock outlook and presents it as an animated video.",
    highlights: [
      "Combines news and price data",
      "Looks 1, 5 and 21 days ahead",
      "Creates wide and vertical videos"
    ],
    features: [
      {
        title: "Several data sources",
        desc: "It gathers news, social posts, prices and economic figures."
      },
      {
        title: "Reads the mood of the news",
        desc: "A language model rates whether coverage is positive, negative or neutral."
      },
      {
        title: "Three time frames",
        desc: "It estimates direction for one day, five days and 21 days ahead."
      },
      {
        title: "Testing on past data",
        desc: "It can compare its earlier estimates with what happened next."
      },
      {
        title: "Video reports",
        desc: "Results become an animated video in wide or vertical format."
      }
    ],
    howItWorks: [
      {
        step: "Choose stocks",
        desc: "Enter the symbols you want to study."
      },
      {
        step: "Run the analysis",
        desc: "It collects the data and makes an estimate."
      },
      {
        step: "Create the video",
        desc: "It turns the results into a short report."
      }
    ],
    note: "This is a research experiment, not financial advice. Its estimates can be wrong, so don’t use them to trade real money.",
    faq: [
      {
        q: "How accurate is it?",
        a: "We don’t publish an accuracy figure. Markets are hard to predict, and good results on past data don’t mean future success."
      },
      {
        q: "Can I use it to trade?",
        a: "No. It isn’t built or approved as a trading or advice service."
      },
      {
        q: "What is it useful for?",
        a: "Learning how market data and AI models can be combined, and how to produce data videos automatically."
      }
    ],
    seoKeywords: "stock data video, market sentiment research, AI stock research project",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"18\" y1=\"20\" x2=\"18\" y2=\"10\"></line><line x1=\"12\" y1=\"20\" x2=\"12\" y2=\"4\"></line><line x1=\"6\" y1=\"20\" x2=\"6\" y2=\"14\"></line><path d=\"M3 3l18 18\"></path></svg>"
  },
  {
    id: "project-18",
    slug: "junglans-ml-visualizer",
    name: "Junglans ML Visualizer",
    category: "ai-tools",
    platform: "Runs in the browser",
    liveUrl: "https://jungvis.junglans.in/",
    image: "jungvis",
    tagline: "See how machine learning works",
    summary: "A browser lab where you can watch 22 machine learning algorithms learn, change their settings and compare the results.",
    highlights: [
      "22 algorithms to explore",
      "Change settings as they learn",
      "Compare two setups side by side"
    ],
    features: [
      {
        title: "Watch models learn",
        desc: "See the result change at each step instead of only at the end."
      },
      {
        title: "Change the settings",
        desc: "Move a slider and see how it affects learning."
      },
      {
        title: "Compare two setups",
        desc: "Run two versions side by side."
      },
      {
        title: "Use your own data",
        desc: "Upload a CSV file or start with sample data."
      },
      {
        title: "Save a picture",
        desc: "Export the chart as a PNG image."
      }
    ],
    howItWorks: [
      {
        step: "Choose an algorithm",
        desc: "Pick from classification, regression, clustering and more."
      },
      {
        step: "Press play",
        desc: "Watch it learn, or go one step at a time."
      },
      {
        step: "Experiment",
        desc: "Change the settings or data and run it again."
      }
    ],
    note: "It’s made for learning. It works best with a few hundred data points and isn’t meant for training models for real use.",
    faq: [
      {
        q: "Do I need to install anything?",
        a: "No. It runs in your browser."
      },
      {
        q: "Is my uploaded data sent to a server?",
        a: "No. The calculations happen in your browser."
      },
      {
        q: "Do I need to know maths or coding?",
        a: "No. You can learn a lot by changing the settings and watching what happens."
      }
    ],
    seoKeywords: "machine learning visualizer, learn machine learning, KNN visualization, ML algorithms interactive",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"></circle><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z\"></path></svg>"
  },
  {
    id: "project-19",
    slug: "junglans-anonymous-chat",
    name: "Junglans Anonymous Chat",
    category: "leisure",
    platform: "Telegram bot, 18+",
    tagline: "Meet someone new on Telegram",
    summary: "A Telegram bot that matches adults for one-to-one chats without showing their Telegram names, with tools to report, block or leave.",
    highlights: [
      "Chat inside Telegram",
      "Skip, block or report at any time",
      "Free, with paid plans"
    ],
    features: [
      {
        title: "Matching",
        desc: "Ask for a partner, and set preferences such as age range and language."
      },
      {
        title: "Text, photos and voice",
        desc: "Send messages, photos, voice notes and stickers through the bot."
      },
      {
        title: "Leave whenever you like",
        desc: "Move to the next person or end the chat with one command."
      },
      {
        title: "Safety tools",
        desc: "Block or report someone, or use the SOS command. Links and phone numbers are filtered."
      }
    ],
    howItWorks: [
      {
        step: "Set up a profile",
        desc: "Confirm that you’re 18 or over and add your interests."
      },
      {
        step: "Find a partner",
        desc: "Send the find command and wait for a match."
      },
      {
        step: "Chat or move on",
        desc: "Keep talking, skip or stop."
      }
    ],
    note: "When nobody is available, an automated chatbot may reply instead of a real person. Chats pass through Telegram and our server, so they aren’t end-to-end encrypted. Don’t share personal details.",
    faq: [
      {
        q: "Am I always talking to a real person?",
        a: "No. When there aren’t enough people online, an automated chatbot can reply until a real match is found."
      },
      {
        q: "Is it completely anonymous?",
        a: "Your chat partner doesn’t see your Telegram name, but the service keeps the profile details you enter."
      },
      {
        q: "What does it cost?",
        a: "There’s a free plan with a daily limit on skips. Paid plans remove the limit and add extras."
      }
    ],
    seoKeywords: "Telegram chat bot, anonymous chat Telegram, stranger chat bot",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"></path></svg>"
  },
  {
    id: "project-20",
    slug: "pollachi-express",
    seoTitle: "Pollachi Express: Food Ordering and Delivery App",
    name: "Pollachi Express",
    category: "finance",
    platform: "Mobile app with admin and rider views",
    tagline: "Food ordering and delivery for a local business",
    summary: "A food ordering system designed for Pollachi, with one app for customers, the business and delivery riders.",
    highlights: [
      "Views for customers, staff and riders",
      "Live order updates",
      "Discounts and reviews"
    ],
    features: [
      {
        title: "Ordering",
        desc: "Customers browse the menu, save favourites and place an order."
      },
      {
        title: "Live updates",
        desc: "The order status changes on screen as the business and rider update it."
      },
      {
        title: "Order management",
        desc: "Staff confirm orders, manage stock and assign riders."
      },
      {
        title: "Rider view",
        desc: "Riders see the deliveries assigned to them and update each one."
      },
      {
        title: "Offers and fees",
        desc: "Set discounts, delivery fees and platform fees. The server works out the final price."
      }
    ],
    howItWorks: [
      {
        step: "A customer orders",
        desc: "The business sees it straight away."
      },
      {
        step: "Staff prepare it",
        desc: "They confirm the order and assign a rider."
      },
      {
        step: "The rider delivers",
        desc: "The customer gets updates until it arrives."
      }
    ],
    note: "It was designed for a single town. We can adapt the menu, branding, fees and languages for another business.",
    faq: [
      {
        q: "Can we have a version for our restaurant?",
        a: "Yes. Tell us about your menu, delivery area and current ordering process, and we’ll discuss what to change."
      },
      {
        q: "Does it work on Android and iPhone?",
        a: "It’s built from one codebase that supports both."
      },
      {
        q: "Can customers pay online?",
        a: "Payment options depend on the business. We’d agree the right method with you as part of the setup."
      }
    ],
    seoKeywords: "food delivery app development, restaurant ordering app, Pollachi food delivery",
    iconSvg: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1 3h15v13H1z\"></path><path d=\"M16 8h4l3 3v5h-7V8z\"></path><circle cx=\"5.5\" cy=\"18.5\" r=\"2.5\"></circle><circle cx=\"18.5\" cy=\"18.5\" r=\"2.5\"></circle></svg>"
  }
];

export const chapters = [
  {
    id: "work-map",
    label: "Work Map",
    title: "See what’s on track across the company.",
    note: "The next few weeks",
    image: {
      src: "schedule",
      mobile: "mobile-map",
      alt: "The company Work Map with goals, projects and pinned KPIs",
      crop: [2720, 1532],
      mobileCrop: [810, 1640]
    },
    points: [
      {
        name: "Get the big picture",
        description: "See goals, projects, owners, and next steps in one table. Expand a goal to see the projects behind it."
      },
      {
        name: "Pin three KPIs",
        description: "Keep your most important numbers in view while you review the work. Each team can choose its own three."
      },
      {
        name: "Switch to a timeline",
        description: "See overlapping deadlines and upcoming milestones. Filter the map by team or status to focus the conversation."
      }
    ]
  },
  {
    id: "goals",
    label: "Goals & OKRs",
    title: "Make success measurable.",
    image: {
      src: "target",
      mobile: "mobile-goal",
      alt: "Goal overview showing the retention target, checklist, and linked projects",
      crop: [768, 611],
      mobileCrop: [344, 847]
    },
    points: [
      {
        name: "Set a target",
        description: "Give each key result a starting value, a target, and a deadline. Update it at check-in time or link it to a KPI."
      },
      {
        name: "Break down a goal",
        description: "Use a checklist or subgoals to break down a big objective. If a project supports it, link it to see both in one place."
      },
      {
        name: "Review progress",
        description: "A champion posts updates and a reviewer responds. The latest check-in stays on the goal page."
      }
    ]
  },
  {
    id: "projects",
    label: "Projects",
    title: "Plan the work and see it through.",
    note: "Inside the onboarding project",
    image: {
      src: "board",
      mobile: "mobile-tasks",
      alt: "Tasks organized by status for the client onboarding project",
      crop: [2560, 1580],
      mobileCrop: [810, 1496]
    },
    points: [
      {
        name: "Milestones and owners",
        description: "Give a project a champion and reviewer. Set milestones and due dates, then assign tasks to contributors."
      },
      {
        name: "Lists, boards, and calendars",
        description: "Group tasks by milestone, drag work between statuses, or look at due dates on a calendar."
      },
      {
        name: "Reusable templates",
        description: "Save a project as a template. Give the next team a head start with milestones and tasks already laid out."
      }
    ]
  },
  {
    id: "kpis",
    label: "KPIs",
    title: "Keep your numbers current.",
    image: {
      src: "metrics",
      mobile: "mobile-kpi",
      alt: "KPI values and trends for Northstar Digital",
      crop: [2400, 1100],
      mobileCrop: [810, 1550]
    },
    points: [
      {
        name: "Assign a champion",
        description: "Choose who updates each KPI and how often. Weekly and monthly updates appear in their Review list when due."
      },
      {
        name: "Explain a change",
        description: "Record a value, annotate the chart, and discuss a surprising result with your team."
      },
      {
        name: "Connect a KPI to a goal",
        description: "Link a KPI to a goal target. When Daniel records 89% retention, his team can see how close they are to 95%."
      }
    ]
  },
  {
    id: "reviews",
    label: "Reviews",
    title: "See what needs your attention.",
    image: {
      src: "mobile-review",
      mobile: "mobile-review",
      alt: "Two check-ins awaiting review",
      crop: [365, 266, 365, 0, 47],
      mobileCrop: [344, 251, 344, 0, 45]
    },
    points: [
      {
        name: "A personal review list",
        description: "See which updates need a response alongside upcoming tasks, milestones, and KPI readings."
      },
      {
        name: "Weekly check-ins",
        description: "Operately asks project leads what changed, what’s on track, and where they need help."
      },
      {
        image: {
          src: "check",
          mobile: "mobile-check",
          alt: "Anna’s weekly check-in ready for acknowledgment",
          crop: [742, 588, 928, 93, 55],
          mobileCrop: [344, 558]
        },
        name: "Follow up in context",
        description: "Acknowledge an update or ask a question. The answer stays with the check-in."
      }
    ]
  },
  {
    id: "team-spaces",
    label: "Team spaces",
    title: "Give every team a home.",
    note: "Meet Client Services",
    image: {
      src: "space",
      mobile: "mobile-team",
      alt: "The Client Services team space with members and enabled tools",
      crop: [2300, 1370],
      mobileCrop: [344, 558]
    },
    points: [
      {
        name: "Organize by team",
        description: "Create spaces for departments, locations, or cross-functional teams. Give each space a mission and a manager."
      },
      {
        name: "Choose the tools",
        description: "Choose which tools each team uses, from project boards and goal tracking to discussions, documents, and KPIs."
      },
      {
        name: "Stay connected",
        description: "Team goals and projects also appear on the company Work Map, subject to each person’s access."
      }
    ]
  },
  {
    id: "docs",
    label: "Docs & discussions",
    title: "Keep decisions close to the work.",
    image: {
      src: "discussion",
      mobile: "mobile-thread",
      alt: "A team discussion about the client kickoff",
      crop: [562, 407, 801, 119, 81],
      mobileCrop: [344, 638]
    },
    points: [
      {
        name: "Discussions",
        description: "Start a conversation in a team space, goal, or project. Choose who to notify and keep replies together."
      },
      {
        image: {
          src: "doc",
          mobile: "mobile-doc",
          alt: "Client kickoff guide in the project’s documents",
          crop: [562, 408, 854, 124, 88],
          mobileCrop: [810, 1340]
        },
        name: "Documents and files",
        description: "Write a guide, invite inline feedback, and look back at older versions. Store files and links with their project."
      }
    ]
  },
  {
    id: "access",
    label: "Access",
    title: "Choose who can see and edit work.",
    image: {
      src: "access",
      mobile: "mobile-access",
      alt: "Team access settings with managers, members, and individual permissions",
      crop: [758, 519, 1014, 130, 128],
      mobileCrop: [810, 1600]
    },
    points: [
      {
        name: "Company and team access",
        description: "Give a space a company-wide default or make it private. Assign managers and set individual access levels."
      },
      {
        name: "Project and goal permissions",
        description: "Limit who can view, comment, or edit. Check the access list before sharing sensitive plans."
      },
      {
        name: "Outside collaborators",
        description: "Invite a client or partner to the work you share with them. Keep unrelated team spaces private."
      }
    ]
  }
] as const;

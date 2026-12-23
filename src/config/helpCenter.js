import posthogSnippet from "../utils/posthogSnippet.js";

export default function helpCenterSidebar() {
  return {
    title: "Operately Help Center",
    defaultLocale: "root",
    locales: {
      root: {
        label: "English",
        lang: "en",
      },
    },
    logo: {
      light: "./src/layouts/square-logo-dense.png",
      dark: "./src/layouts/square-logo-dense-white.png",
      alt: "Operately Logo",
    },
    social: [
      {
        label: "Discord",
        icon: "discord",
        href: "https://discord.operately.com",
      },
      {
        label: "GitHub",
        icon: "github",
        href: "https://github.com/operately/operately",
      },
      {
        label: "LinkedIn",
        icon: "linkedin",
        href: "https://www.linkedin.com/company/operately-com",
      },
      { label: "X", icon: "x.com", href: "https://x.com/operately" },
      {
        label: "YouTube",
        icon: "youtube",
        href: "https://youtube.com/@operately",
      },
    ],
    head: [
      {
        tag: "link",
        attrs: { rel: "describedby", type: "text/plain", href: "/llms.txt", title: "Operately documentation for AI agents" },
      },
      {
        tag: "script",
        content: posthogSnippet,
      },
    ],
    customCss: ["./src/styles/starlight.css", "./src/styles/anchor-links.css"],
    sidebar: [
      {
        label: "Meet Operately",
        items: [
          { label: "Introduction", link: "/help" },
          { label: "Features overview", link: "/help/features-overview" },
          { label: "Quick tour", link: "/help/quick-tour" },
          { label: "Getting started with goals and OKRs", link: "/help/getting-started-with-goals" },
          { label: "Getting started with projects", link: "/help/getting-started-with-projects" },
          { label: "Keyboard shortcuts", link: "/help/keyboard-shortcuts" },
        ],
      },
      {
        label: "Account management",
        items: [
          { label: "Create a new account", link: "/help/create-account" },
          { label: "Log in", link: "/help/log-in" },
          { label: "Join an organization", link: "/help/join-organization" },
          {
            label: "Fill in your personal info",
            link: "/help/fill-in-personal-info",
          },
          {
            label: "Update profile picture",
            link: "/help/update-profile-picture",
          },
          { label: "Personal settings", link: "/help/personal-settings" },
          {
            label: "Set appearance to light or dark mode",
            link: "/help/set-light-dark-mode",
          },
          {
            label: "Switch to another organization account",
            link: "/help/switch-organization-account",
          },
          { label: "Reset password", link: "/help/reset-password" },
          { label: "Change your password", link: "/help/change-password" },
          { label: "Change your email", link: "/help/change-email" },
          {
            label: "Connect an AI client with MCP",
            link: "/help/mcp-connections",
          },
          { label: "Log out", link: "/help/log-out" },
        ],
      },
      {
        label: "Global Search",
        items: [
          {
            label: "Introduction to Global Search",
            link: "/help/global-search",
          },
        ],
      },
      {
        label: "User profiles",
        items: [
          {
            label: "Understanding user profiles",
            link: "/help/user-profiles-overview",
          },
          {
            label: "Your tasks",
            link: "/help/your-tasks",
          },
          {
            label: "Your assigned work",
            link: "/help/your-assigned-work",
          },
          {
            label: "Reviewing others' work",
            link: "/help/reviewing-others-work",
          },
          {
            label: "Your activity history",
            link: "/help/your-activity-history",
          },
          {
            label: "Your profile & relationships",
            link: "/help/your-profile-relationships",
          },
        ],
      },
      {
        label: "Work maps",
        items: [
          {
            label: "Introduction to Work Maps",
            link: "/help/work-map-overview",
          },
        ],
      },
      {
        label: "Permissions & Access",
        items: [
          {
            label: "How permissions work",
            link: "/help/permissions-overview",
          },
        ],
      },
      {
        label: "Goal tracking",
        items: [
          {
            label: "Create a goal",
            link: "/help/create-goal",
          },
          {
            label: "Add goal description",
            link: "/help/add-goal-description",
          },
          {
            label: "Add targets to a goal",
            link: "/help/add-targets-to-goal",
          },
          {
            label: "Add checklist items to a goal",
            link: "/help/add-checklist-items",
          },
          {
            label: "Set goal due date",
            link: "/help/set-goal-due-date",
          },
          {
            label: "Assign goal champion",
            link: "/help/assign-goal-champion",
          },
          {
            label: "Assign goal reviewer",
            link: "/help/assign-goal-reviewer",
          },
          {
            label: "Check-in on a goal",
            link: "/help/check-in-goal",
          },
          {
            label: "Start goal discussions",
            link: "/help/start-goal-discussions",
          },
          {
            label: "View goal activity",
            link: "/help/view-goal-activity",
          },
          {
            label: "Docs and files on a goal",
            link: "/help/goal-docs-and-files",
          },
          {
            label: "Manage goal access",
            link: "/help/manage-goal-access",
          },
          {
            label: "Goal permissions",
            link: "/help/set-goal-privacy",
          },
          {
            label: "Link goals in hierarchy",
            link: "/help/link-goals-hierarchy",
          },
          {
            label: "Export goal as Markdown",
            link: "/help/export-goal-markdown",
          },
          {
            label: "Close a goal",
            link: "/help/close-goal",
          },
          {
            label: "Move goal to another space",
            link: "/help/move-goal-to-space",
          },
          {
            label: "Delete a goal",
            link: "/help/delete-goal",
          },
        ],
      },
      {
        label: "Project management",
        items: [
          {
            label: "Create a project",
            link: "/help/create-project",
          },
          {
            label: "Project templates",
            link: "/help/project-templates",
          },
          {
            label: "Save a project as a template",
            link: "/help/save-project-as-template",
          },
          {
            label: "Add project description",
            link: "/help/add-project-description",
          },
          {
            label: "Add milestone",
            link: "/help/add-project-milestone",
          },
          {
            label: "Add task",
            link: "/help/add-project-task",
          },
          {
            label: "Customize task statuses",
            link: "/help/customize-project-statuses",
          },
          {
            label: "Docs and files on a project",
            link: "/help/project-docs-and-files",
          },
          {
            label: "Start project discussions",
            link: "/help/start-project-discussions/",
          },
          {
            label: "Check-in on project",
            link: "/help/check-in-project/",
          },
          {
            label: "Change project's parent goal",
            link: "/help/change-project-parent-goal",
          },
          {
            label: "Set project start date",
            link: "/help/set-project-start-date/",
          },
          {
            label: "Set project due date",
            link: "/help/set-project-due-date/",
          },
          {
            label: "Set project champion",
            link: "/help/set-project-champion/",
          },
          {
            label: "Set project reviewer",
            link: "/help/set-project-reviewer/",
          },
          {
            label: "Manage project contributors",
            link: "/help/manage-project-contributors/",
          },
          {
            label: "Project permissions",
            link: "/help/project-access-control",
          },
          {
            label: "Move project to another space",
            link: "/help/move-project-to-space/",
          },
          {
            label: "Subscriptions",
            link: "/help/subscriptions",
          },
          {
            label: "View project activity",
            link: "/help/view-project-activity/",
          },
          {
            label: "Export project as Markdown",
            link: "/help/export-project-markdown",
          },
          {
            label: "Pause project",
            link: "/help/pause-project/",
          },
          {
            label: "Resume project",
            link: "/help/resume-project/",
          },
          {
            label: "Close project",
            link: "/help/close-project/",
          },
          {
            label: "Delete project",
            link: "/help/delete-project/",
          },
        ],
      },
      {
        label: "Spaces",
        items: [
          { label: "Introduction to Spaces", link: "/help/intro-to-spaces" },
          { label: "Create a space", link: "/help/create-space" },
          { label: "Space access control", link: "/help/space-access-control" },
          {
            label: "View space members",
            link: "/help/view-space-members",
          },
          {
            label: "Change space company access",
            link: "/help/change-space-company-access",
          },
          {
            label: "Make a space private",
            link: "/help/make-space-private",
          },
          {
            label: "Add a space member",
            link: "/help/add-space-member",
          },
          {
            label: "Remove a space member",
            link: "/help/remove-space-member",
          },
          {
            label: "Promote to space manager",
            link: "/help/promote-to-space-manager",
          },
          {
            label: "Reassign space manager to member",
            link: "/help/reassign-space-manager-to-member",
          },
          {
            label: "Space tools",
            link: "/help/space-tools",
          },
        ],
      },
      {
        label: "KPIs",
        items: [
          { label: "Introduction to KPIs", link: "/help/intro-to-kpis" },
          { label: "Create a KPI", link: "/help/create-kpi" },
          { label: "Log a KPI update", link: "/help/log-kpi-update" },
          { label: "Edit a KPI", link: "/help/edit-kpi" },
          { label: "Annotate a KPI chart", link: "/help/annotate-kpi-chart" },
          {
            label: "Edit or delete a KPI update",
            link: "/help/edit-kpi-update",
          },
          {
            label: "Comment on a KPI update",
            link: "/help/comment-on-kpi-update",
          },
          { label: "Delete a KPI", link: "/help/delete-kpi" },
        ],
      },
      {
        label: "Kanban board",
        items: [
          { label: "Introduction", link: "/help/kanban-board-introduction" },
          { label: "Add tasks", link: "/help/kanban-board-add-task" },
          { label: "Edit a task", link: "/help/kanban-board-edit-task" },
          { label: "Archive and restore tasks", link: "/help/archive-and-restore-tasks" },
          {
            label: "Configure task reminders",
            link: "/help/configure-task-reminders",
          },
          {
            label: "Customize statuses",
            link: "/help/kanban-board-customize-statuses",
          },
        ],
      },
      {
        label: "Discussions",
        items: [
          { label: "Start a discussion", link: "/help/start-discussion" },
          { label: "Choose who to notify", link: "/help/choose-notify" },
          { label: "Draft a discussion", link: "/help/draft-discussion" },
          {
            label: "React to a post or comment",
            link: "/help/react-post-comment",
          },
          { label: "Reply to a discussion", link: "/help/reply-discussion" },
          { label: "Edit a post or comment", link: "/help/edit-post-comment" },
          { label: "Delete a discussion", link: "/help/delete-discussion" },
        ],
      },
      {
        label: "Documents & Files",
        items: [
          {
            label: "Create a document",
            link: "/help/create-document",
          },
          {
            label: "Format text and embed images",
            link: "/help/format-document-text",
          },
          { label: "Add Mermaid diagrams", link: "/help/add-mermaid-diagrams" },
          { label: "Upload files", link: "/help/upload-file" },
          { label: "Add an external link", link: "/help/add-external-link" },
          { label: "Create a folder", link: "/help/create-folder" },
          { label: "Copy a document", link: "/help/copy-document" },
          { label: "Move a document", link: "/help/move-document" },
          { label: "Edit a document", link: "/help/edit-document" },
          { label: "Share a document publicly", link: "/help/share-document-publicly" },
          {
            label: "View document version history",
            link: "/help/document-version-history",
          },
          {
            label: "Edit a file title and description",
            link: "/help/edit-file-details",
          },
          { label: "Download a file", link: "/help/download-file" },
          {
            label: "Export document as Markdown",
            link: "/help/export-document-markdown",
          },
          { label: "Delete a document", link: "/help/delete-document" },
          { label: "Discuss a document", link: "/help/discuss-document" },
          { label: "Inline comments", link: "/help/inline-comments" },
        ],
      },
      {
        label: "Review",
        items: [
          {
            label: "View your due actions as a champion or reviewer",
            link: "/help/review-due-actions",
          },
        ],
      },
      {
        label: "People",
        items: [
          {
            label: "View all company members",
            link: "/help/view-all-company-members",
          },
          {
            label: "View the company org chart",
            link: "/help/view-company-org-chart",
          },
          {
            label: "View a person's profile",
            link: "/help/view-person-profile",
          },
        ],
      },
      {
        label: "Company administration",
        items: [
          {
            label: "Create a new organization",
            link: "/help/create-organization",
          },
          { label: "Rename organization", link: "/help/rename-organization" },
          {
            label: "Manage company billing",
            link: "/help/manage-company-billing",
          },
          {
            label: "Set up company policies",
            link: "/help/company-policies",
          },
          {
            label: "Invite a team member",
            link: "/help/invite-team-member",
          },
          {
            label: "Invite an outside collaborator",
            link: "/help/invite-outside-collaborator",
          },
          {
            label: "Edit team member's profile",
            link: "/help/edit-team-member-profile",
          },
          {
            label: "Remove a team member",
            link: "/help/remove-team-member",
          },
          {
            label: "Add an administrator",
            link: "/help/add-administrator",
          },
          {
            label: "Remove an administrator",
            link: "/help/remove-administrator",
          },
          {
            label: "Add another owner",
            link: "/help/add-another-owner",
          },
          {
            label: "Remove an owner",
            link: "/help/remove-owner",
          },
          {
            label: "Add a trusted email domain",
            link: "/help/add-trusted-email-domain",
          },
          {
            label: "Remove a trusted email domain",
            link: "/help/remove-trusted-email-domain",
          },
          {
            label: "Delete company",
            link: "/help/delete-company",
          },
          {
            label: "Export company data",
            link: "/help/export-company",
          },
          {
            label: "Import company data",
            link: "/help/import-company",
          },
        ],
      },
      {
        label: "Notifications",
        items: [
          {
            label: "Notification settings overview",
            link: "/help/notification-settings",
          },
          {
            label: "Activity email delivery",
            link: "/help/activity-email-delivery",
          },
          {
            label: "Daily summary email",
            link: "/help/daily-summary-email",
          },
          {
            label: "Assignments email",
            link: "/help/assignments-email",
          },
        ],
      },
      {
        label: "Self-hosted installations",
        items: [
          {
            label: "Installation",
            link: "/help/self-hosted-installation",
          },
          {
            label: "Update Version",
            link: "/help/self-hosted-update",
          },
          {
            label: "Beacon",
            link: "/help/self-hosted-beacon",
          },
          {
            label: "Manage experimental features",
            link: "/help/self-hosted-feature-flags",
          },
          {
            label: "Email Delivery",
            link: "/help/self-hosted-email-delivery",
          },
          {
            label: "Google Sign-In",
            link: "/help/self-hosted-google-sign-in",
          },
        ],
      },
      {
        label: "MCP",
        items: [
          {
            label: "Overview",
            link: "/help/mcp-connections",
          },
          {
            label: "Connect ChatGPT",
            link: "/help/mcp-chatgpt",
          },
          {
            label: "Connect Claude",
            link: "/help/mcp-claude",
          },
          {
            label: "Review or revoke a connection",
            link: "/help/mcp-revoke-connection",
          },
          {
            label: "Troubleshoot an MCP connection",
            link: "/help/troubleshoot-mcp-connection",
          },
        ],
      },
      {
        label: "CLI",
        items: [
          {
            label: "Overview",
            link: "/help/cli",
          },
          {
            label: "Get started as an agent",
            link: "/help/get-started-as-an-agent",
          },
          {
            label: "Install and update",
            link: "/help/cli-installation",
          },
          {
            label: "Install skills",
            link: "/help/cli-skills",
          },
          {
            label: "Create tokens",
            link: "/help/create-api-token",
          },
          {
            label: "Sign up and create a company",
            link: "/help/cli-signup",
          },
          {
            label: "Authentication",
            link: "/help/cli-authentication",
          },
          {
            label: "Use the CLI",
            link: "/help/cli-usage",
          },
          {
            label: "Write Markdown content with the CLI",
            link: "/help/cli-markdown",
          },
          {
            label: "Connect an AI client with MCP",
            link: "/help/mcp-connections",
          },
          {
            label: "Use with OpenClaw",
            link: "/help/use-with-openclaw",
          },
        ],
      },
      {
        label: "API docs",
        items: [
          {
            autogenerate: {
              directory: "help/api",
            },
          },
        ],
      },
    ],
    editLink: {
      baseUrl: "https://github.com/operately/website/edit/main/",
    },
    disable404Route: true,
    tableOfContents: false,
  };
}

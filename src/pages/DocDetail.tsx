import { useParams, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Rocket,
  Clock,
  BookOpen,
  Zap,
  Download,
  Settings,
  Layers,
  Terminal,
  Palette,
  Globe,
  FileText,
  Sparkles,
  ChevronRight,
} from "lucide-react";

interface DocEntry {
  id: number;
  title: string;
  description: string;
  section: string;
  sectionLabel: string;
  readTime: string;
  tag?: string;
  content: string;
}

const docs: DocEntry[] = [
  { id: 1, title: "Getting Started in 5 Minutes", description: "Spin up your first project with a single command and see it live instantly.", section: "quick-start", sectionLabel: "Quick Start", readTime: "3 min", tag: "Popular", content: "Welcome to the fastest way to build a modern documentation site. In just five minutes, you'll have a fully functional project running locally with hot reload, routing, and a beautiful default theme.\n\n## Prerequisites\n\nMake sure you have Node.js 18+ installed. You can verify by running `node --version` in your terminal. We also recommend using pnpm for faster installs, but npm and yarn work just as well.\n\n## Create Your Project\n\nRun the following command to scaffold a new project:\n\n```\nnpm create astro@latest -- --template starlight\n```\n\nThe CLI will walk you through a few options — project name, TypeScript preference, and whether to install dependencies. Accept the defaults to get started quickly.\n\n## Launch Development Server\n\nNavigate into your project folder and start the dev server:\n\n```\ncd my-docs && npm run dev\n```\n\nOpen `http://localhost:4321` in your browser. You should see your documentation site live with a sidebar, search, and dark mode already working. Every file you edit will hot-reload instantly." },
  { id: 2, title: "Project Structure Overview", description: "Understand the file layout, routing conventions, and content collections.", section: "quick-start", sectionLabel: "Quick Start", readTime: "5 min", content: "Understanding the project structure is key to working efficiently. The scaffold creates a clean, opinionated layout that separates content from configuration.\n\n## Directory Layout\n\n```\n├── src/\n│   ├── content/\n│   │   └── docs/          # Your markdown/MDX pages\n│   ├── assets/             # Images, fonts, etc.\n│   └── components/         # Custom components\n├── astro.config.mjs        # Main configuration\n├── package.json\n└── tsconfig.json\n```\n\n## Content Collections\n\nAll documentation pages live in `src/content/docs/`. The file path determines the URL — `src/content/docs/guides/setup.md` becomes `/guides/setup`. Frontmatter controls the title, description, and sidebar order.\n\n## Routing\n\nRouting is file-based and automatic. Create a new `.md` or `.mdx` file in the docs directory and it immediately appears in the sidebar navigation. No manual route configuration required." },
  { id: 3, title: "Install via Package Manager", description: "Step-by-step guide using npm, pnpm, or yarn to install dependencies.", section: "installation", sectionLabel: "Installation", readTime: "2 min", content: "Choose your preferred package manager and follow the steps below. All three options are fully supported and produce identical results.\n\n## Using npm\n\n```\nnpm create astro@latest -- --template starlight\ncd my-project\nnpm install\nnpm run dev\n```\n\n## Using pnpm (Recommended)\n\npnpm is faster and more disk-efficient:\n\n```\npnpm create astro@latest -- --template starlight\ncd my-project\npnpm install\npnpm run dev\n```\n\n## Using yarn\n\n```\nyarn create astro -- --template starlight\ncd my-project\nyarn install\nyarn dev\n```\n\n## Troubleshooting\n\nIf you encounter permission errors on macOS/Linux, try prefixing with `sudo` or fix your npm permissions. On Windows, run your terminal as Administrator if needed." },
  { id: 4, title: "System Requirements", description: "Minimum Node.js version, OS compatibility, and recommended tooling.", section: "installation", sectionLabel: "Installation", readTime: "2 min", content: "Before installing, verify your system meets these requirements for the best development experience.\n\n## Runtime Requirements\n\n- **Node.js**: Version 18.14.1 or higher (LTS recommended)\n- **npm**: Version 6.14.0+ (ships with Node.js)\n- **Operating System**: Windows 10+, macOS 12+, or any modern Linux distribution\n\n## Recommended Tooling\n\n- **Editor**: VS Code with the official Astro extension for syntax highlighting, IntelliSense, and formatting\n- **Terminal**: Any modern terminal — iTerm2, Windows Terminal, or the integrated VS Code terminal\n- **Browser**: Chrome or Firefox with DevTools for debugging\n\n## Hardware\n\nMinimum 4GB RAM and 2GB free disk space. For large documentation sites (500+ pages), 8GB RAM is recommended for fast builds.\n\n## Version Compatibility\n\nThe framework follows semantic versioning. Major versions may include breaking changes — always read the migration guide before upgrading." },
  { id: 5, title: "Configuration File Reference", description: "Complete reference for astro.config.mjs with all available options.", section: "configuration", sectionLabel: "Configuration", readTime: "8 min", tag: "Reference", content: "The `astro.config.mjs` file is the heart of your project configuration. It controls everything from site metadata to plugin integrations.\n\n## Basic Structure\n\n```js\nimport { defineConfig } from 'astro/config';\nimport starlight from '@astrojs/starlight';\n\nexport default defineConfig({\n  integrations: [\n    starlight({\n      title: 'My Docs',\n      social: { github: 'https://github.com/...' },\n      sidebar: [/* ... */],\n    }),\n  ],\n});\n```\n\n## Key Options\n\n- **title**: Your site's title, displayed in the header and browser tab\n- **description**: Default meta description for SEO\n- **social**: Links to GitHub, Discord, Twitter displayed in the header\n- **sidebar**: Manual sidebar configuration overriding auto-generation\n- **locales**: Multi-language support configuration\n- **customCss**: Array of CSS file paths for custom styling\n\n## Advanced Options\n\n- **head**: Inject custom tags into the HTML `<head>`\n- **components**: Override built-in components with your own\n- **expressiveCode**: Configure code block themes and features\n- **pagination**: Enable/disable previous/next page links" },
  { id: 6, title: "Environment Variables", description: "How to manage public and private env vars across dev and production.", section: "configuration", sectionLabel: "Configuration", readTime: "4 min", content: "Environment variables let you manage configuration that changes between environments without modifying code.\n\n## Public Variables\n\nPrefix with `PUBLIC_` to expose variables to client-side code:\n\n```\nPUBLIC_API_URL=https://api.example.com\nPUBLIC_SITE_TITLE=My Docs\n```\n\nAccess in your code via `import.meta.env.PUBLIC_API_URL`.\n\n## Private Variables\n\nVariables without the `PUBLIC_` prefix are only available server-side — in API routes, middleware, and build scripts. Never expose secrets to the client.\n\n## .env Files\n\nCreate environment-specific files:\n- `.env` — loaded in all environments\n- `.env.development` — only during `dev`\n- `.env.production` — only during `build`\n\n## Type Safety\n\nDefine types in `src/env.d.ts` for IntelliSense:\n\n```ts\ninterface ImportMetaEnv {\n  readonly PUBLIC_API_URL: string;\n}\n```" },
  { id: 7, title: "Built-in Component Library", description: "Cards, code blocks, tabs, and callouts ready to use out of the box.", section: "components", sectionLabel: "Components", readTime: "6 min", tag: "New", content: "The framework ships with a rich set of components designed specifically for documentation. No additional packages needed.\n\n## Cards\n\nUse cards to highlight related content or link groups:\n\n```mdx\n<Card title=\"Getting Started\" icon=\"rocket\">\n  Learn the basics in 5 minutes.\n</Card>\n```\n\n## Tabs\n\nPerfect for showing platform-specific instructions:\n\n```mdx\n<Tabs>\n  <TabItem label=\"npm\">npm install package</TabItem>\n  <TabItem label=\"pnpm\">pnpm add package</TabItem>\n</Tabs>\n```\n\n## Callouts (Asides)\n\nHighlight important information with semantic callouts:\n\n```md\n:::note\nThis is a helpful note.\n:::\n\n:::caution\nBe careful with this setting.\n:::\n```\n\n## Code Blocks\n\nSyntax highlighting with line numbers, titles, and diff markers are all supported out of the box via Expressive Code." },
  { id: 8, title: "Creating Custom Components", description: "Build reusable .astro components with scoped styles and props.", section: "components", sectionLabel: "Components", readTime: "7 min", content: "When built-in components aren't enough, creating custom ones is straightforward. Astro components use a familiar HTML-like syntax with powerful features.\n\n## Basic Component\n\nCreate `src/components/MyComponent.astro`:\n\n```astro\n---\ninterface Props {\n  title: string;\n  variant?: 'default' | 'highlight';\n}\nconst { title, variant = 'default' } = Astro.props;\n---\n\n<div class:list={['card', variant]}>\n  <h3>{title}</h3>\n  <slot />\n</div>\n\n<style>\n  .card { padding: 1rem; border-radius: 8px; }\n  .highlight { background: var(--sl-color-accent-low); }\n</style>\n```\n\n## Using in MDX\n\nImport and use in any `.mdx` documentation page:\n\n```mdx\nimport MyComponent from '../../components/MyComponent.astro';\n\n<MyComponent title=\"Example\" variant=\"highlight\">\n  This content goes in the slot.\n</MyComponent>\n```\n\n## Component Overrides\n\nYou can even override built-in components (header, footer, sidebar) by specifying replacements in `astro.config.mjs`." },
  { id: 9, title: "Custom CSS & Design Tokens", description: "Override default styles, add custom fonts, and define design tokens.", section: "theming", sectionLabel: "Theming", readTime: "5 min", content: "The theming system is built on CSS custom properties, making it easy to customize every aspect of your site's appearance.\n\n## Adding Custom CSS\n\nCreate a CSS file and register it in your config:\n\n```js\nstarlight({\n  customCss: ['./src/styles/custom.css'],\n})\n```\n\n## Design Tokens\n\nOverride any built-in token:\n\n```css\n:root {\n  --sl-color-accent-low: #1a1a2e;\n  --sl-color-accent: #e94560;\n  --sl-color-accent-high: #ffd6e0;\n  --sl-font: 'Inter', sans-serif;\n  --sl-font-mono: 'JetBrains Mono', monospace;\n}\n```\n\n## Custom Fonts\n\nImport fonts via `@font-face` or Google Fonts in your custom CSS. Reference them through the font tokens above.\n\n## Layout Customization\n\nAdjust content width, sidebar width, and spacing:\n\n```css\n:root {\n  --sl-content-width: 75ch;\n  --sl-sidebar-width: 18rem;\n}\n```" },
  { id: 10, title: "Dark Mode Configuration", description: "Enable and customize light/dark mode toggle with CSS variables.", section: "theming", sectionLabel: "Theming", readTime: "3 min", content: "Dark mode is enabled by default with a toggle in the header. You can customize the colors for each mode independently.\n\n## Color Schemes\n\nDefine separate palettes for light and dark modes:\n\n```css\n:root {\n  --sl-color-bg: #ffffff;\n  --sl-color-text: #1a1a2e;\n}\n\n:root[data-theme='dark'] {\n  --sl-color-bg: #0a0a1a;\n  --sl-color-text: #e0e0e0;\n}\n```\n\n## Disabling Dark Mode\n\nTo force a single theme, remove the toggle and set a fixed theme in your config. Note that most documentation sites benefit from offering both modes.\n\n## Respecting System Preference\n\nThe default behavior respects the user's OS preference via `prefers-color-scheme`. The toggle overrides this and persists the choice in localStorage.\n\n## Transition Animation\n\nAdd smooth transitions between themes:\n\n```css\n:root {\n  transition: background-color 0.3s ease, color 0.3s ease;\n}\n```" },
  { id: 11, title: "Deploy to Vercel", description: "One-click deploy with automatic preview URLs and edge functions.", section: "deployment", sectionLabel: "Deployment", readTime: "3 min", tag: "Guide", content: "Vercel offers the simplest deployment experience with zero configuration needed for most projects.\n\n## One-Click Deploy\n\n1. Push your project to a GitHub repository\n2. Visit vercel.com and click \"Import Project\"\n3. Select your repository\n4. Vercel auto-detects the framework — no build settings needed\n5. Click \"Deploy\"\n\nYour site will be live in under 60 seconds with a `.vercel.app` URL.\n\n## Preview Deployments\n\nEvery pull request automatically gets a unique preview URL. Team members can review changes before merging — no staging environment needed.\n\n## Custom Domain\n\nAdd a custom domain in the Vercel dashboard under Project Settings → Domains. SSL certificates are provisioned automatically.\n\n## Edge Functions\n\nFor dynamic features like authentication or API routes, Vercel Edge Functions run close to your users for minimal latency. Add an `api/` directory to get started." },
  { id: 12, title: "Static Export & Self-Hosting", description: "Generate a fully static site and host it anywhere — Nginx, S3, or GitHub Pages.", section: "deployment", sectionLabel: "Deployment", readTime: "4 min", content: "If you prefer full control over hosting, a static export produces plain HTML, CSS, and JS files you can deploy anywhere.\n\n## Build for Production\n\n```\nnpm run build\n```\n\nThe output lands in the `dist/` directory — a complete, self-contained static site.\n\n## GitHub Pages\n\nAdd a GitHub Action to auto-deploy on push:\n\n```yaml\nname: Deploy\non:\n  push:\n    branches: [main]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm run build\n      - uses: peaceiris/actions-gh-pages@v3\n        with:\n          github_token: ${{ secrets.GITHUB_TOKEN }}\n          publish_dir: ./dist\n```\n\n## Nginx\n\nPoint your Nginx root to the `dist/` folder and add a fallback for client-side routing:\n\n```nginx\nlocation / {\n  try_files $uri $uri/ /index.html;\n}\n```\n\n## AWS S3 + CloudFront\n\nUpload the `dist/` folder to an S3 bucket with static website hosting enabled. Use CloudFront for CDN caching and HTTPS." },
];

const tagColors: Record<string, string> = {
  Popular: "bg-[hsl(330,80%,55%)] text-white",
  New: "bg-[hsl(150,70%,40%)] text-white",
  Reference: "bg-[hsl(45,90%,50%)] text-[hsl(45,90%,10%)]",
  Guide: "bg-[hsl(200,80%,50%)] text-white",
};

const sectionColors: Record<string, string> = {
  "quick-start": "bg-[hsl(330,80%,55%)] text-white",
  installation: "bg-[hsl(200,90%,45%)] text-white",
  configuration: "bg-[hsl(45,80%,50%)] text-[hsl(45,80%,10%)]",
  components: "bg-[hsl(150,70%,40%)] text-white",
  theming: "bg-[hsl(280,70%,55%)] text-white",
  deployment: "bg-[hsl(200,80%,50%)] text-white",
};

const DocDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doc = docs.find((d) => d.id === Number(id));

  if (!doc) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[hsl(230,30%,6%)] text-white">
        <div className="text-center">
          <Rocket className="mx-auto mb-4 h-16 w-16 text-[hsl(280,40%,40%)]" />
          <h2 className="mb-2 text-2xl font-bold text-[hsl(220,20%,70%)]">Page Not Found</h2>
          <p className="mb-6 text-[hsl(220,15%,45%)]">This page has drifted beyond the observable universe.</p>
          <Button onClick={() => navigate("/docs")} variant="outline" className="border-[hsl(280,40%,35%)] bg-transparent text-[hsl(280,70%,75%)] hover:bg-[hsl(280,40%,20%)]">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Docs
          </Button>
        </div>
      </div>
    );
  }

  const paragraphs = doc.content.split("\n\n");

  return (
    <div className="relative min-h-screen overflow-hidden bg-[hsl(230,30%,6%)] text-white">
      {/* Starfield */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="stars-sm" />
        <div className="stars-md" />
      </div>

      {/* Nebula accents */}
      <div className="pointer-events-none absolute -top-32 right-0 h-[400px] w-[400px] rounded-full bg-[hsl(280,60%,25%)] opacity-15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-[350px] w-[350px] rounded-full bg-[hsl(200,80%,30%)] opacity-10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-[hsl(220,20%,50%)]">
          <button onClick={() => navigate("/docs")} className="hover:text-white transition-colors">
            Docs
          </button>
          <ChevronRight className="h-3 w-3" />
          <span className="text-[hsl(220,20%,40%)]">{doc.sectionLabel}</span>
          <ChevronRight className="h-3 w-3" />
          <span className="text-[hsl(220,20%,70%)]">{doc.title}</span>
        </div>

        {/* Header card */}
        <div className="mb-8 rounded-2xl border border-[hsl(230,20%,18%)] bg-[hsl(230,25%,10%)]/70 p-8 backdrop-blur-lg">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge className={`${sectionColors[doc.section]} border-0`}>{doc.sectionLabel}</Badge>
            {doc.tag && (
              <Badge className={`${tagColors[doc.tag]} border-0 text-[10px]`}>{doc.tag}</Badge>
            )}
            <span className="flex items-center gap-1 text-xs text-[hsl(220,15%,45%)]">
              <Clock className="h-3 w-3" /> {doc.readTime} read
            </span>
          </div>
          <h1 className="mb-3 text-3xl font-black tracking-tight sm:text-4xl">
            <span className="bg-gradient-to-r from-[hsl(200,90%,75%)] to-[hsl(280,80%,80%)] bg-clip-text text-transparent">
              {doc.title}
            </span>
          </h1>
          <p className="text-lg text-[hsl(220,15%,55%)]">{doc.description}</p>
        </div>

        {/* Content */}
        <div className="rounded-2xl border border-[hsl(230,20%,18%)] bg-[hsl(230,25%,10%)]/50 p-8 backdrop-blur-lg">
          <div className="space-y-4">
            {paragraphs.map((p, i) => {
              if (p.startsWith("## ")) {
                return (
                  <h2 key={i} className="mt-6 mb-3 text-xl font-bold text-[hsl(220,20%,85%)]">
                    {p.replace("## ", "")}
                  </h2>
                );
              }
              if (p.startsWith("```")) {
                const lines = p.split("\n");
                const code = lines.slice(1, -1).join("\n");
                return (
                  <pre key={i} className="overflow-x-auto rounded-lg border border-[hsl(230,20%,18%)] bg-[hsl(230,30%,8%)] p-4 text-sm">
                    <code className="text-[hsl(200,70%,70%)]">{code}</code>
                  </pre>
                );
              }
              return (
                <p key={i} className="leading-relaxed text-[hsl(220,15%,60%)]">{p}</p>
              );
            })}
          </div>
        </div>

        {/* Back */}
        <div className="mt-8 flex justify-center">
          <Button
            onClick={() => navigate("/docs")}
            variant="ghost"
            className="text-[hsl(220,20%,60%)] hover:bg-[hsl(230,20%,15%)] hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to all docs
          </Button>
        </div>
      </div>

      <style>{`
        .stars-sm, .stars-md {
          position: absolute;
          inset: 0;
          background-repeat: repeat;
        }
        .stars-sm {
          background-image: radial-gradient(1px 1px at 20px 30px, hsl(0,0%,100%), transparent),
            radial-gradient(1px 1px at 40px 70px, hsl(0,0%,90%), transparent),
            radial-gradient(1px 1px at 50px 160px, hsl(0,0%,100%), transparent),
            radial-gradient(1px 1px at 160px 40px, hsl(0,0%,90%), transparent),
            radial-gradient(1px 1px at 80px 10px, hsl(0,0%,100%), transparent),
            radial-gradient(1px 1px at 110px 130px, hsl(0,0%,80%), transparent),
            radial-gradient(1px 1px at 140px 80px, hsl(0,0%,100%), transparent),
            radial-gradient(1px 1px at 200px 120px, hsl(0,0%,90%), transparent);
          background-size: 200px 200px;
          animation: drift 80s linear infinite;
        }
        .stars-md {
          background-image: radial-gradient(1.5px 1.5px at 150px 150px, hsl(200,80%,80%), transparent),
            radial-gradient(1.5px 1.5px at 230px 20px, hsl(260,60%,80%), transparent),
            radial-gradient(1.5px 1.5px at 100px 200px, hsl(0,0%,95%), transparent),
            radial-gradient(1.5px 1.5px at 60px 100px, hsl(200,70%,85%), transparent);
          background-size: 300px 300px;
          animation: drift 120s linear infinite;
        }
        @keyframes drift {
          from { transform: translateY(0); }
          to { transform: translateY(-200px); }
        }
      `}</style>
    </div>
  );
};

export default DocDetail;

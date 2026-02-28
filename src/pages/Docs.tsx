import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Rocket,
  Zap,
  Download,
  Settings,
  BookOpen,
  Layers,
  Terminal,
  Palette,
  Globe,
  FileText,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const navSections = [
  { id: "quick-start", label: "Quick Start", icon: Zap },
  { id: "installation", label: "Installation", icon: Download },
  { id: "configuration", label: "Configuration", icon: Settings },
  { id: "components", label: "Components", icon: Layers },
  { id: "theming", label: "Theming", icon: Palette },
  { id: "deployment", label: "Deployment", icon: Globe },
];

interface DocEntry {
  id: number;
  title: string;
  description: string;
  section: string;
  icon: React.ReactNode;
  readTime: string;
  tag?: string;
}

const docs: DocEntry[] = [
  { id: 1, title: "Getting Started in 5 Minutes", description: "Spin up your first project with a single command and see it live instantly.", section: "quick-start", icon: <Zap className="h-6 w-6" />, readTime: "3 min", tag: "Popular" },
  { id: 2, title: "Project Structure Overview", description: "Understand the file layout, routing conventions, and content collections.", section: "quick-start", icon: <BookOpen className="h-6 w-6" />, readTime: "5 min" },
  { id: 3, title: "Install via Package Manager", description: "Step-by-step guide using npm, pnpm, or yarn to install dependencies.", section: "installation", icon: <Terminal className="h-6 w-6" />, readTime: "2 min" },
  { id: 4, title: "System Requirements", description: "Minimum Node.js version, OS compatibility, and recommended tooling.", section: "installation", icon: <Settings className="h-6 w-6" />, readTime: "2 min" },
  { id: 5, title: "Configuration File Reference", description: "Complete reference for astro.config.mjs with all available options.", section: "configuration", icon: <FileText className="h-6 w-6" />, readTime: "8 min", tag: "Reference" },
  { id: 6, title: "Environment Variables", description: "How to manage public and private env vars across dev and production.", section: "configuration", icon: <Settings className="h-6 w-6" />, readTime: "4 min" },
  { id: 7, title: "Built-in Component Library", description: "Cards, code blocks, tabs, and callouts ready to use out of the box.", section: "components", icon: <Layers className="h-6 w-6" />, readTime: "6 min", tag: "New" },
  { id: 8, title: "Creating Custom Components", description: "Build reusable .astro components with scoped styles and props.", section: "components", icon: <Sparkles className="h-6 w-6" />, readTime: "7 min" },
  { id: 9, title: "Custom CSS & Design Tokens", description: "Override default styles, add custom fonts, and define design tokens.", section: "theming", icon: <Palette className="h-6 w-6" />, readTime: "5 min" },
  { id: 10, title: "Dark Mode Configuration", description: "Enable and customize light/dark mode toggle with CSS variables.", section: "theming", icon: <Palette className="h-6 w-6" />, readTime: "3 min" },
  { id: 11, title: "Deploy to Vercel", description: "One-click deploy with automatic preview URLs and edge functions.", section: "deployment", icon: <Globe className="h-6 w-6" />, readTime: "3 min", tag: "Guide" },
  { id: 12, title: "Static Export & Self-Hosting", description: "Generate a fully static site and host it anywhere — Nginx, S3, or GitHub Pages.", section: "deployment", icon: <Globe className="h-6 w-6" />, readTime: "4 min" },
];

const tagColors: Record<string, string> = {
  Popular: "bg-[hsl(330,80%,55%)] text-white",
  New: "bg-[hsl(150,70%,40%)] text-white",
  Reference: "bg-[hsl(45,90%,50%)] text-[hsl(45,90%,10%)]",
  Guide: "bg-[hsl(200,80%,50%)] text-white",
};

const Docs = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("quick-start");

  const filtered = docs.filter((d) => d.section === activeSection);
  const activeNav = navSections.find((n) => n.id === activeSection);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[hsl(230,30%,6%)] text-white">
      {/* Starfield */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="stars-sm" />
        <div className="stars-md" />
        <div className="stars-lg" />
      </div>

      {/* Nebula blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[hsl(280,60%,25%)] opacity-20 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-20 h-[400px] w-[400px] rounded-full bg-[hsl(200,80%,30%)] opacity-15 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[350px] w-[350px] rounded-full bg-[hsl(320,50%,20%)] opacity-10 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <Rocket className="h-8 w-8 text-[hsl(280,80%,70%)]" />
            <h1 className="text-5xl font-black tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-[hsl(200,90%,70%)] via-[hsl(280,80%,75%)] to-[hsl(330,70%,70%)] bg-clip-text text-transparent">
                Documentation
              </span>
            </h1>
          </div>
          <p className="text-lg text-[hsl(220,20%,65%)]">
            Everything you need to launch at lightspeed
          </p>
        </header>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Nav */}
          <nav className="shrink-0 lg:w-56">
            <div className="sticky top-8 flex flex-row gap-1 overflow-x-auto rounded-xl border border-[hsl(230,20%,18%)] bg-[hsl(230,25%,10%)]/70 p-2 backdrop-blur-md lg:flex-col lg:overflow-x-visible">
              {navSections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? "bg-[hsl(280,50%,35%)] text-white shadow-[0_0_20px_hsl(280,60%,30%,0.4)]"
                        : "text-[hsl(220,20%,55%)] hover:bg-[hsl(230,20%,15%)] hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {section.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Content */}
          <div className="flex-1">
            <div className="mb-6 flex items-center gap-3">
              {activeNav && (
                <>
                  <activeNav.icon className="h-6 w-6 text-[hsl(280,70%,70%)]" />
                  <h2 className="text-2xl font-bold">{activeNav.label}</h2>
                </>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {filtered.map((doc, i) => (
                <Card
                  key={doc.id}
                  onClick={() => navigate(`/docs/${doc.id}`)}
                  className="group cursor-pointer border border-[hsl(230,20%,18%)] bg-[hsl(230,25%,10%)]/60 backdrop-blur-lg transition-all duration-300 hover:border-[hsl(280,50%,40%)] hover:shadow-[0_0_30px_hsl(280,60%,30%,0.3)]"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <CardContent className="flex gap-4 p-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[hsl(230,20%,15%)] text-[hsl(280,70%,70%)] transition-colors group-hover:bg-[hsl(280,40%,25%)] group-hover:text-[hsl(280,80%,80%)]">
                      {doc.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-2">
                        <h3 className="truncate text-base font-semibold text-white">
                          {doc.title}
                        </h3>
                        {doc.tag && (
                          <Badge className={`${tagColors[doc.tag]} shrink-0 border-0 text-[10px]`}>
                            {doc.tag}
                          </Badge>
                        )}
                      </div>
                      <p className="mb-3 line-clamp-2 text-sm text-[hsl(220,15%,55%)]">
                        {doc.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[hsl(220,15%,40%)]">{doc.readTime} read</span>
                        <ArrowRight className="h-4 w-4 text-[hsl(220,15%,30%)] transition-all group-hover:translate-x-1 group-hover:text-[hsl(280,70%,70%)]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Star animation styles */}
      <style>{`
        .stars-sm, .stars-md, .stars-lg {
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
        .stars-lg {
          background-image: radial-gradient(2px 2px at 250px 100px, hsl(260,70%,85%), transparent),
            radial-gradient(2px 2px at 100px 250px, hsl(200,90%,90%), transparent),
            radial-gradient(2.5px 2.5px at 300px 300px, hsl(0,0%,100%), transparent);
          background-size: 400px 400px;
          animation: drift 200s linear infinite;
        }
        @keyframes drift {
          from { transform: translateY(0); }
          to { transform: translateY(-200px); }
        }
      `}</style>
    </div>
  );
};

export default Docs;

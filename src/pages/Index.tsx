import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, FileStack, ArrowRight, Rocket } from "lucide-react";

const entries = [
  {
    to: "/docs",
    title: "Documentation",
    description: "Product docs, guides, and API reference. Section nav, read time, markdown and code blocks.",
    icon: BookOpen,
  },
  {
    to: "/documents",
    title: "Document library",
    description: "Internal docs, reports, archives. Categories, search, file metadata and download UX.",
    icon: FileStack,
    },
];

const Index = () => (
  <div className="relative min-h-screen overflow-hidden bg-[hsl(230,30%,6%)] text-white">
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="stars-sm" />
      <div className="stars-md" />
      <div className="stars-lg" />
    </div>
    <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[hsl(280,60%,25%)] opacity-20 blur-[120px]" />
    <div className="pointer-events-none absolute top-1/3 -right-20 h-[400px] w-[400px] rounded-full bg-[hsl(200,80%,30%)] opacity-15 blur-[100px]" />
    <div className="pointer-events-none absolute bottom-0 left-1/4 h-[350px] w-[350px] rounded-full bg-[hsl(320,50%,20%)] opacity-10 blur-[80px]" />

    <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-12 text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <Rocket className="h-8 w-8 text-[hsl(280,80%,70%)]" />
          <h1 className="text-5xl font-black tracking-tight sm:text-6xl">
            <span className="bg-gradient-to-r from-[hsl(200,90%,70%)] via-[hsl(280,80%,75%)] to-[hsl(330,70%,70%)] bg-clip-text text-transparent">
              Document site
            </span>
          </h1>
        </div>
        <p className="text-lg text-[hsl(220,20%,65%)]">
          Choose a pattern: documentation or document library
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {entries.map(({ to, title, description, icon: Icon }) => (
          <Link key={to} to={to} className="block">
            <Card className="group h-full cursor-pointer border border-[hsl(230,20%,18%)] bg-[hsl(230,25%,10%)]/60 backdrop-blur-lg transition-all duration-300 hover:border-[hsl(280,50%,40%)] hover:shadow-[0_0_30px_hsl(280,60%,30%,0.3)]">
              <CardContent className="flex gap-4 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[hsl(230,20%,15%)] text-[hsl(280,70%,70%)] transition-colors group-hover:bg-[hsl(280,40%,25%)] group-hover:text-[hsl(280,80%,80%)]">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="mb-1 text-base font-semibold text-white">{title}</h2>
                  <p className="mb-3 line-clamp-2 text-sm text-[hsl(220,15%,55%)]">
                    {description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[hsl(220,15%,40%)]">Open</span>
                    <ArrowRight className="h-4 w-4 text-[hsl(220,15%,30%)] transition-all group-hover:translate-x-1 group-hover:text-[hsl(280,70%,70%)]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>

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

export default Index;

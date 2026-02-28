import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, FileText, FileImage, FileSpreadsheet, File, Rocket, Telescope } from "lucide-react";

type Category = "All" | "Research" | "Reports" | "Archives";

interface Document {
  id: number;
  title: string;
  description: string;
  category: Exclude<Category, "All">;
  fileType: "pdf" | "doc" | "img" | "xls";
  size: string;
  date: string;
}

const documents: Document[] = [
  { id: 1, title: "Apollo Mission Brief", description: "Complete overview of the Apollo lunar landing program and crew assignments.", category: "Archives", fileType: "pdf", size: "4.2 MB", date: "2024-11-15" },
  { id: 2, title: "Mars Terraforming Research", description: "Feasibility study on atmospheric conversion and habitat construction on Mars.", category: "Research", fileType: "doc", size: "12.8 MB", date: "2025-01-22" },
  { id: 3, title: "Stellar Navigation Guide", description: "Comprehensive star chart reference for deep-space navigation systems.", category: "Archives", fileType: "pdf", size: "8.1 MB", date: "2024-09-03" },
  { id: 4, title: "ISS Quarterly Report", description: "International Space Station operations and experiment results Q4 2024.", category: "Reports", fileType: "xls", size: "2.4 MB", date: "2025-01-05" },
  { id: 5, title: "Europa Subsurface Survey", description: "Preliminary findings from the Europa ice-drilling robotic probe.", category: "Research", fileType: "doc", size: "6.7 MB", date: "2025-02-10" },
  { id: 6, title: "Artemis III Flight Plan", description: "Detailed trajectory and EVA schedules for the Artemis III lunar mission.", category: "Archives", fileType: "pdf", size: "9.3 MB", date: "2024-12-18" },
  { id: 7, title: "Solar Wind Analysis", description: "Data compilation of solar wind particle measurements from the Parker probe.", category: "Research", fileType: "xls", size: "3.5 MB", date: "2024-10-30" },
  { id: 8, title: "Hubble Legacy Archive", description: "Curated collection of iconic Hubble Space Telescope imagery metadata.", category: "Archives", fileType: "img", size: "22.1 MB", date: "2024-08-12" },
  { id: 9, title: "Launch Vehicle Safety Report", description: "Annual safety compliance review for all active launch vehicle systems.", category: "Reports", fileType: "pdf", size: "5.6 MB", date: "2025-02-01" },
  { id: 10, title: "Titan Atmosphere Study", description: "Spectroscopic analysis of Titan's nitrogen-methane atmospheric composition.", category: "Research", fileType: "doc", size: "7.9 MB", date: "2024-11-28" },
  { id: 11, title: "Voyager Signal Logs", description: "Historical communication logs from Voyager 1 & 2 deep-space transmissions.", category: "Archives", fileType: "pdf", size: "1.8 MB", date: "2024-07-19" },
  { id: 12, title: "Crew Dragon Resupply Manifest", description: "Cargo manifest and scheduling for upcoming Dragon resupply missions.", category: "Reports", fileType: "xls", size: "1.2 MB", date: "2025-02-14" },
];

const categoryColors: Record<Exclude<Category, "All">, string> = {
  Research: "bg-[hsl(200,90%,45%)] text-white",
  Reports: "bg-[hsl(170,70%,40%)] text-white",
  Archives: "bg-[hsl(30,80%,50%)] text-white",
};

const fileIcons: Record<string, React.ReactNode> = {
  pdf: <FileText className="h-8 w-8" />,
  doc: <File className="h-8 w-8" />,
  img: <FileImage className="h-8 w-8" />,
  xls: <FileSpreadsheet className="h-8 w-8" />,
};

const categories: Category[] = ["All", "Research", "Reports", "Archives"];

const Documents = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = useMemo(() => {
    return documents.filter((doc) => {
      const matchesCategory = activeCategory === "All" || doc.category === activeCategory;
      const matchesSearch =
        !search ||
        doc.title.toLowerCase().includes(search.toLowerCase()) ||
        doc.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[hsl(230,30%,6%)] text-white">
      {/* Starfield CSS */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="stars-sm" />
        <div className="stars-md" />
        <div className="stars-lg" />
      </div>

      {/* Nebula gradient blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[hsl(260,60%,25%)] opacity-20 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-20 h-[400px] w-[400px] rounded-full bg-[hsl(200,80%,30%)] opacity-15 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[350px] w-[350px] rounded-full bg-[hsl(280,50%,20%)] opacity-10 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <header className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <Rocket className="h-8 w-8 text-[hsl(260,80%,70%)]" />
            <h1 className="text-5xl font-black tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-[hsl(200,90%,70%)] via-[hsl(260,80%,75%)] to-[hsl(300,70%,70%)] bg-clip-text text-transparent">
                Mission Documents
              </span>
            </h1>
          </div>
          <p className="text-lg text-[hsl(220,20%,65%)]">
            Classified files from across the cosmos
          </p>
        </header>

        {/* Search */}
        <div className="relative mx-auto mb-8 max-w-xl">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(220,20%,50%)]" />
          <Input
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-[hsl(230,20%,20%)] bg-[hsl(230,25%,10%)]/80 pl-10 text-white placeholder:text-[hsl(220,15%,45%)] backdrop-blur-md focus-visible:ring-[hsl(260,60%,50%)]"
          />
        </div>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={(v) => setActiveCategory(v as Category)} className="mb-8">
          <TabsList className="mx-auto flex w-fit gap-1 border border-[hsl(230,20%,18%)] bg-[hsl(230,25%,10%)]/70 backdrop-blur-md">
            {categories.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="text-[hsl(220,20%,60%)] data-[state=active]:bg-[hsl(260,50%,35%)] data-[state=active]:text-white"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Document Grid */}
        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doc, i) => (
              <Card
                key={doc.id}
                onClick={() => navigate(`/documents/${doc.id}`)}
                className="group cursor-pointer border border-[hsl(230,20%,18%)] bg-[hsl(230,25%,10%)]/60 backdrop-blur-lg transition-all duration-300 hover:border-[hsl(260,50%,40%)] hover:shadow-[0_0_30px_hsl(260,60%,30%,0.3)]"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <CardContent className="flex gap-4 p-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[hsl(230,20%,15%)] text-[hsl(260,70%,70%)] transition-colors group-hover:bg-[hsl(260,40%,25%)] group-hover:text-[hsl(260,80%,80%)]">
                    {fileIcons[doc.fileType]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-1 truncate text-base font-semibold text-white">
                      {doc.title}
                    </h3>
                    <p className="mb-3 line-clamp-2 text-sm text-[hsl(220,15%,55%)]">
                      {doc.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={`${categoryColors[doc.category]} border-0 text-[11px]`}>
                        {doc.category}
                      </Badge>
                      <span className="text-xs text-[hsl(220,15%,40%)]">{doc.size}</span>
                      <span className="text-xs text-[hsl(220,15%,40%)]">·</span>
                      <span className="text-xs text-[hsl(220,15%,40%)]">{doc.date}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Telescope className="mb-4 h-16 w-16 text-[hsl(260,40%,40%)]" />
            <h3 className="mb-2 text-xl font-semibold text-[hsl(220,20%,70%)]">
              No documents found
            </h3>
            <p className="text-sm text-[hsl(220,15%,45%)]">
              Our telescopes couldn't locate any matching files in this sector.
            </p>
          </div>
        )}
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

export default Documents;

import { useParams, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, File, FileImage, FileSpreadsheet, Download, Clock, HardDrive, Tag, Rocket, Calendar, User, Lock } from "lucide-react";

type Category = "Missions" | "Research" | "Reports" | "Archives";

interface Document {
  id: number;
  title: string;
  description: string;
  category: Category;
  fileType: "pdf" | "doc" | "img" | "xls";
  size: string;
  date: string;
  author: string;
  classification: string;
  content: string;
}

const documents: Document[] = [
  { id: 1, title: "Apollo Mission Brief", description: "Complete overview of the Apollo lunar landing program and crew assignments.", category: "Missions", fileType: "pdf", size: "4.2 MB", date: "2024-11-15", author: "Cmdr. Helena Voss", classification: "Confidential", content: "The Apollo program, also known as Project Apollo, was the United States human spaceflight program carried out by NASA which succeeded in preparing and landing the first humans on the Moon from 1969 to 1972. It was first conceived during the Eisenhower administration as a three-person spacecraft to follow the one-person Project Mercury.\n\nThis document covers the full mission parameters including crew rotation schedules, lunar descent trajectories, and contingency abort procedures. All personnel with Level-3 clearance and above are authorized to access subsections A through D. Sections E–G remain classified under Protocol Omega until further notice.\n\nKey mission objectives include geological sample collection, deployment of the ALSEP scientific instrument packages, and photographic documentation of the lunar surface for future habitat site selection." },
  { id: 2, title: "Mars Terraforming Research", description: "Feasibility study on atmospheric conversion and habitat construction on Mars.", category: "Research", fileType: "doc", size: "12.8 MB", date: "2025-01-22", author: "Dr. Sable Okafor", classification: "Top Secret", content: "This feasibility study examines three primary approaches to Martian atmospheric conversion: biological seeding via extremophile organisms, industrial-scale CO₂ processing, and orbital mirror deployment for polar cap sublimation.\n\nPhase 1 focuses on regolith analysis and subsurface water extraction viability. Preliminary models suggest a 200-year timeline for achieving breathable atmospheric density at equatorial latitudes, though recent advances in synthetic biology may reduce this to 120 years.\n\nHabitat construction will utilize in-situ resource utilization (ISRU) techniques, with initial structures based on inflatable pressure vessels reinforced by 3D-printed Martian concrete. All research is conducted under the Ares Consortium charter." },
  { id: 3, title: "Stellar Navigation Guide", description: "Comprehensive star chart reference for deep-space navigation systems.", category: "Archives", fileType: "pdf", size: "8.1 MB", date: "2024-09-03", author: "Nav. Lt. Yuki Tanaka", classification: "Unclassified", content: "This guide provides a complete reference for stellar navigation using pulsar timing arrays and quasar-referenced coordinate systems. It supersedes the 2019 edition and incorporates updated positions for 847 navigation-class stars.\n\nChapter 3 details the Relativistic Correction Tables required for near-light-speed transit calculations. These tables account for time dilation effects and gravitational lensing near massive stellar objects.\n\nAppendices include emergency dead-reckoning procedures using visual magnitude estimation and constellation pattern recognition—critical skills when electronic navigation systems are compromised." },
  { id: 4, title: "ISS Quarterly Report", description: "International Space Station operations and experiment results Q4 2024.", category: "Reports", fileType: "xls", size: "2.4 MB", date: "2025-01-05", author: "Station Dir. Alexei Petrov", classification: "Internal", content: "Quarterly operations summary for the International Space Station covering October–December 2024. Station maintained nominal orbit at 408 km altitude with zero unplanned reboosts required.\n\nExperiment highlights: The VEGGIE-04 plant growth study achieved a record harvest of 1.2 kg of edible lettuce. The Fluid Dynamics in Microgravity experiment produced unexpected results in capillary flow behavior that may influence future fuel tank designs.\n\nMaintenance: Successfully replaced Carbon Dioxide Removal Assembly unit #3. EVA-87 completed ahead of schedule for solar array inspection. Crew morale rated 8.4/10, highest since Q1 2023." },
  { id: 5, title: "Europa Subsurface Survey", description: "Preliminary findings from the Europa ice-drilling robotic probe.", category: "Research", fileType: "doc", size: "6.7 MB", date: "2025-02-10", author: "Dr. Priya Mehta", classification: "Classified", content: "The Europa Clipper's companion lander has completed its initial 2km ice penetration phase. Subsurface ocean contact was established at 1,847 meters—significantly shallower than predicted models.\n\nWater samples reveal complex organic chemistry including amino acid precursors and phospholipid-like structures. While not definitive evidence of life, these findings exceed the threshold for Protocol SETI-7 notification.\n\nThermal readings suggest hydrothermal vent activity within 500m of the drill site. The next phase will deploy the autonomous submersible to investigate these heat signatures. All data is embargoed pending IAU review." },
  { id: 6, title: "Artemis III Flight Plan", description: "Detailed trajectory and EVA schedules for the Artemis III lunar mission.", category: "Missions", fileType: "pdf", size: "9.3 MB", date: "2024-12-18", author: "Flight Dir. Marcus Chen", classification: "Restricted", content: "Artemis III represents humanity's return to the lunar surface after five decades. This flight plan details the complete mission timeline from T-72 hours through splashdown.\n\nThe mission features two EVAs totaling 12 hours of surface operations at the Shackleton Crater rim. Primary objectives include permanently shadowed region sampling, VIPER rover deployment verification, and Gateway station communication relay testing.\n\nNovel mission elements include the first use of the Starship HLS for crewed lunar descent and the deployment of a prototype lunar dust mitigation system on all EVA suits." },
  { id: 7, title: "Solar Wind Analysis", description: "Data compilation of solar wind particle measurements from the Parker probe.", category: "Research", fileType: "xls", size: "3.5 MB", date: "2024-10-30", author: "Dr. Amara Diallo", classification: "Unclassified", content: "This dataset compiles 18 months of continuous solar wind measurements from the Parker Solar Probe's closest perihelion passes. Peak particle velocities of 1,450 km/s were recorded during the April 2024 coronal mass ejection event.\n\nAnalysis reveals previously undetected magnetic switchback structures occurring at frequencies 3x higher than Solar Cycle 24. These structures may explain anomalous cosmic ray deflection patterns observed by deep-space probes.\n\nRecommendations include upgrading the Heliophysics Early Warning System to incorporate switchback frequency as a solar storm prediction parameter." },
  { id: 8, title: "Hubble Legacy Archive", description: "Curated collection of iconic Hubble Space Telescope imagery metadata.", category: "Archives", fileType: "img", size: "22.1 MB", date: "2024-08-12", author: "Archivist R. Dominguez", classification: "Public", content: "This archive catalogs the complete metadata for Hubble Space Telescope's most significant observations spanning 34 years of operation. It includes 1,847 curated entries with full instrument configurations, exposure data, and scientific context.\n\nHighlights include the original Hubble Deep Field observations, the Pillars of Creation in M16, and the recently captured ultra-deep field images revealing galaxies formed just 300 million years after the Big Bang.\n\nEach entry is cross-referenced with publications in the Astrophysical Journal and includes calibration data for researchers wishing to reprocess raw observations." },
  { id: 9, title: "Launch Vehicle Safety Report", description: "Annual safety compliance review for all active launch vehicle systems.", category: "Reports", fileType: "pdf", size: "5.6 MB", date: "2025-02-01", author: "Safety Off. Diana Kowalski", classification: "Internal", content: "Annual safety compliance review covering all active launch vehicle families: SLS Block 1B, Falcon 9/Heavy, Vulcan Centaur, Ariane 6, and Starship. Overall fleet reliability stands at 97.3%, up from 96.1% in the previous year.\n\nNotable incidents: Two anomalies were investigated—a Falcon 9 turbopump vibration event (resolved, root cause: supplier material variance) and an Ariane 6 fairing separation delay (resolved, software timing correction applied).\n\nRecommendations include mandatory adoption of the new Universal Range Safety System across all launch providers by Q3 2025." },
  { id: 10, title: "Titan Atmosphere Study", description: "Spectroscopic analysis of Titan's nitrogen-methane atmospheric composition.", category: "Research", fileType: "doc", size: "7.9 MB", date: "2024-11-28", author: "Prof. Erik Lindqvist", classification: "Unclassified", content: "Spectroscopic observations from the James Webb Space Telescope have revealed previously undetected tholins in Titan's upper atmosphere at altitudes exceeding 600 km. These complex organic aerosols exhibit absorption features consistent with polyaromatic hydrocarbons.\n\nSeasonal variation in methane cloud coverage has been mapped over a complete Titan year (29.5 Earth years) for the first time, revealing a hemispheric asymmetry not predicted by current atmospheric models.\n\nThis study supports the case for the Dragonfly mission's landing site selection and provides updated atmospheric density profiles for entry vehicle design." },
  { id: 11, title: "Voyager Signal Logs", description: "Historical communication logs from Voyager 1 & 2 deep-space transmissions.", category: "Archives", fileType: "pdf", size: "1.8 MB", date: "2024-07-19", author: "Comms. Eng. James Obi", classification: "Unclassified", content: "This compilation preserves the complete communication history of the Voyager program from launch in 1977 through present day. Voyager 1, now at 163 AU from the Sun, maintains a signal round-trip time of 45 hours and 12 minutes.\n\nOf particular historical significance are the logs from August 2012 (Voyager 1's heliopause crossing) and November 2018 (Voyager 2's heliopause crossing). Signal strength analysis shows both spacecraft can maintain communication until approximately 2036.\n\nAppendix C contains the decoded messages from the Golden Record, including the 55 greetings in different languages and the encoded images selected by the Carl Sagan committee." },
  { id: 12, title: "Crew Dragon Resupply Manifest", description: "Cargo manifest and scheduling for upcoming Dragon resupply missions.", category: "Missions", fileType: "xls", size: "1.2 MB", date: "2025-02-14", author: "Logistics Coord. Sarah Kim", classification: "Internal", content: "Manifest for CRS-32 through CRS-35 Dragon cargo missions scheduled for 2025. Total upmass: 11,400 kg across four flights. Priority cargo includes replacement gyroscopes, COLBERT treadmill parts, and fresh food provisions.\n\nCRS-33 carries the new External Platform experiment suite including the Atmospheric Waves Experiment (AWE) and a prototype space debris tracking sensor.\n\nDownmass schedule includes 2,800 kg of completed experiment samples requiring cold-chain preservation. Special handling protocols apply to the biological samples from the rodent research facility." },
];

const categoryColors: Record<Category, string> = {
  Missions: "bg-[hsl(260,80%,55%)] text-white",
  Research: "bg-[hsl(200,90%,45%)] text-white",
  Reports: "bg-[hsl(170,70%,40%)] text-white",
  Archives: "bg-[hsl(30,80%,50%)] text-white",
};

const fileIcons: Record<string, React.ReactNode> = {
  pdf: <FileText className="h-10 w-10" />,
  doc: <File className="h-10 w-10" />,
  img: <FileImage className="h-10 w-10" />,
  xls: <FileSpreadsheet className="h-10 w-10" />,
};

const fileTypeLabels: Record<string, string> = {
  pdf: "PDF Document",
  doc: "Word Document",
  img: "Image File",
  xls: "Spreadsheet",
};

const DocumentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doc = documents.find((d) => d.id === Number(id));

  if (!doc) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[hsl(230,30%,6%)] text-white">
        <div className="text-center">
          <Rocket className="mx-auto mb-4 h-16 w-16 text-[hsl(260,40%,40%)]" />
          <h2 className="mb-2 text-2xl font-bold text-[hsl(220,20%,70%)]">Document Not Found</h2>
          <p className="mb-6 text-[hsl(220,15%,45%)]">This file may have drifted into a black hole.</p>
          <Button onClick={() => navigate("/documents")} variant="outline" className="border-[hsl(260,40%,35%)] bg-transparent text-[hsl(260,70%,75%)] hover:bg-[hsl(260,40%,20%)]">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Documents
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
      <div className="pointer-events-none absolute -top-32 right-0 h-[400px] w-[400px] rounded-full bg-[hsl(260,60%,25%)] opacity-15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-[350px] w-[350px] rounded-full bg-[hsl(200,80%,30%)] opacity-10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back button */}
        <Button
          onClick={() => navigate("/documents")}
          variant="ghost"
          className="mb-8 text-[hsl(220,20%,60%)] hover:bg-[hsl(230,20%,15%)] hover:text-white"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> All Documents
        </Button>

        {/* Header card */}
        <div className="mb-8 rounded-2xl border border-[hsl(230,20%,18%)] bg-[hsl(230,25%,10%)]/70 p-8 backdrop-blur-lg">
          <div className="flex items-start gap-6">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[hsl(260,50%,30%)] to-[hsl(230,30%,15%)] text-[hsl(260,80%,75%)]">
              {fileIcons[doc.fileType]}
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <Badge className={`${categoryColors[doc.category]} border-0`}>{doc.category}</Badge>
                <span className="flex items-center gap-1 text-xs text-[hsl(220,15%,45%)]">
                  <Lock className="h-3 w-3" /> {doc.classification}
                </span>
              </div>
              <h1 className="mb-2 text-3xl font-black tracking-tight sm:text-4xl">
                <span className="bg-gradient-to-r from-[hsl(200,90%,75%)] to-[hsl(260,80%,80%)] bg-clip-text text-transparent">
                  {doc.title}
                </span>
              </h1>
              <p className="text-[hsl(220,15%,55%)]">{doc.description}</p>
            </div>
          </div>

          {/* Metadata row */}
          <div className="mt-6 flex flex-wrap gap-6 border-t border-[hsl(230,20%,18%)] pt-6 text-sm text-[hsl(220,15%,50%)]">
            <span className="flex items-center gap-2"><User className="h-4 w-4 text-[hsl(260,50%,55%)]" /> {doc.author}</span>
            <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-[hsl(200,60%,50%)]" /> {doc.date}</span>
            <span className="flex items-center gap-2"><HardDrive className="h-4 w-4 text-[hsl(170,50%,45%)]" /> {doc.size}</span>
            <span className="flex items-center gap-2"><Tag className="h-4 w-4 text-[hsl(30,60%,50%)]" /> {fileTypeLabels[doc.fileType]}</span>
          </div>
        </div>

        {/* Content */}
        <div className="rounded-2xl border border-[hsl(230,20%,18%)] bg-[hsl(230,25%,10%)]/50 p-8 backdrop-blur-lg">
          <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-[hsl(220,20%,75%)]">
            <FileText className="h-5 w-5 text-[hsl(260,60%,60%)]" /> Document Contents
          </h2>
          <div className="space-y-4">
            {paragraphs.map((p, i) => (
              <p key={i} className="leading-relaxed text-[hsl(220,15%,60%)]">{p}</p>
            ))}
          </div>
        </div>

        {/* Action bar */}
        <div className="mt-8 flex justify-center gap-4">
          <Button className="bg-gradient-to-r from-[hsl(260,60%,45%)] to-[hsl(200,70%,45%)] font-semibold text-white hover:from-[hsl(260,60%,50%)] hover:to-[hsl(200,70%,50%)]">
            <Download className="mr-2 h-4 w-4" /> Download File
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

export default DocumentDetail;

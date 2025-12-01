import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import quickaiLogo from "@/assets/quickai-logo.png";
import quickchatLogo from "@/assets/quickchat-logo.png";
import iplDashboard from "@/assets/ipl-dashboard.png";
import ticketilleIcon from "@/assets/ticketille-icon.svg";
import safeworkIcon from "@/assets/safework-icon.svg";
import billsplitIcon from "@/assets/billsplit-icon.svg";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
  imageVariant?: "photo" | "icon";
}

const Projects = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "QuickAI",
      description: "Built an AI SaaS platform that enables users to generate images, blog content, and interact socially with a built-in community section.",
      tags: ["React", "Express", "Clerk", "PostgreSQL", "Gemini API"],
      image: quickaiLogo,
      link: "https://quick-ai-100.vercel.app/"
    },
    {
      id: 2,
      title: "Quick Chat",
      description: "Designed and developed a real-time full-stack messaging application with seamless communication features.",
      tags: ["MongoDB", "Express", "React", "Node.js"],
      image: quickchatLogo,
      link: "https://qchat-neon.vercel.app/login"
    },
    {
      id: 3,
      title: "IPL Data Analytics Dashboard",
      description: "Created an interactive analytics dashboard visualizing 18 seasons of IPL data, using data modeling and Power BI visual storytelling.",
      tags: ["Power BI", "DAX", "Data Modeling", "CSV"],
      image: iplDashboard,
      link: "https://app.powerbi.com/links/tOksSOA2lq?ctid=09dd7eb1-7285-45d9-a968-e347b77f73c9&pbi_source=linkShare"
    },
    {
      id: 4,
      title: "Ticketille",
      description: "Developed and contributed to an online ticket booking website with complete CRUD functionality, working as a Frontend Developer in a team of four.",
      tags: ["Next.js", "TypeScript", "Prisma ORM", "PostgreSQL"],
      image: ticketilleIcon,
      imageVariant: "icon",
      link: "https://github.com/reshinmuhamedv/ticketile"
    },
    {
      id: 5,
      title: "SafeWork Helmet Detection",
      description: "Led the ML track for a 4-member team to ship SafeWork—an end-to-end helmet detection and compliance assistant built in two weeks with YOLOv8 vision pipelines, Python services, and a React dashboard for live alerts.",
      tags: ["Python", "YOLOv8", "React", "Supabase"],
      image: safeworkIcon,
      imageVariant: "icon"
    },
    {
      id: 6,
      title: "BillSplit",
      description: "Modern web application that simplifies shared expense tracking for trips, apartments, and team events with instant splits, settlement insights, and a polished UI.",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
      image: billsplitIcon,
      imageVariant: "icon"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 md:px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-5xl md:text-6xl font-bold mb-3 tracking-tight">
            Featured Work
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl">
            A selection of projects that showcase my skills in web development, design, and creative problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="group overflow-hidden rounded-3xl border border-border/40 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] transition-all duration-500 hover:-translate-y-2 bg-card animate-in fade-in slide-in-from-bottom-8"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`relative overflow-hidden ${
                  project.imageVariant === "icon" ? "aspect-square bg-secondary/40" : "aspect-[4/3]"
                }`}
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  className={`w-full h-full transition-transform duration-700 ${
                    project.imageVariant === "icon"
                      ? "object-contain p-10 group-hover:scale-105"
                      : "object-cover group-hover:scale-110"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 p-2 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-110"
                  >
                    <ExternalLink className="w-5 h-5 text-accent-foreground" />
                  </a>
                )}
              </div>
              <CardContent className="p-5 space-y-3">
                <h3 className="text-xl font-semibold group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 text-xs bg-secondary rounded-full text-foreground/70 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

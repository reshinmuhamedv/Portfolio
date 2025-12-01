import { Button } from "@/components/ui/button";

const heroImages = [
  { src: "/photo_2025-12-01_14-36-00.jpg", offset: "mt-0", glow: "top-[-20px] left-[-20px]" },
  { src: "/photo_2025-12-01_14-36-07.jpg", offset: "mt-[-80px] ml-auto mr-8", glow: "bottom-[-10px] right-[-30px]" }
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden px-6 py-28 min-h-[90vh]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_60%)]" />
      <div className="relative max-w-6xl mx-auto grid gap-16 lg:grid-cols-[0.9fr_1.1fr] items-center">
        <div className="hidden lg:flex flex-col gap-10 animate-in fade-in slide-in-from-left-6 duration-1000">
          {heroImages.map((photo) => (
            <figure
              key={photo.src}
              className={`relative rounded-[32px] overflow-hidden border border-white/10 bg-card shadow-[0_30px_80px_rgba(0,0,0,0.45)] w-[85%] ${photo.offset}`}
            >
              <div
                className={`absolute ${photo.glow} w-28 h-28 bg-accent/20 blur-3xl rounded-full pointer-events-none`}
              />
              <img
                src={photo.src}
                alt="Hero collage"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </figure>
          ))}
        </div>

        <div className="space-y-9 text-right animate-in fade-in slide-in-from-right-6 duration-1000">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground/80">
              Crafting joyful software
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold leading-tight tracking-tight text-balance">
              Reshin Muhamed V
            </h1>
          </div>

          <p className="text-2xl md:text-3xl text-foreground/80 font-light max-w-3xl text-balance ml-auto">
            Full Stack Developer building scalable, user-focused digital solutions
          </p>

          <div className="flex flex-wrap items-center gap-4 justify-end">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-9 h-14 text-lg shadow-xl hover:shadow-2xl"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border border-foreground/20 hover:border-accent hover:text-accent px-9 h-14 text-lg"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get In Touch
            </Button>
          </div>

          
        </div>
      </div>
    </section>
  );
};

export default Hero;

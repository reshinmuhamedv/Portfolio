import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted");
  };

  return (
    <section id="contact" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-6xl md:text-7xl font-bold mb-4 tracking-tight">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's work together to create something amazing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <Card className="border-0 shadow-[var(--shadow-soft)] animate-in fade-in slide-in-from-left-8 duration-1000">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input 
                    id="name"
                    placeholder="Your name"
                    className="h-12 border-border/50 focus:border-accent"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input 
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="h-12 border-border/50 focus:border-accent"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <Textarea 
                    id="message"
                    placeholder="Tell me about your project..."
                    className="min-h-[150px] border-border/50 focus:border-accent resize-none"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
            <div className="space-y-6">
              <h3 className="text-3xl font-semibold">Let's Connect</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm always open to discussing new projects, creative ideas, 
                or opportunities to be part of your vision. Feel free to reach 
                out through the form or connect with me on social media.
              </p>
            </div>

            <div className="space-y-4">
              <a 
                href="mailto:reshinmohammed123@gmail.com"
                className="flex items-center gap-4 p-4 rounded-lg bg-card hover:bg-accent/10 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="font-medium">Email</div>
                  <div className="text-sm text-muted-foreground">reshinmohammed123@gmail.com</div>
                </div>
              </a>

              <div className="flex gap-4 pt-4">
                {[
                  { icon: Github, href: "https://github.com/reshinmuhamedv" },
                  { icon: Linkedin, href: "https://linkedin.com/in/reshin-muhamed-v" },
                  { icon: Twitter, href: "mailto:reshinmohammed123@gmail.com" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-card hover:bg-accent/10 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)]"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

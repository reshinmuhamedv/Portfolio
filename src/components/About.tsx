const About = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              About Me
            </h2>
            <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
              <p>
                I'm a passionate Full Stack Developer currently pursuing a B.Tech in Computer Science Engineering at Govt. Model Engineering College, Kochi. I enjoy building scalable and user-focused digital solutions using modern technologies like React, Node.js, Express, and PostgreSQL.
              </p>
              <p>
                My expertise spans both frontend and backend frameworks, allowing me to create comprehensive web applications from concept to deployment. I specialize in building responsive user interfaces and robust server-side architectures that work seamlessly together.
              </p>
              <p>
                My interest lies in building web applications, AI-powered platforms, and data-driven solutions that solve real-world problems. I'm always excited to learn new technologies and take on challenging projects that push my skills further.
              </p>
            </div>
          </div>
          
          <div className="animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-[var(--shadow-soft)]">
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=800&fit=crop" 
                alt="Workspace"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

       
      </div>
    </section>
  );
};

export default About;

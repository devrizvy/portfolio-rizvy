import HeroSequence from "@/components/HeroSequence";
import Link from "next/link";

const Github = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.5-1.4 6.5-7a4.6 4.6 0 0 0-1.39-3.2A4.2 4.2 0 0 0 19 3.5s-1.03-.3-3.03 1.2a10.8 10.8 0 0 0-5.5 0C8.47 3.2 7.43 3.5 7.43 3.5a4.2 4.2 0 0 0-.08 1.28 4.6 4.6 0 0 0-1.39 3.2c0 5.59 3.35 6.64 6.49 6.99A4.8 4.8 0 0 0 11.5 17.9V22"/><path d="M9 20c-5.5 1.5-5-3-7-3"/></svg>
);

const Linkedin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const Mail = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

const ArrowUpRight = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
);

const Code2 = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white/90">
      {/* Scroll-driven Canvas Sequence */}
      <HeroSequence />

      {/* The main content that follows the 400vh scroll sequence */}
      <div className="relative z-20 bg-[#050505] shadow-[0_-20px_40px_rgba(5,5,5,1)]">
        
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 space-y-32">
          
          {/* About Section */}
          <section id="about" className="max-w-3xl">
            <h3 className="text-sm font-mono text-blue-500 tracking-widest uppercase mb-8">01. About</h3>
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-white/80">
              I am a Full-Stack Developer with over a year of professional experience at Mangrove IT. 
              <span className="text-white"> Passionate about building products people love</span>, 
              I specialize in blurring the line between design and engineering, creating robust systems that feel effortless to use.
            </p>
          </section>

          {/* Experience Section */}
          <section id="experience">
            <h3 className="text-sm font-mono text-blue-500 tracking-widest uppercase mb-8">02. Experience</h3>
            <div className="border-l border-white/10 pl-8 ml-2 space-y-12">
              <div className="relative group">
                <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full border-4 border-[#050505] bg-blue-500 group-hover:scale-110 transition-transform" />
                <h4 className="text-2xl font-medium text-white/90">Web Developer</h4>
                <div className="text-blue-400 font-mono text-sm mt-1 mb-4">Mangrove IT · Last 1 Year</div>
                <p className="text-white/60 leading-relaxed max-w-2xl font-light">
                  Spearheaded the development of multiple high-visibility web applications. 
                  Collaborated closely with design and backend teams to modernize legacy codebases, 
                  optimize performance, and deliver seamless user experiences from database to client.
                </p>
              </div>
            </div>
          </section>

          {/* Skills Grid */}
          <section id="skills">
            <h3 className="text-sm font-mono text-blue-500 tracking-widest uppercase mb-8">03. Toolkit</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Next.js", "React", "Tailwind CSS", "Redux", 
                "TypeScript", "JavaScript", "GraphQL", "Express", 
                "MongoDB", "PostgreSQL", "Bun", "Jest",
                "Git", "Docker", "Bash", "Arc"
              ].map((skill) => (
                <div key={skill} className="bg-white/[0.02] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.04] transition-colors rounded-xl p-4 flex items-center space-x-3 group">
                  <Code2 className="w-5 h-5 text-white/20 group-hover:text-blue-400 transition-colors" />
                  <span className="text-sm font-medium text-white/70 group-hover:text-white/90 transition-colors">{skill}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section id="projects">
            <h3 className="text-sm font-mono text-blue-500 tracking-widest uppercase mb-8">04. Selected Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="group relative bg-[#0a0a0a] border border-white/5 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] flex flex-col">
                  {/* Mock Image Area */}
                  <div className="h-48 bg-gradient-to-br from-white/[0.05] to-transparent w-full border-b border-white/5 flex items-center justify-center p-6 text-white/10 group-hover:text-white/20 transition-colors">
                    <div className="w-full h-full border border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center font-mono text-xs uppercase tracking-widest text-center">
                      Project Mock <br/> (Media)
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-xl font-medium text-white/90">Featured Project 0{i}</h4>
                      <div className="flex space-x-2 text-white/40">
                        <Link href="#" className="hover:text-blue-400 transition-colors"><Github className="w-5 h-5" /></Link>
                        <Link href="#" className="hover:text-blue-400 transition-colors"><ArrowUpRight className="w-5 h-5" /></Link>
                      </div>
                    </div>
                    <p className="text-sm text-white/50 leading-relaxed font-light mb-6 flex-1">
                      {i === 1 ? "Enterprise resource planning system featuring robust access control, live data charts, and dynamic filtering." : 
                       i === 2 ? "A headless e-commerce store with an intuitive cart system built entirely on Next.js and integrated with Stripe." : 
                       "Interactive data visualization dashboard that processes thousands of records into meaningful insights via Canvas API."}
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-blue-400/80">
                      <span>React</span>
                      <span>Node.js</span>
                      <span>MongoDB</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="border-t border-white/5 pt-32 pb-24">
            <div className="flex flex-col md:flex-row justify-between gap-16">
              <div className="md:w-1/2">
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 mb-6">
                  SAY HELLO.
                </h2>
                <p className="text-xl text-white/50 font-light mb-12 max-w-md">
                  Whether you have an exciting project, a role to fill, or just want to chat over coffee, my inbox is always open.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="p-4 rounded-full bg-white/[0.03] hover:bg-blue-500 hover:text-white text-white/60 transition-all">
                    <Github className="w-6 h-6" />
                  </a>
                  <a href="#" className="p-4 rounded-full bg-white/[0.03] hover:bg-blue-500 hover:text-white text-white/60 transition-all">
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a href="mailto:hello@example.com" className="p-4 rounded-full bg-white/[0.03] hover:bg-blue-500 hover:text-white text-white/60 transition-all">
                    <Mail className="w-6 h-6" />
                  </a>
                </div>
              </div>

              <div className="md:w-1/2 flex items-center">
                <form className="w-full space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Name" 
                      className="w-full bg-white/[0.02] border border-white/10 rounded-lg p-4 text-white placeholder-white/30 focus:outline-none focus:border-blue-500 focus:bg-white/[0.05] transition-all font-light"
                    />
                    <input 
                      type="email" 
                      placeholder="Email" 
                      className="w-full bg-white/[0.02] border border-white/10 rounded-lg p-4 text-white placeholder-white/30 focus:outline-none focus:border-blue-500 focus:bg-white/[0.05] transition-all font-light"
                    />
                  </div>
                  <textarea 
                    placeholder="Your Message..." 
                    rows={4}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-lg p-4 text-white placeholder-white/30 focus:outline-none focus:border-blue-500 focus:bg-white/[0.05] transition-all font-light resize-none"
                  />
                  <button type="button" className="w-full bg-blue-600 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20 text-white font-medium px-8 py-4 rounded-lg transition-all tracking-wide">
                    SEND MESSAGE
                  </button>
                </form>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/5 py-8 text-center text-white/30 text-xs font-mono tracking-widest flex flex-col items-center justify-center space-y-2">
          <p>© {new Date().getFullYear()} DEVRIZVY. ALL RIGHTS RESERVED.</p>
          <p>BUILT WITH NEXT.JS & HTML CANVAS</p>
        </footer>
      </div>
    </main>
  );
}

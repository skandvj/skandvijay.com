import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ArrowUpRight } from 'lucide-react';

type Project = {
  title: string;
  summary: string;
  image: string;
  github?: string;
  demo?: string;
  tech: string[];
  role?: string;
};

const Projects: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const projects: Project[] = [
    {
      title: 'Protograms',
      summary:
        'World’s first try-in feed for AI products — discover, try in-place, and measure what converts',
      image: '/images/protograms-card.jpg',
      demo: 'https://protograms.com',
      tech: ['Founder', 'AI distribution', 'Product analytics', 'Web'],
      role: 'Founder',
    },
    {
      title: 'ChangeSafety',
      summary:
        'Open-source tool that maps what a code change affects and runs only the checks it needs',
      image: '/images/changesafety-card.jpg',
      github: 'https://github.com/skandvj/changesafety',
      demo: 'https://www.changesafety.com/',
      tech: ['Open source', 'Python', 'pytest', 'GitHub Actions'],
    },
    {
      title: 'Enablement Hub',
      summary:
        'Internal hub where teams find guides, playbooks, tools, and workflows in one place',
      image: '/images/enablement-hub.png',
      github: 'https://github.com/skandvj/enablement-hub',
      demo: 'https://enablement-hub-mocha.vercel.app',
      tech: ['TypeScript', 'Next.js', 'Supabase', 'PromptOps'],
    },
    {
      title: 'Figma MCP Bridge',
      summary:
        'MCP server connecting AI coding agents to live Figma design systems and tokens',
      image: '/images/figma-mcp-bridge.png',
      github: 'https://github.com/skandvj/figma-mcp-bridge',
      demo: 'https://figma-mcp-bridge.vercel.app',
      tech: ['TypeScript', 'MCP', 'Figma API'],
    },
    {
      title: 'RecruitMind',
      summary:
        'LangGraph hiring agent for workflows, job descriptions, and hiring plans',
      image: '/images/recruitmind-card.png',
      github: 'https://github.com/skandvj/hr-hiring-agent',
      tech: ['LangGraph', 'OpenAI', 'Streamlit', 'Python'],
    },
    {
      title: 'Duplicate Job Detection',
      summary:
        'Embedding-based system to detect duplicate LinkedIn job postings',
      image: '/images/jobdetection-card.png',
      github: 'https://github.com/skandvj/duplicate-job-posting-detection',
      tech: ['Sentence-Transformers', 'FAISS', 'Python'],
    },
    {
      title: 'RAG Document Search',
      summary: 'Retrieval-augmented search and QA over enterprise documents',
      image: '/images/rag-card.png',
      github:
        'https://github.com/skandvj/Retrieval-Augmented-Generation-RAG-System-for-NLP-Driven-Document-Search',
      tech: ['RAG', 'LLMs', 'Vector search'],
    },
    {
      title: 'SketchAI',
      summary:
        'Turns hand-drawn sketches into product-ready images with ControlNet',
      image: '/images/sketchai-card.png',
      github:
        'https://github.com/skandvj/SketchAI--Creates-Sketches-into-Product-Ready-Images',
      tech: ['Stable Diffusion', 'ControlNet', 'Python'],
    },
    {
      title: 'NewStory',
      summary: 'Agentic system for structured story and plot generation',
      image: '/images/newstory-card.png',
      github:
        'https://github.com/skandvj/AI-Agents-for-Illustrations-and-Story-Generation',
      tech: ['AI Agents', 'Generative AI'],
    },
  ];

  return (
    <section id="projects" className="section-pad bg-canvas-elevated">
      <div ref={ref} className="section-shell">
        <motion.div
          className="mb-12 lg:mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-ink tracking-tight mb-3">
            Projects
          </h2>
          <p className="text-lg text-ink-secondary max-w-2xl">
            Founding products and selected work across developer infrastructure,
            agents, and AI systems
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="group surface-card overflow-hidden"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.05 * index }}
            >
              <div className="aspect-[16/9] overflow-hidden bg-canvas-muted relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {project.role && (
                  <span className="absolute top-3 left-3 tag-chip !bg-ink !text-white !border-ink font-medium">
                    {project.role}
                  </span>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <h3 className="text-base font-semibold text-ink leading-snug">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2.5 flex-shrink-0 pt-0.5">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-ink transition-colors"
                        aria-label={`${project.title} demo`}
                      >
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-ink transition-colors"
                        aria-label={`${project.title} code`}
                      >
                        <Github size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-ink-secondary leading-snug mb-3 line-clamp-2">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

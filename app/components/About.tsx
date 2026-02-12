import { motion } from "motion/react";
import { Github, Linkedin } from "lucide-react";

const socials = [
  { name: "GitHub", href: "https://github.com/tristanDurden", icon: Github },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/dmitrii-leichenko-b06440109/", icon: Linkedin },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-muted">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold mb-4"
        >
          About Me
        </motion.h2>
        <p className="text-muted-foreground">
          I'm a passionate frontend developer with experience in React, Next.js, Tailwind CSS, and modern web technologies.
          I love building clean and user-friendly interfaces.
        </p>
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mt-6"
        >
          {socials.map(({ name, href, icon: Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon className="size-4" />
                <span className="text-sm">{name}</span>
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
} 
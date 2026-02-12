import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const portfolioItems = [
  {
    title: "NewGen - Marketing Agency",
    url: "https://www.newgen-usa.com/",
    thumbnail: "/newgen_thumbnail.png",
    description:
      "A modern marketing agency website built with Wix. First commercial project to start FrontEnd dev journey.",
  },
  {
    title: "X Clone",
    url: "https://x-clone-five-psi.vercel.app/",
    thumbnail: "/x-clone-thumbnail.png",
    description:
      "First big pet project. Using React and Nextjs as main libs. For now it s only FrontEnd. But I already work on BackEnd with database.",
  },
  {
    title: "Habit Hero Tracker",
    url: "https://habittracking.site",
    thumbnail: "/habit-hero-thumbnail.png",
    description: "Habit Hero is a cross-platform, mobile-friendly (fully responsive) habit tracking application built with Next.js and TypeScript. It uses MySQL via Prisma ORM for reliable data management and features synchronization across devices, with offline support for uninterrupted tracking. The interface is built with shadcn/ui components for a clean, modern user experience. The project is under active, ongoing development with continuous improvements and new features.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10 text-center">My Work</h2>
        <div className="grid md:grid-cols-3 gap-15">
          {portfolioItems.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block transition-transform hover:scale-105"
            >
              <Card className="h-full hover:shadow-xl transition-shadow cursor-pointer overflow-hidden">
                <div className="relative w-full h-48">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

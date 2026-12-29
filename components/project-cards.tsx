"use client"

import Image from "next/image"
import { useRef, type PointerEvent } from "react"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ViewerDialog } from "./viewer-dialog"
import { DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ProjectArt, type Illustration } from "./project-art"

type Project = {
  title: string
  role: string
  illustration: Illustration
  challenge: string
  approach: string
  outcome: string
  screenshot?: { src: string; alt: string }
}

const projects: Project[] = [
  {
    title: "Army Intelligence Application",
    role: "Lead Frontend Developer",
    illustration: "report",
    challenge: "Army users needed to enter intelligence information through structured forms and generate reports from their entries.",
    approach: "Designed the data entry and reporting workflow and led frontend development, making the technical and design decisions across the application.",
    outcome: "Users can complete forms and generate reports in the same application.",
  },
  {
    title: "Data Collection Software",
    role: "Software Architect & Project Lead",
    illustration: "terrain",
    challenge: "Users needed to review data from multiple sources on a map. Development also had to align with testing and collection events.",
    approach: "Designed a common format for the incoming data. Broke the work into tasks, assigned them across the team, and coordinated tests and collection events.",
    outcome: "Users can review data from different sources in one map-based interface.",
  },
  {
    title: "Stalker Setup Application",
    role: "Application Architect",
    illustration: "aircraft",
    challenge: "The setup process had to reflect how people actually configure Stalker in the field.",
    approach: "Gathered requirements directly from field users, then designed the application architecture around the steps they needed to complete during setup.",
    outcome: "The application guides users through Stalker configuration step by step.",
  },
  {
    title: "Delta Call Center Dashboard",
    role: "Cloud Migration Lead",
    illustration: "signal",
    challenge: "Delta Vacations needed to move its internal tools off local infrastructure. Call center employees also needed a clearer view of their own hours and performance.",
    approach: "Led a multinational team through the cloud migration and the transition from Classic ASP to .NET. Redesigned the personal dashboard as part of that work.",
    outcome: "Employees can check hours and track personal performance metrics in one place.",
  },
]

function tilt({ currentTarget: card, clientX, clientY, pointerType }: PointerEvent<HTMLDivElement>) {
  if (pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return
  const rect = card.getBoundingClientRect()
  card.style.setProperty("--pitch", `${(0.5 - (clientY - rect.top) / rect.height) * 5}deg`)
  card.style.setProperty("--yaw", `${((clientX - rect.left) / rect.width - 0.5) * 6}deg`)
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { title, role, illustration, screenshot, challenge, approach, outcome } = project
  const card = useRef<HTMLDivElement>(null)

  function setOrigin(dialog: HTMLDivElement | null) {
    if (!dialog || !card.current) return
    const rect = card.current.getBoundingClientRect()
    dialog.style.setProperty("--from-x", `${rect.left + rect.width / 2 - window.innerWidth / 2}px`)
    dialog.style.setProperty("--from-y", `${rect.top + rect.height / 2 - window.innerHeight / 2}px`)
  }

  return (
    <ViewerDialog id={`project:${title}`}>
      <Card ref={card} onPointerMove={tilt}>
        <ProjectArt kind={illustration} />
        <CardHeader>
          <p className="project-role">{role}</p>
          <h3>{title}</h3>
        </CardHeader>
        <CardContent className="project-footer">
          <span className="project-number" aria-hidden>{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
          <DialogTrigger asChild>
            <Button variant="link" aria-label={`View project details for ${title}`}>
              View project details <ArrowUpRight aria-hidden />
            </Button>
          </DialogTrigger>
        </CardContent>
      </Card>
      <DialogContent ref={setOrigin} variant="viewer" className="case-study">
        <div className="case-scroll" tabIndex={0} role="region" aria-label="Project details">
          <ProjectArt kind={illustration} />
          <div className="case-copy">
            <DialogDescription className="project-role">{role}</DialogDescription>
            <DialogTitle>{title}</DialogTitle>
            <h3>The Challenge</h3>
            <p>{challenge}</p>
            <h3>Design & Engineering</h3>
            <p>{approach}</p>
            <h3>Outcome</h3>
            <p>{outcome}</p>
            {screenshot && (
              <Image src={screenshot.src} alt={screenshot.alt} width={1200} height={675} sizes="(max-width: 700px) 90vw, 640px" />
            )}
          </div>
        </div>
      </DialogContent>
    </ViewerDialog>
  )
}

export function ProjectCards() {
  return (
    <div className="project-grid">
      {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
    </div>
  )
}

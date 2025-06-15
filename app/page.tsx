"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ChevronDown, ExternalLink, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect } from "react"

const websites = [
    {
        title: "Company Website",
        description: "Corporate website for Trinity Bend Solutions Inc, showcasing services and company information",
        image: "/sites/TBSI.png",
        technologies: ["TypeScript", "Next.js", "Tailwind CSS", "Node.js"],
        company: "Trinity Bend Solutions Inc",
        liveUrl: "https://www.trinitybend.com/",
        isPublic: true,
    },
    // {
    //     title: "Employee Dashboard",
    //     description: "Internal employee management system with HR integration, time tracking, and performance analytics",
    //     image: "/placeholder.svg?height=300&width=500",
    //     technologies: [".NET", "ORACLE", "jQuery", "Bootstrap", "chart.js"],
    //     isPublic: false,
    //     company: "Delta Vacations",
    // },
    {
        title: "Lightweight CMS",
        description: "Content management system for Hope Forest ND, enabling easy updates and content creation",
        liveUrl: "https://www.hopeforestnd.com/",
        image: "/sites/hopeforest.png",
        technologies: ["TypeScript", "Next.js", "Node.js", "Tailwind CSS", "Firebase", "Breeze API"],
        isPublic: true,
        company: "Hope Forest",
    },
    // {
    //     title: "Data Collection System",
    //     description: "Counter and Human Intelligence System for the US Army, providing secure data collection and management",
    //     image: "/placeholder.svg?height=300&width=500",
    //     technologies: ["Tornado", "TypeScript", "Leaflet", "Tailwind CSS", "Python", "MongoDB", "Next.js"],
    //     company: "US Army",
    //     isPublic: false,
    // },weigelsglobal
    {
        title: "Community Project Hub",
        description: "Community-driven project management system for Star Wars Armada, featuring project tracking and collaboration tools",
        image: "/sites/armada.png",
        technologies: ["TypeScript", "Tailwind CSS", "MySQL", "Next.js"],
        company: "Star Wars Armada",
        liveUrl: "https://www.armada.community/",
        isPublic: true,
    },
    {
        title: "Personal Blog",
        description: "A collection of blog posts and videos showcasing the latest news and updates from Weigel's Global.",
        image: "/sites/weigelsglobal.png",
        technologies: ["Ghost.org", "Handlebar", "G-Suite"],
        company: "Weigel's Global",
        liveUrl: "https://www.weigelsglobal.com/",
        isPublic: true,
    },
]

const creativeProjects = [
    {
        title: "Sumo Wrestling Robot",
        description: "Autonomous sumo wrestling robot built for college competition with custom sensors and strategic AI",
        image: "/placeholder.svg?height=300&width=500",
        technologies: ["Arduino", "C++", "Ultrasonic Sensors", "Motor Control", "3D Printing"],
        company: "College Engineering Project",
        details: "Competed in regional robotics competition - advanced to semifinals",
        hasVideo: true,
        type: "robotics",
        specifications: {
            weight: "3kg",
            dimensions: "20cm x 20cm x 15cm",
            sensors: "4x Ultrasonic, 2x Line Detection, IMU",
            actuators: "2x DC Motors, Custom Gripper",
        },
    },
    {
        title: "Strategic Fantasy Board Game",
        description:
            "Original strategy board game with custom artwork, balanced gameplay mechanics, and immersive fantasy theme",
        image: "/placeholder.svg?height=300&width=500",
        technologies: ["Game Design", "Adobe Illustrator", "Photoshop", "Playtesting", "Print Production"],
        company: "Independent Publishing",
        details: "Currently in final production phase - launching on Kickstarter Q2 2024",
        type: "boardgame",
        isPublishing: true,
        specifications: {
            players: "2-4 Players",
            duration: "45-90 Minutes",
            complexity: "Medium Strategy",
            components: "120+ Cards, Custom Board, Tokens",
        },
    },
    {
        title: "Cooperative Adventure Game",
        description:
            "Team-based board game featuring original character art, modular board design, and narrative-driven gameplay",
        image: "/placeholder.svg?height=300&width=500",
        technologies: ["Game Mechanics", "Character Design", "Adobe Creative Suite", "Prototype Testing"],
        company: "Independent Publishing",
        details: "In development - completed artwork and core mechanics testing",
        type: "boardgame",
        isPublishing: true,
        specifications: {
            players: "1-5 Players",
            duration: "60-120 Minutes",
            complexity: "Medium-Heavy Strategy",
            components: "Modular Board, 80+ Miniatures, Custom Dice",
        },
    },
]

const logos: { name: string; image: string }[] = [
    { name: "Nite Train Pizza", image: "/logos/Nite Train.png" },
    { name: "Quill Notes", image: "/logos/Quill.png" },
    { name: "Armada Community", image: "/logos/Armada Community.png" },
    { name: "Studio X", image: "/logos/studio-x.png" },
    { name: "Boom Shroom", image: "/logos/Boom Shroom.png" },
    { name: "Star Forge", image: "/logos/Star Forge.png" },
    { name: "Pops Desk", image: "/logos/Pops Desk.png" },
    { name: "Sea Snail", image: "/logos/Sea Snail.png" },
    { name: "Armada Legacy", image: "/logos/Legacy.png" },
    { name: "Martinzi", image: "/logos/martinzi.png" },
    { name: "E's Bakery", image: "/logos/Es.png" },
    { name: "Armada Nexus", image: "/logos/Nexus.png" },
    { name: "Evolution Saloon", image: "/logos/EVO.png" },
    { name: "Karma Convenience Store", image: "/logos/Karma.png" },
]

interface SectionProps {
    id: string
    children: React.ReactNode
    className?: string
}

const Section = (props: Readonly<SectionProps>) => {
    return (
        <section id={props.id} className={`px-4 py-24 flex flex-col items-center justify-center ${props.className}`}>
            <div className="max-w-4xl w-full mx-auto">
                {props.children}
            </div>
        </section>
    )
}

export default function Portfolio() {
    const [currentLogoIndex, setCurrentLogoIndex] = useState(0)
    const [year, setYear] = useState<number | null>(null)

    useEffect(() => {
        setYear(new Date().getFullYear())
    }, [])

    const nextLogo = () => {
        setCurrentLogoIndex((prev) => (prev + 1) % logos.length)
    }

    const prevLogo = () => {
        setCurrentLogoIndex((prev) => (prev - 1 + logos.length) % logos.length)
    }

    const [logoCount, setLogoCount] = useState(3)

    useEffect(() => {
        const handleResize = () => {
            setLogoCount(window.innerWidth > 768 ? 3 : 4)
        };
        window.addEventListener("resize", handleResize)
        handleResize()
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const getVisibleLogos = () => {
        const visible = []

        for (let i = 0; i < logoCount; i++) {
            const index = (currentLogoIndex + i) % logos.length
            visible.push(logos[index])
        }

        return visible
    }

    return (
        <div className="min-h-screen bg-background w-screen flex flex-col justify-center">
            <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex justify-between items-center px-6 py-4 shadow-md">
                <Link href="/" className="text-xl font-bold flex items-center gap-2">
                    <Image src="/logo.svg" alt="Logo" height={26} width={26} />
                </Link>

                <div className="items-center space-x-6 hidden md:flex">
                    <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">
                        About
                    </Link>

                    <Link href="#projects" className="text-sm font-medium hover:text-primary transition-colors">
                        Websites
                    </Link>

                    <Link href="#logos" className="text-sm font-medium hover:text-primary transition-colors">
                        Logos
                    </Link>

                    <Link href="#creative" className="text-sm font-medium hover:text-primary transition-colors">
                        Creative Projects
                    </Link>

                    <Button
                        variant="outline"
                        size="sm"
                        asChild
                    >
                        <a href="mailto:forrest.weigel@gmail.com" target="#">
                            <Mail className="mr-2 h-4 w-4" />
                            Contact
                        </a>
                    </Button>
                </div>
            </nav>

            <Section id="hero" className="bg-gradient-to-b from-primary to-secondary">
                <div className="container h-[calc(100vh-16rem)] flex items-center justify-center relative">
                    <div className="mx-auto max-w-3xl text-center">
                        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-background">
                            Full-Stack Developer & Graphic Designer
                        </h1>

                        <p className="mt-6 text-lg font-bold">
                            Creating beautiful, functional websites and memorable brand identities. Combining technical expertise with
                            creative vision to bring ideas to life.
                        </p>
                    </div>

                    <ChevronDown className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 h-8 w-8 text-background animate-bounce" />
                </div>
            </Section>

            <Section id="about" className="pt-36">
                <div className="grid gap-8 lg:grid-cols-2 items-center">
                    <Image
                        src="/headshot.jpg"
                        alt="Profile"
                        width={400}
                        height={400}
                        className="rounded-2xl object-cover"
                    />

                    <div className="space-y-6">
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">About Me</h2>
                            <p className="mt-2 text-lg text-muted-foreground">
                                I am passionate about creating digital experiences that make a difference
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-3">Hello, I'm Forrest Weigel!</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                I am a full-stack developer and graphic designer with 5+ years of experience creating digital
                                solutions that combine functionality with beautiful design. I specialize in modern web technologies
                                and have a passion for crafting memorable brand identities.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-2">Technical Skills</h4>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    "React",
                                    "Next.js",
                                    "TypeScript",
                                    "Node.js",
                                    "ORACLE",
                                    "Tailwind CSS",
                                    "Figma",
                                    "Adobe Creative Suite",
                                    "Python"
                                ].sort().map((skill) => (
                                    <Badge key={skill} variant="secondary">
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                Minot, ND
                            </div>

                            <div className="flex items-center gap-1">
                                <Mail className="h-4 w-4" />
                                forrest.weigel@gmail.com
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            <Section id="projects">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Websites I've Built</h2>
                    <p className="mt-2 text-lg text-muted-foreground">
                        A selection of web applications, systems, and engineering projects I've developed
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    {websites.map((website, index) => (
                        <Card key={index} className="overflow-hidden group shadow-md hover:shadow-lg transition-shadow">
                            <div className="aspect-video overflow-hidden relative border-b">
                                <Image
                                    src={website.image || "/placeholder.svg"}
                                    alt={website.title}
                                    width={500}
                                    height={300}
                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                                />

                                {!website.isPublic && (
                                    <div className="absolute top-3 left-3">
                                        <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
                                            Internal Project
                                        </Badge>
                                    </div>
                                )}
                            </div>

                            <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                    {website.title}
                                    <div className="flex gap-2">
                                        {website.isPublic ? (
                                            <>
                                                <Button size="sm" variant="outline" asChild>
                                                    <Link href={website.liveUrl ?? ''}>
                                                        <ExternalLink className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                            </>
                                        ) : (
                                            <Badge variant="outline" className="text-xs">
                                                Private Repository
                                            </Badge>
                                        )}
                                    </div>
                                </CardTitle>

                                <CardDescription>{website.description}</CardDescription>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">
                                        <span className="font-medium">Company:</span> {website.company}
                                    </p>
                                </div>
                            </CardHeader>

                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {website.technologies.map((tech) => (
                                        <Badge key={tech} variant="outline">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Section>

            <Section id="logos">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">My Logo Designs</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-1 grid-nowrap gap-4 w-full">
                    {getVisibleLogos().map((logo, index) => (
                        <div key={`${logo.name}-${index}`} className="group cursor-pointer">
                            <div className="aspect-square bg-white shadow-lg group-hover:shadow-md transition-all duration-300 group-hover:scale-105 border border-gray-100">
                                <Image
                                    src={logo.image || "/placeholder.svg"}
                                    alt={logo.name}
                                    width={300}
                                    height={300}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <p className="text-center mt-2 text-sm font-medium text-muted-foreground">{logo.name}</p>
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-center gap-2 mt-4">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={prevLogo}
                        className="z-10 h-10 w-10 border-none bg-white hover:bg-gray-50"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </Button>

                    <div className="flex justify-center gap-2">
                        {logos.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentLogoIndex(index)}
                                className={`w-2.5 h-2.5 rounded-full transition-colors ${index === currentLogoIndex ? "bg-primary" : "bg-muted-foreground/30"
                                    }`}
                            />
                        ))}
                    </div>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={nextLogo}
                        className="z-10 h-10 w-10 border-none bg-white hover:bg-gray-50"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </Button>
                </div>
            </Section>

            {/* <Section id="creative">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Creative Projects</h2>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Robotics engineering and board game design projects showcasing technical and creative skills
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-1 max-w-4xl mx-auto">
                    {creativeProjects.map((project, index) => (
                        <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
                            <div className="grid md:grid-cols-2 gap-0">
                                <div className="aspect-video md:aspect-square overflow-hidden relative">
                                    <Image
                                        src={project.image || "/placeholder.svg"}
                                        alt={project.title}
                                        width={500}
                                        height={300}
                                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                                    />

                                    {project.hasVideo && (
                                        <div className="absolute bottom-3 right-3">
                                            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                                                📹 Video Available
                                            </Badge>
                                        </div>
                                    )}

                                    <div className="absolute top-3 left-3">
                                        <Badge
                                            variant="secondary"
                                            className={
                                                project.type === "robotics"
                                                    ? "bg-blue-100 text-blue-800 border-blue-200"
                                                    : "bg-purple-100 text-purple-800 border-purple-200"
                                            }
                                        >
                                            {project.type === "robotics" ? "Robotics" : "Board Game"}
                                        </Badge>
                                    </div>

                                    {project.isPublishing && (
                                        <div className="absolute top-3 right-3">
                                            <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200">
                                                Publishing Soon
                                            </Badge>
                                        </div>
                                    )}
                                </div>

                                <div className="p-6 flex flex-col justify-between">
                                    <div>
                                        <CardHeader className="p-0 mb-4">
                                            <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                                            <CardDescription className="text-base">{project.description}</CardDescription>
                                        </CardHeader>

                                        <div className="space-y-4 mb-6">
                                            <div>
                                                <p className="text-sm text-muted-foreground">
                                                    <span className="font-medium">Project:</span> {project.company}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    <span className="font-medium">Status:</span> {project.details}
                                                </p>
                                            </div>

                                            {project.specifications && (
                                                <div>
                                                    <h4 className="font-semibold mb-2 text-sm">
                                                        {project.type === "robotics" ? "Technical Specifications" : "Game Details"}
                                                    </h4>
                                                    <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                                                        {project.type === "robotics" ? (
                                                            <>
                                                                <div>
                                                                    <span className="font-medium">Weight:</span> {project.specifications.weight}
                                                                </div>
                                                                <div>
                                                                    <span className="font-medium">Size:</span> {project.specifications.dimensions}
                                                                </div>
                                                                <div className="col-span-2">
                                                                    <span className="font-medium">Sensors:</span> {project.specifications.sensors}
                                                                </div>
                                                                <div className="col-span-2">
                                                                    <span className="font-medium">Actuators:</span> {project.specifications.actuators}
                                                                </div>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <div>
                                                                    <span className="font-medium">Players:</span> {project.specifications.players}
                                                                </div>
                                                                <div>
                                                                    <span className="font-medium">Duration:</span> {project.specifications.duration}
                                                                </div>
                                                                <div className="col-span-2">
                                                                    <span className="font-medium">Complexity:</span> {project.specifications.complexity}
                                                                </div>
                                                                <div className="col-span-2">
                                                                    <span className="font-medium">Components:</span> {project.specifications.components}
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <Badge key={tech} variant="outline" className="text-xs">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </Section> */}

            <footer className="border-t py-12 flex flex-col items-center justify-center">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="text-center md:text-left mb-4 md:mb-0">
                        <p className="text-sm text-muted-foreground">
                            © {year} Forrest Weigel. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, HelpCircle, Target, BrainCircuit, MessageSquare, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const recruiters = [
  { name: "Google", logo: "/logos/google.svg" },
  { name: "Microsoft", logo: "/logos/microsoft.svg" },
  { name: "Amazon", logo: "/logos/amazon.svg" },
  { name: "Infosys", logo: "/logos/infosys.svg" },
  { name: "Wipro", logo: "/logos/wipro.svg" },
  { name: "TCS", logo: "/logos/tcs.svg" },
  { name: "Cognizant", logo: "/logos/cognizant.svg" },
  { name: "Capgemini", logo: "/logos/capgemini.svg" },
];

const featureCards = [
  {
    title: "Placement Drives",
    href: "/drives",
    icon: Target,
    description: "Explore upcoming and active recruitment drives from top companies.",
    bgColor: "bg-blue-900/30",
    iconColor: "text-blue-400"
  },
  {
    title: "Resources",
    href: "/resources",
    icon: FileText,
    description: "Access training videos, resume templates, and interview guides.",
    bgColor: "bg-green-900/30",
    iconColor: "text-green-400"
  },
  {
    title: "Question Bank",
    href: "/qbank",
    icon: HelpCircle,
    description: "Practice with a vast collection of categorized interview questions.",
    bgColor: "bg-purple-900/30",
    iconColor: "text-purple-400"
  },
  {
    title: "Announcements",
    href: "/announcements",
    icon: Megaphone,
    description: "Stay updated with the latest news from the placement office.",
    bgColor: "bg-orange-900/30",
    iconColor: "text-orange-400"
  },
  {
    title: "TJIT PO's Coach",
    href: "/interview-coach",
    icon: BrainCircuit,
    description: "Get AI-powered interview coaching for any domain.",
    bgColor: "bg-red-900/30",
    iconColor: "text-red-400"
  },
  {
    title: "TJIT PO's Chatbot",
    href: "/chatbot",
    icon: MessageSquare,
    description: "Get instant answers to your placement-related questions.",
    bgColor: "bg-yellow-900/30",
    iconColor: "text-yellow-400"
  },
];

export default function Home() {
  return (
      <div className="flex flex-col">
        {/* Hero Section */}
        <section className="relative w-full h-auto min-h-[calc(100vh-80px)] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative container mx-auto flex h-full flex-col items-center justify-center text-center text-white px-4 z-10 py-20">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mt-4 animate-fade-in-up">
              Shape Your Future, Start Your Career
            </h1>
            <p className="mt-6 max-w-3xl text-lg text-gray-200 animate-fade-in-up animation-delay-300">
              The TJIT Placement Office is your partner in success. We connect talented students with leading companies, providing the resources and support you need to launch a rewarding career.
            </p>
            <div className="mt-8 animate-fade-in-up animation-delay-600">
              <Button asChild size="lg" className="bg-destructive hover:bg-destructive/90 text-destructive-foreground font-bold">
                <Link href="/drives">
                  Explore Openings <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* New Heading */}
        <section className="bg-background py-12 sm:py-16 text-center animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">Simming Think</h2>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">Your comprehensive portal for career excellence.</p>
        </section>

        {/* Recruiters Marquee Section */}
        <section className="bg-background py-8 sm:py-12 animate-fade-in-up animation-delay-200">
          <div className="container mx-auto">
            <h3 className="text-center text-2xl font-semibold text-white/90 mb-8">Our Esteemed Recruiters</h3>
            <div className="relative w-full overflow-hidden">
              <div className="flex animate-marquee">
                {[...recruiters, ...recruiters].map((recruiter, index) => (
                  <div key={index} className="flex-shrink-0 w-48 h-24 mx-4 flex items-center justify-center p-4 glassmorphism rounded-lg">
                    <Image
                      src={recruiter.logo}
                      alt={`${recruiter.name} Logo`}
                      width={120}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Section */}
        <section className="bg-background py-12 smpy-16 lg:py-20 animate-fade-in-up animation-delay-400">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featureCards.map((feature) => (
                <Link href={feature.href} key={feature.title}>
                  <Card className={`glassmorphism text-white border-white/20 h-full flex flex-col items-center text-center p-6 transition-transform hover:scale-105 hover:border-primary/50 ${feature.bgColor}`}>
                    <div className={`rounded-full p-4 bg-white/10 mb-4`}>
                        <feature.icon className={`h-8 w-8 ${feature.iconColor}`} />
                    </div>
                    <CardHeader className="p-0">
                      <CardTitle>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 mt-2 flex-grow">
                      <p className="text-sm text-white/70">{feature.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
  );
}

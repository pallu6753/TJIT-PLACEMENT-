
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, MessageSquare, ArrowRight } from "lucide-react";
import Link from "next/link";

const aiServices = [
  {
    title: "TJIT PO's Coach",
    description: "Sharpen your interview skills with AI-generated questions tailored to any domain. Practice follow-up questions and get ready for the real thing.",
    href: "/interview-coach",
    icon: BrainCircuit,
    color: "text-red-400",
    bgColor: "bg-red-900/30",
  },
  {
    title: "TJIT PO's Chatbot",
    description: "Get instant, 24/7 answers to your questions about placement processes, company information, and career guidance from our friendly AI assistant.",
    href: "/chatbot",
    icon: MessageSquare,
    color: "text-yellow-400",
    bgColor: "bg-yellow-900/30",
  },
];

export default function PlacementOfficePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Placement Office Hub</h1>
        <p className="mt-2 text-lg text-white/80">Facilities, services, and contact information.</p>
      </div>
      
      {/* AI Services Section */}
      <div className="mt-16">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">AI-Powered Services</h2>
            <p className="mt-2 text-lg text-white/80">Leveraging artificial intelligence to boost your career readiness.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {aiServices.map((service) => (
                <Link href={service.href} key={service.title} className="group">
                    <Card className={`glassmorphism text-white border-white/20 h-full flex flex-col p-6 transition-transform hover:scale-105 hover:border-primary/50 ${service.bgColor}`}>
                        <CardHeader className="flex-row items-center gap-4 p-0">
                            <div className={`p-3 rounded-full bg-white/10`}>
                                <service.icon className={`h-8 w-8 ${service.color}`} />
                            </div>
                            <CardTitle className="text-2xl">{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 mt-4 flex-grow">
                            <p className="text-white/80">{service.description}</p>
                        </CardContent>
                        <div className="p-0 mt-4 flex justify-end">
                            <div className="flex items-center text-sm font-semibold text-white/70 group-hover:text-white">
                                Go to {service.title}
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </div>
                        </div>
                    </Card>
                </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Calendar, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function PlacementDrivesPage() {
    const tjitBuilding = PlaceHolderImages.find(p => p.id === 'tjit-building');

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Placement Drives</h1>
        <p className="mt-2 text-lg text-white/80">Upcoming and active recruitment drives.</p>
      </div>
      
      {/* Current Drive Highlight */}
      <div className="mt-12">
        <Card className="glassmorphism text-white border-blue-400/50 overflow-hidden">
            <div className="bg-blue-800/60 p-6 md:p-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white">POOL CAMPUS DRIVE FOR 2025 BATCH</h2>
                <p className="mt-4 text-xl md:text-2xl font-semibold text-yellow-300">Your Future Starts Here! Connecting Talent with Opportunity</p>
            </div>
            <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <div className="space-y-4 text-lg">
                        <div className="flex items-center gap-4">
                            <Calendar className="h-6 w-6 text-blue-300" />
                            <span><span className="font-semibold">Date:</span> Monday, Nov 3rd, 2025</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Clock className="h-6 w-6 text-blue-300" />
                            <span><span className="font-semibold">Time:</span> 9:00 AM</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <MapPin className="h-6 w-6 text-blue-300" />
                             <Link href="https://maps.app.goo.gl/9deLTcYaB4b9WJq5A" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 underline transition-colors">
                                <span className="font-semibold">Location:</span> T. John Institute of Technology
                            </Link>
                        </div>
                    </div>
                     <Button asChild className="mt-8 w-full md:w-auto bg-red-600 hover:bg-red-700 text-lg">
                        <Link href="/signup">Register Now</Link>
                    </Button>
                </div>
                <div>
                    {tjitBuilding && (
                        <Image 
                            src={tjitBuilding.imageUrl}
                            alt={tjitBuilding.description}
                            width={600}
                            height={400}
                            className="rounded-lg object-cover w-full h-full shadow-2xl"
                            data-ai-hint={tjitBuilding.imageHint}
                        />
                    )}
                </div>
            </div>
        </Card>
      </div>

      {/* Other content will go here */}
    </div>
  );
}

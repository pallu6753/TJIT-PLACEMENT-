'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, MessageSquare, PlayCircle } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

const videos = [
  { title: "Orientation On Campus Placement Process", url: "https://drive.google.com/file/d/144UWsI1f4sQaKaNTrCyKwpUqyoqEnVon/view?usp=drivesdk" },
  { title: "How To Crack Interview", url: "https://drive.google.com/file/d/14qMZmxllHtBzlz2lTqjC8T5Zgxtrt3kG/view?usp=drivesdk" },
  { title: "Online Test, Multiple Clients", url: "https://drive.google.com/file/d/12csQ71YuAnSoNcybsADC8nbDDIpNksIj/view?usp=drivesdk" },
  { title: "Client Selection Process", url: "https://drive.google.com/file/d/1spCAIZOkwU8khHclPrMYABagItf2lYUk/view?usp=drivesdk" },
  { title: "Assessment, Training, Outsourcing", url: "https://drive.google.com/file/d/1mxnVHFquU81tgOnda5brhAOUSZqEdgOO/view?usp=drivesdk" },
  { title: "Campus Hiring :- Dhee Coding Labs", url: "https://drive.google.com/file/d/1OjT_ZJZCvmQ02MWf8_McfiJq-qGl4dpk/view?usp=drivesdk" },
  { title: "How To Crack Aptitude Test & Tech Interview", url: "https://drive.google.com/file/d/19LkUPYsuIUT3Wxbw3_1BWoLrF_v6VSoR/view?usp=drivesdk" },
  { title: "Campus Hiring :- PIE Infotech", url: "https://drive.google.com/file/d/1Bld2W2kkWfSiepZ2KopxGmY_3rP6NzFe/view?usp=drivesdk" },
  { title: "YouTube: Placement Preparation", url: "https://youtu.be/cHXeDr8zhDA" },
];

const downloadables = [
  {
    title: "Resume Template",
    description: "Professional resume template designed for campus placements",
    bgColor: "bg-blue-900/40",
    buttonColor: "bg-blue-600 hover:bg-blue-700",
    iconColor: "text-blue-400",
  },
  {
    title: "Aptitude Guide",
    description: "Comprehensive guide for aptitude test preparation",
    bgColor: "bg-green-900/40",
    buttonColor: "bg-green-600 hover:bg-green-700",
    iconColor: "text-green-400",
  },
  {
    title: "Interview Tips",
    description: "Essential tips and strategies for cracking interviews",
    bgColor: "bg-purple-900/40",
    buttonColor: "bg-purple-600 hover:bg-purple-700",
    iconColor: "text-purple-400",
  },
];

export default function ResourcesPage() {
  const { toast } = useToast();

  const handleDownloadClick = () => {
    toast({
      title: "Request Received",
      description: "Thank you! We will reach you soon.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Resources</h1>
        <p className="mt-2 text-lg text-white/80">TJIT Placement Training Videos and Guides.</p>
      </div>

      {/* Downloadable Resources Section */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {downloadables.map((item) => (
          <Card key={item.title} className={`glassmorphism border-white/20 text-white flex flex-col text-center items-center p-6 ${item.bgColor}`}>
             <div className={`rounded-full p-4 bg-white/10 mb-4`}>
                <FileText className={`h-8 w-8 ${item.iconColor}`} />
            </div>
            <CardHeader className="p-0">
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 mt-2 flex-grow flex flex-col items-center">
              <p className="text-sm text-white/70 mb-4">{item.description}</p>
              <Button onClick={handleDownloadClick} className={`${item.buttonColor} mt-auto text-white`}>
                <Download className="mr-2 h-4 w-4" /> Download
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Training Videos Section */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">Training Videos</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <Link href={video.url} key={video.title} target="_blank" rel="noopener noreferrer">
              <Card className="glassmorphism text-white border-white/20 h-full flex flex-col hover:bg-white/20 transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <PlayCircle className="h-8 w-8 text-white/80" />
                    <span>{video.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex items-end">
                  <p className="text-sm text-white/60">Click to watch video</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

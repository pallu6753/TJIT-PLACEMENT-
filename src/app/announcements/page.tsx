import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Megaphone, Calendar } from "lucide-react";

const announcements = [
  {
    title: "Infosys Campus Drive 2025 Batch",
    date: "October 20, 2025",
    content: "Infosys will be conducting a virtual campus recruitment drive for the 2025 graduating batch. All eligible students are requested to register.",
    bgColor: "bg-blue-900/30",
    borderColor: "border-blue-500/50",
    textColor: "text-blue-300",
  },
  {
    title: "Pre-Placement Talk by TCS",
    date: "October 15, 2025",
    content: "Tata Consultancy Services (TCS) will be conducting a pre-placement talk to discuss their company culture, roles, and hiring process.",
    bgColor: "bg-purple-900/30",
    borderColor: "border-purple-500/50",
    textColor: "text-purple-300",
  },
  {
    title: "Resume Submission Deadline",
    date: "October 10, 2025",
    content: "The final deadline for submitting your updated resumes to the placement office portal is October 10th. No submissions will be accepted after this date.",
    bgColor: "bg-yellow-900/30",
    borderColor: "border-yellow-500/50",
    textColor: "text-yellow-300",
  },
  {
    title: "Aptitude Test Workshop",
    date: "October 5, 2025",
    content: "A workshop on 'How to Crack Aptitude Tests' will be held in the main auditorium. Attendance is mandatory for all registered students.",
    bgColor: "bg-green-900/30",
    borderColor: "border-green-500/50",
    textColor: "text-green-300",
  },
];

export default function AnnouncementsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="text-center mb-12">
        <div className="inline-block rounded-full p-4 bg-orange-900/30 mb-4">
          <Megaphone className="h-10 w-10 text-orange-400" />
        </div>
        <h1 className="text-4xl font-bold">Announcements</h1>
        <p className="mt-2 text-lg text-white/80">Important updates and notifications from the Placement Office.</p>
      </div>
      
      <div className="max-w-4xl mx-auto space-y-8">
        {announcements.map((item, index) => (
          <Card key={index} className={`glassmorphism text-white ${item.borderColor} ${item.bgColor}`}>
            <CardHeader>
              <CardTitle className="text-2xl">{item.title}</CardTitle>
              <div className="flex items-center text-sm pt-2 text-white/70">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{item.date}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-white/90">{item.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

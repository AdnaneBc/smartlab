import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FlaskConical, Microscope, Package, Lightbulb } from "lucide-react";

const expertiseAreas = [
  {
    icon: FlaskConical,
    title: "Aménagement",
    description: "Conception et réalisation complète de vos espaces de laboratoire selon les normes internationales.",
    color: "from-[#005DAB] to-[#005DAB]/80",
  },
  {
    icon: Microscope,
    title: "Équipements",
    description: "Large gamme d'équipements scientifiques et médicaux de haute qualité pour tous vos besoins.",
    color: "from-[#00C4FF] to-[#00C4FF]/80",
  },
  {
    icon: Package,
    title: "Consommables",
    description: "Fourniture de consommables médicaux et scientifiques certifiés pour vos activités quotidiennes.",
    color: "from-[#005DAB] to-[#00C4FF]",
  },
  {
    icon: Lightbulb,
    title: "Conseil",
    description: "Expertise technique et accompagnement personnalisé pour optimiser vos projets de laboratoire.",
    color: "from-[#00C4FF] to-[#005DAB]",
  },
];

export default function ExpertiseSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos Domaines d&apos;Expertise
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des solutions complètes pour tous vos besoins en laboratoire
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseAreas.map((area, index) => (
            <Card 
              key={index} 
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <CardHeader>
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${area.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <area.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">{area.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600">
                  {area.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Aménagement Clé-en-Main",
    description: "Conception complète et réalisation de vos espaces de laboratoire selon vos spécifications.",
    features: ["Étude préalable", "Design sur-mesure", "Installation complète", "Certification"],
  },
  {
    title: "Mobilier Scientifique",
    description: "Mobilier de laboratoire sur-mesure répondant aux normes de sécurité et d'ergonomie.",
    features: ["Sur-mesure", "Normes ISO", "Haute qualité", "Installation"],
  },
  {
    title: "Équipements Médicaux",
    description: "Large gamme d'équipements médicaux et scientifiques de dernière génération.",
    features: ["Gamme complète", "Haute précision", "Maintenance", "Formation"],
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des solutions complètes pour tous vos besoins
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 rounded-full bg-[#00C4FF] mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


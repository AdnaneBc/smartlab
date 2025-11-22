import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Wrench, Sofa, Microscope, Package, Lightbulb, Settings } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Aménagement Laboratoires Clé-en-Main",
    description: "Conception complète et réalisation de vos espaces de laboratoire selon les normes internationales.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    features: [
      "Étude préalable et analyse des besoins",
      "Design 3D et plans détaillés",
      "Installation complète par équipes certifiées",
      "Certification et conformité aux normes",
    ],
  },
  {
    icon: Sofa,
    title: "Mobilier Scientifique Sur-Mesure",
    description: "Mobilier de laboratoire personnalisé répondant aux normes de sécurité et d'ergonomie.",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80",
    features: [
      "Conception sur-mesure selon vos besoins",
      "Matériaux résistants et conformes",
      "Installation professionnelle",
      "Maintenance et SAV",
    ],
  },
  {
    icon: Microscope,
    title: "Équipements Médicaux",
    description: "Large gamme d'équipements médicaux et scientifiques de dernière génération.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    features: [
      "Gamme complète d'équipements",
      "Haute précision et fiabilité",
      "Formation des utilisateurs",
      "Maintenance préventive",
    ],
  },
  {
    icon: Package,
    title: "Consommables",
    description: "Fourniture de consommables médicaux et scientifiques certifiés pour vos activités.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&q=80",
    features: [
      "Produits certifiés et conformes",
      "Stock disponible en continu",
      "Livraison rapide",
      "Prix compétitifs",
    ],
  },
  {
    icon: Lightbulb,
    title: "Conseil & Études Techniques",
    description: "Expertise technique et accompagnement personnalisé pour optimiser vos projets.",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80",
    features: [
      "Audit et analyse technique",
      "Conseil en optimisation",
      "Études de faisabilité",
      "Accompagnement personnalisé",
    ],
  },
  {
    icon: Settings,
    title: "Maintenance",
    description: "Services de maintenance préventive et corrective pour tous vos équipements.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    features: [
      "Maintenance préventive",
      "Intervention rapide",
      "Pièces de rechange",
      "Support technique 24/7",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-r from-[#005DAB] to-[#00C4FF] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos Services</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Des solutions complètes pour tous vos besoins en laboratoire
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 bg-cover bg-center" style={{ backgroundImage: `url(${service.image})` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#005DAB] to-[#00C4FF] flex items-center justify-center mb-4">
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl text-white mb-2">{service.title}</CardTitle>
                  </div>
                </div>
                <CardHeader>
                  <CardDescription className="text-base text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-[#00C4FF] mr-3 mt-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full bg-[#005DAB] hover:bg-[#005DAB]/90">
                    <Link href="/contact">
                      Demander un devis
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Besoin d&apos;un service personnalisé ?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de vos besoins spécifiques et obtenir une solution sur-mesure.
          </p>
          <Button asChild size="lg" className="bg-[#005DAB] hover:bg-[#005DAB]/90">
            <Link href="/contact">
              Contactez-nous
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}


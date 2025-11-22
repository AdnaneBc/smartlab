import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

const projects: Record<string, any> = {
  "1": {
    title: "Laboratoire de Biologie Médicale",
    category: "Biologie",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80",
    description: "Aménagement complet d'un laboratoire de biologie médicale de 500m² avec équipements de pointe.",
    fullDescription: "Ce projet consistait en l'aménagement complet d'un laboratoire de biologie médicale moderne de 500m². Nous avons conçu et installé un espace optimisé avec des zones dédiées à chaque type d'analyse, respectant les normes ISO 15189 et les exigences de sécurité biologique.",
    equipment: ["Microscopes électroniques", "Centrifugeuses haute performance", "Analyseurs automatiques", "Systèmes de stockage réfrigérés", "Hottes de sécurité biologique"],
    specifications: {
      "Surface": "500 m²",
      "Durée": "6 mois",
      "Normes": "ISO 15189, NF EN 12469",
      "Zones": "Préparation, Analyse, Stockage, Administration",
    },
  },
  "2": {
    title: "Laboratoire Pharmaceutique",
    category: "Pharmaceutique",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1200&q=80",
    description: "Conception et installation d'un laboratoire pharmaceutique conforme aux normes GMP.",
    fullDescription: "Réalisation d'un laboratoire pharmaceutique de 800m² conforme aux Bonnes Pratiques de Fabrication (GMP). Le projet incluait la conception de salles blanches, l'installation de systèmes de purification d'air, et l'aménagement d'espaces de contrôle qualité.",
    equipment: ["Hottes à flux laminaire", "Étuvés de stérilisation", "Systèmes de purification d'air", "Enceintes climatiques", "Systèmes de pesage"],
    specifications: {
      "Surface": "800 m²",
      "Durée": "8 mois",
      "Normes": "GMP, ISO 14644",
      "Zones": "Salles blanches, Contrôle qualité, Stockage",
    },
  },
  "3": {
    title: "Laboratoire d'Analyse Clinique",
    category: "Analyse",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80",
    description: "Réalisation d'un laboratoire d'analyse clinique avec zones de préparation et d'analyse.",
    fullDescription: "Aménagement complet d'un laboratoire d'analyse clinique de 600m² avec des zones distinctes pour la préparation des échantillons, les analyses automatisées et le stockage. Installation de systèmes de gestion de flux optimisés.",
    equipment: ["Spectrophotomètres", "Automates d'analyse", "Systèmes de stockage", "Hottes de sécurité", "Centrifugeuses"],
    specifications: {
      "Surface": "600 m²",
      "Durée": "7 mois",
      "Normes": "ISO 15189, NF EN 12469",
      "Zones": "Préparation, Analyse, Stockage, Administration",
    },
  },
  "4": {
    title: "Laboratoire Hospitalier",
    category: "Médical",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&q=80",
    description: "Aménagement d'un laboratoire hospitalier intégré avec salles stériles et zones de sécurité.",
    fullDescription: "Conception et réalisation d'un laboratoire hospitalier de 700m² intégré au sein d'un établissement de santé. Le projet comprenait des salles stériles, des zones de sécurité biologique de niveau 2, et des espaces de travail optimisés pour le personnel médical.",
    equipment: ["Hottes de sécurité", "Incubateurs", "Réfrigérateurs médicaux", "Systèmes de ventilation", "Automates de laboratoire"],
    specifications: {
      "Surface": "700 m²",
      "Durée": "9 mois",
      "Normes": "ISO 15189, NF EN 12469",
      "Zones": "Stériles, Sécurité, Analyse, Stockage",
    },
  },
  "5": {
    title: "Laboratoire de Recherche",
    category: "Recherche",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80",
    description: "Conception d'un laboratoire de recherche universitaire avec espaces modulaires.",
    fullDescription: "Réalisation d'un laboratoire de recherche universitaire de 900m² avec des espaces modulaires et flexibles. Le design permet une adaptation facile aux différents projets de recherche avec des zones dédiées à la microscopie, la culture cellulaire, et les analyses moléculaires.",
    equipment: ["Équipements de recherche", "Mobilier modulaire", "Systèmes de ventilation", "Microscopes avancés", "Enceintes de culture"],
    specifications: {
      "Surface": "900 m²",
      "Durée": "10 mois",
      "Normes": "ISO 14644, NF EN 12469",
      "Zones": "Recherche, Culture, Microscopie, Stockage",
    },
  },
  "6": {
    title: "Laboratoire Industriel",
    category: "Industriel",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80",
    description: "Installation d'un laboratoire de contrôle qualité industriel avec zones de test.",
    fullDescription: "Aménagement d'un laboratoire de contrôle qualité industriel de 400m² pour une entreprise manufacturière. Le projet incluait des zones de test mécanique, des espaces pour analyses chimiques, et des équipements robustes adaptés à un environnement industriel.",
    equipment: ["Équipements de test", "Mobilier robuste", "Systèmes de mesure", "Hottes industrielles", "Systèmes de pesage"],
    specifications: {
      "Surface": "400 m²",
      "Durée": "5 mois",
      "Normes": "ISO 9001, ISO 17025",
      "Zones": "Test mécanique, Analyse chimique, Stockage",
    },
  },
};

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects[params.id];

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      {/* Hero Image */}
      <section className="relative h-[60vh] min-h-[400px]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="container mx-auto px-4">
            <Link href="/projets" className="inline-flex items-center text-white/80 hover:text-white mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux projets
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{project.title}</h1>
            <p className="text-xl text-white/90">{project.description}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Description du Projet</h2>
                <p className="text-lg text-gray-600 leading-relaxed">{project.fullDescription}</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Équipements Utilisés</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.equipment.map((item: string, index: number) => (
                    <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                      <CheckCircle2 className="h-5 w-5 text-[#00C4FF] mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Spécifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(project.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center pb-3 border-b last:border-0">
                      <span className="text-gray-600 font-medium">{key}</span>
                      <span className="text-gray-900 font-semibold">{value as string}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-[#005DAB] to-[#00C4FF] text-white">
                <CardHeader>
                  <CardTitle className="text-white">Vous avez un projet similaire ?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/90 mb-4">
                    Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé.
                  </p>
                  <Button asChild variant="secondary" className="w-full">
                    <Link href="/contact">Demander un devis</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


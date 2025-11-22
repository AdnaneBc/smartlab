import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, FileText } from "lucide-react";

const products: Record<string, any> = {
  "1": {
    title: "Microscope Électronique",
    category: "Équipements analytiques",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80",
    description: "Microscope électronique haute résolution pour analyses avancées",
    fullDescription: "Ce microscope électronique de dernière génération offre une résolution exceptionnelle pour vos analyses les plus exigeantes. Idéal pour la recherche, le contrôle qualité et les applications médicales.",
    specifications: {
      "Grossissement": "50x à 1000x",
      "Résolution": "0.1 nm",
      "Source": "Émission de champ",
      "Tension d'accélération": "0.5 à 30 kV",
      "Caméra": "CCD 4K intégrée",
      "Logiciel": "Inclus avec analyse d'image",
    },
    applications: [
      "Recherche scientifique",
      "Contrôle qualité industriel",
      "Analyse médicale",
      "Nanotechnologie",
    ],
    certifications: ["CE", "ISO 9001", "FDA"],
  },
  "2": {
    title: "Centrifugeuse Haute Vitesse",
    category: "Équipements analytiques",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80",
    description: "Centrifugeuse professionnelle avec contrôle de température",
    fullDescription: "Centrifugeuse haute performance avec système de refroidissement intégré. Parfaite pour les applications nécessitant un contrôle précis de la température pendant la centrifugation.",
    specifications: {
      "Vitesse maximale": "15 000 rpm",
      "Force centrifuge": "21 130 x g",
      "Capacité": "6 x 50 ml",
      "Contrôle température": "-20°C à +40°C",
      "Affichage": "Écran LCD tactile",
      "Programmes": "10 programmes prédéfinis",
    },
    applications: [
      "Séparation cellulaire",
      "Préparation d'échantillons",
      "Recherche biologique",
      "Analyse clinique",
    ],
    certifications: ["CE", "ISO 13485"],
  },
  "3": {
    title: "Paillasse de Laboratoire",
    category: "Mobilier de laboratoire",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1200&q=80",
    description: "Paillasse résistante aux produits chimiques, sur-mesure",
    fullDescription: "Paillasse de laboratoire en résine époxy haute performance, résistante aux acides, bases et solvants. Disponible en différentes dimensions et configurations selon vos besoins spécifiques.",
    specifications: {
      "Matériau": "Résine époxy",
      "Dimensions": "Sur mesure",
      "Résistance": "Acides, bases, solvants",
      "Épaisseur": "40 mm",
      "Finition": "Lisse, anti-adhérente",
      "Options": "Éviers, robinets, prises",
    },
    applications: [
      "Laboratoires chimiques",
      "Analyses biologiques",
      "Préparation d'échantillons",
      "Recherche",
    ],
    certifications: ["NF EN 14470-1", "ISO 9001"],
  },
  "4": {
    title: "Hotte de Sécurité",
    category: "Sécurité laboratoire",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&q=80",
    description: "Hotte de sécurité biologique classe II",
    fullDescription: "Hotte de sécurité biologique de classe II type A2, conforme aux normes NF EN 12469. Protection optimale pour l'opérateur, l'environnement et l'échantillon avec filtration HEPA.",
    specifications: {
      "Norme": "NF EN 12469",
      "Classe": "II Type A2",
      "Débit d'air": "0.4 m/s",
      "Filtre HEPA": "H14",
      "Dimensions": "1200 x 700 x 2200 mm",
      "Éclairage": "LED intégré",
    },
    applications: [
      "Manipulation d'agents pathogènes",
      "Culture cellulaire",
      "Préparations stériles",
      "Recherche médicale",
    ],
    certifications: ["NF EN 12469", "CE"],
  },
  "5": {
    title: "Verrerie de Laboratoire",
    category: "Verrerie & consommables",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80",
    description: "Gamme complète de verrerie borosilicatée",
    fullDescription: "Collection complète de verrerie de laboratoire en borosilicate 3.3, résistante à la chaleur et aux chocs thermiques. Gamme étendue incluant fioles, béchers, éprouvettes et accessoires.",
    specifications: {
      "Matériau": "Borosilicate 3.3",
      "Résistance thermique": "Jusqu'à 500°C",
      "Autoclavable": "Oui",
      "Gamme": "50+ références",
      "Graduations": "Précises et permanentes",
      "Qualité": "Classe A",
    },
    applications: [
      "Analyses chimiques",
      "Préparations",
      "Mesures volumétriques",
      "Tous laboratoires",
    ],
    certifications: ["ISO 3585", "CE"],
  },
  "6": {
    title: "Analyseur Automatique",
    category: "Équipements analytiques",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80",
    description: "Système d'analyse automatisé multi-paramètres",
    fullDescription: "Analyseur automatique haute performance pour analyses multi-paramètres. Interface intuitive avec écran tactile, gestion automatique des échantillons et connectivité réseau.",
    specifications: {
      "Capacité": "200 tests/heure",
      "Interface": "Écran tactile 15 pouces",
      "Paramètres": "50+ tests disponibles",
      "Échantillons": "Chargeur 100 positions",
      "Connectivité": "Réseau, USB, WiFi",
      "Logiciel": "Inclus avec base de données",
    },
    applications: [
      "Analyses cliniques",
      "Biologie médicale",
      "Contrôle qualité",
      "Recherche",
    ],
    certifications: ["CE", "ISO 13485", "FDA"],
  },
  "7": {
    title: "Armoire de Sécurité",
    category: "Sécurité laboratoire",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80",
    description: "Armoire ventilée pour produits chimiques",
    fullDescription: "Armoire de sécurité ventilée conforme à la norme NF EN 14470-1 pour le stockage sécurisé de produits chimiques. Système de ventilation intégré et portes verrouillables.",
    specifications: {
      "Norme": "NF EN 14470-1",
      "Ventilation": "Intégrée, réglable",
      "Capacité": "Plusieurs modèles",
      "Portes": "Verrouillables, vitrées",
      "Matériau": "Acier inoxydable",
      "Sécurité": "Système anti-feu",
    },
    applications: [
      "Stockage produits chimiques",
      "Sécurité laboratoire",
      "Conformité réglementaire",
      "Tous laboratoires",
    ],
    certifications: ["NF EN 14470-1", "CE"],
  },
  "8": {
    title: "Dispositif Médical Portable",
    category: "Dispositifs médicaux",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&q=80",
    description: "Appareil de diagnostic médical portable",
    fullDescription: "Dispositif médical portable de dernière génération pour diagnostics rapides. Interface intuitive, résultats en quelques minutes, et connectivité pour transmission des données.",
    specifications: {
      "Certification": "CE, FDA",
      "Batterie": "8h autonomie",
      "Poids": "2.5 kg",
      "Écran": "7 pouces tactile",
      "Connectivité": "WiFi, Bluetooth, USB",
      "Tests": "Multi-paramètres",
    },
    applications: [
      "Diagnostics rapides",
      "Soins primaires",
      "Urgences",
      "Médecine de terrain",
    ],
    certifications: ["CE", "FDA", "ISO 13485"],
  },
};

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products[params.id];

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <Link href="/catalogue" className="inline-flex items-center text-gray-600 hover:text-[#005DAB] mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour au catalogue
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="inline-block bg-[#005DAB] text-white px-4 py-1 rounded-full text-sm font-medium mb-4">
                {product.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {product.title}
              </h1>
              <p className="text-xl text-gray-600 mb-6">{product.description}</p>
              <Button asChild size="lg" className="bg-[#005DAB] hover:bg-[#005DAB]/90">
                <Link href="/contact">
                  Demander un devis
                </Link>
              </Button>
            </div>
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
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Description</h2>
                <p className="text-lg text-gray-600 leading-relaxed">{product.fullDescription}</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Spécifications Techniques</h2>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center pb-3 border-b last:border-0">
                          <span className="text-gray-600 font-medium">{key}</span>
                          <span className="text-gray-900 font-semibold">{value as string}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Applications</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.applications.map((app: string, index: number) => (
                    <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                      <CheckCircle2 className="h-5 w-5 text-[#00C4FF] mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Certifications</h2>
                <div className="flex flex-wrap gap-3">
                  {product.certifications.map((cert: string, index: number) => (
                    <div key={index} className="flex items-center px-4 py-2 bg-[#005DAB]/10 rounded-lg">
                      <FileText className="h-4 w-4 text-[#005DAB] mr-2" />
                      <span className="text-[#005DAB] font-medium">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-[#005DAB] to-[#00C4FF] text-white sticky top-24">
                <CardHeader>
                  <CardTitle className="text-white">Intéressé par ce produit ?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/90 mb-4">
                    Contactez-nous pour obtenir un devis personnalisé et toutes les informations dont vous avez besoin.
                  </p>
                  <Button asChild variant="secondary" className="w-full mb-3">
                    <Link href="/contact">Demander un devis</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full border-white text-white hover:bg-white/10">
                    <Link href="/catalogue">Voir le catalogue</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Produits Similaires</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">
                    Découvrez d&apos;autres produits de la même catégorie.
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/catalogue">Explorer le catalogue</Link>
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


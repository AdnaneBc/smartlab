import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, Heart, Award, Users, CheckCircle2 } from "lucide-react";

export default function EntreprisePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-r from-[#005DAB] to-[#00C4FF] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">À Propos de SmartLab</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Votre partenaire de confiance pour tous vos projets de laboratoire au Maroc
          </p>
        </div>
      </section>

      {/* Présentation */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Qui Sommes-Nous ?</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-4">
                SmartLab est une entreprise marocaine spécialisée dans la conception, l&apos;aménagement et l&apos;équipement de laboratoires. 
                Fondée avec une vision claire d&apos;excellence et d&apos;innovation, nous accompagnons nos clients dans la réalisation 
                de leurs projets de laboratoire, de la conception à la livraison clé-en-main.
              </p>
              <p className="text-gray-600 mb-4">
                Notre expertise couvre tous les domaines : laboratoires médicaux, pharmaceutiques, de recherche, d&apos;analyse, 
                et industriels. Nous proposons des solutions complètes incluant l&apos;étude préalable, le design, l&apos;installation 
                d&apos;équipements, la fourniture de mobilier scientifique sur-mesure, et l&apos;approvisionnement en consommables.
              </p>
              <p className="text-gray-600">
                Avec plus de 200 projets réalisés et une équipe d&apos;experts dédiés, SmartLab est aujourd&apos;hui un acteur 
                de référence dans le secteur des laboratoires au Maroc.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Valeurs */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#005DAB] to-[#00C4FF] flex items-center justify-center mb-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Notre Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Fournir des solutions intégrales de haute qualité pour les laboratoires au Maroc, en respectant 
                  les normes internationales et en garantissant la satisfaction totale de nos clients.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00C4FF] to-[#005DAB] flex items-center justify-center mb-4">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Notre Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Devenir le leader incontesté des solutions de laboratoire au Maroc et en Afrique, en étant reconnu 
                  pour notre excellence, notre innovation et notre engagement envers nos clients.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#005DAB] to-[#00C4FF] flex items-center justify-center mb-4">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Nos Valeurs</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Excellence, Intégrité, Innovation, Engagement client, et Respect des normes. Ces valeurs guident 
                  chacune de nos actions et décisions au quotidien.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Certifications & Normes ISO
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nous respectons et appliquons les normes internationales les plus strictes
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {["ISO 9001", "ISO 14001", "ISO 45001", "ISO 17025"].map((cert, index) => (
              <Card key={index} className="border-2 border-[#005DAB] text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Award className="h-12 w-12 text-[#005DAB] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900">{cert}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Notre Équipe
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des professionnels expérimentés à votre service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { role: "Ingénieurs", count: "15+" },
              { role: "Designers", count: "8+" },
              { role: "Techniciens", count: "25+" },
            ].map((team, index) => (
              <Card key={index} className="border-0 shadow-lg text-center">
                <CardHeader>
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#005DAB] to-[#00C4FF] flex items-center justify-center mx-auto mb-4">
                    <Users className="h-12 w-12 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{team.count}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-lg">{team.role}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Processus */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Notre Processus Complet
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                step: "1. Étude & Analyse",
                description: "Analyse approfondie de vos besoins, contraintes techniques et réglementaires. Élaboration d'un cahier des charges détaillé.",
              },
              {
                step: "2. Conception & Design",
                description: "Création de plans 3D, design d'aménagement optimisé, sélection des équipements et matériaux adaptés à vos besoins.",
              },
              {
                step: "3. Validation & Approbation",
                description: "Présentation des plans et devis, ajustements selon vos retours, validation finale avant démarrage des travaux.",
              },
              {
                step: "4. Installation & Réalisation",
                description: "Coordination des travaux, installation des équipements, aménagement des espaces par nos équipes certifiées.",
              },
              {
                step: "5. Tests & Certification",
                description: "Tests de conformité, vérification des normes, obtention des certifications nécessaires.",
              },
              {
                step: "6. Livraison & Formation",
                description: "Livraison clé-en-main, formation de vos équipes, documentation technique complète, support après-livraison.",
              },
            ].map((item, index) => (
              <div key={index} className="flex gap-4 p-6 bg-gray-50 rounded-xl">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#005DAB] to-[#00C4FF] flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.step}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


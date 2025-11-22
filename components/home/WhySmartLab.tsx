import { CheckCircle2, Award, Shield, Users, Briefcase, HeadphonesIcon } from "lucide-react";

const advantages = [
  {
    icon: Award,
    title: "Normes ISO",
    description: "Conformité totale aux normes internationales",
  },
  {
    icon: Shield,
    title: "Qualité Premium",
    description: "Matériaux et équipements de haute qualité",
  },
  {
    icon: CheckCircle2,
    title: "Installations Certifiées",
    description: "Toutes nos installations sont certifiées",
  },
  {
    icon: Users,
    title: "Équipes Expertes",
    description: "Professionnels expérimentés à votre service",
  },
  {
    icon: Briefcase,
    title: "Projets Livrés",
    description: "Plus de 200 projets réalisés avec succès",
  },
  {
    icon: HeadphonesIcon,
    title: "Support Continu",
    description: "Accompagnement après livraison",
  },
];

export default function WhySmartLab() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pourquoi SmartLab ?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Votre partenaire de confiance pour tous vos projets de laboratoire
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-300 hover:shadow-lg group"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#005DAB] to-[#00C4FF] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <advantage.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {advantage.title}
              </h3>
              <p className="text-gray-600">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


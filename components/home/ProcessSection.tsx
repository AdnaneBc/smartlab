import { FileText, Palette, Wrench, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Étude",
    description: "Analyse de vos besoins et élaboration du cahier des charges",
    number: "01",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Conception 3D et plans détaillés de votre laboratoire",
    number: "02",
  },
  {
    icon: Wrench,
    title: "Installation",
    description: "Réalisation et installation par nos équipes expertes",
    number: "03",
  },
  {
    icon: CheckCircle,
    title: "Livraison",
    description: "Réception, certification et formation de vos équipes",
    number: "04",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Notre Processus de Travail
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Un processus structuré pour garantir la réussite de votre projet
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line (Desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-[#005DAB] to-[#00C4FF] -z-10" style={{ width: 'calc(100% - 4rem)' }} />
              )}

              <div className="relative bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-[#005DAB] to-[#00C4FF] flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {step.number}
                </div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#005DAB] to-[#00C4FF] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <step.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


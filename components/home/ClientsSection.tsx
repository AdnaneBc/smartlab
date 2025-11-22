export default function ClientsSection() {
  const clients = [
    "Client 1",
    "Client 2",
    "Client 3",
    "Client 4",
    "Client 5",
    "Client 6",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Clients & Partenaires
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ils nous font confiance pour leurs projets de laboratoire
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center h-24 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#005DAB] hover:shadow-md transition-all duration-300"
            >
              <span className="text-gray-400 font-medium">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


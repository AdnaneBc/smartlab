"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "Laboratoire de Biologie Médicale",
    category: "Biologie",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    description: "Aménagement complet d'un laboratoire de biologie médicale de 500m² avec équipements de pointe.",
    equipment: ["Microscopes", "Centrifugeuses", "Analyseurs automatiques"],
  },
  {
    id: 2,
    title: "Laboratoire Pharmaceutique",
    category: "Pharmaceutique",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80",
    description: "Conception et installation d'un laboratoire pharmaceutique conforme aux normes GMP.",
    equipment: ["Hottes à flux laminaire", "Étuvés", "Systèmes de purification"],
  },
  {
    id: 3,
    title: "Laboratoire d'Analyse Clinique",
    category: "Analyse",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    description: "Réalisation d'un laboratoire d'analyse clinique avec zones de préparation et d'analyse.",
    equipment: ["Spectrophotomètres", "Automates d'analyse", "Systèmes de stockage"],
  },
  {
    id: 4,
    title: "Laboratoire Hospitalier",
    category: "Médical",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&q=80",
    description: "Aménagement d'un laboratoire hospitalier intégré avec salles stériles et zones de sécurité.",
    equipment: ["Hottes de sécurité", "Incubateurs", "Réfrigérateurs médicaux"],
  },
  {
    id: 5,
    title: "Laboratoire de Recherche",
    category: "Recherche",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80",
    description: "Conception d'un laboratoire de recherche universitaire avec espaces modulaires.",
    equipment: ["Équipements de recherche", "Mobilier modulaire", "Systèmes de ventilation"],
  },
  {
    id: 6,
    title: "Laboratoire Industriel",
    category: "Industriel",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    description: "Installation d'un laboratoire de contrôle qualité industriel avec zones de test.",
    equipment: ["Équipements de test", "Mobilier robuste", "Systèmes de mesure"],
  },
];

const categories = ["Tous", "Biologie", "Pharmaceutique", "Analyse", "Médical", "Recherche", "Industriel"];

export default function ProjetsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredProjects = selectedCategory === "Tous"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-r from-[#005DAB] to-[#00C4FF] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos Projets</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Découvrez nos réalisations et la qualité de nos prestations
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-[#005DAB] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Link key={project.id} href={`/projets/${project.id}`}>
                <Card className="border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                  <div className="relative h-64">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-[#005DAB] text-white px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-[#005DAB] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.equipment.slice(0, 2).map((item, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {item}
                        </span>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full group-hover:bg-[#005DAB] group-hover:text-white transition-colors">
                      Voir les détails
                    </Button>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


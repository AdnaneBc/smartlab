"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const categories = [
  "Tous",
  "Équipements analytiques",
  "Mobilier de laboratoire",
  "Verrerie & consommables",
  "Sécurité laboratoire",
  "Dispositifs médicaux",
];

const products = [
  {
    id: 1,
    title: "Microscope Électronique",
    category: "Équipements analytiques",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80",
    description: "Microscope électronique haute résolution pour analyses avancées",
    specs: "Grossissement: 1000x, Résolution: 0.1nm",
  },
  {
    id: 2,
    title: "Centrifugeuse Haute Vitesse",
    category: "Équipements analytiques",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    description: "Centrifugeuse professionnelle avec contrôle de température",
    specs: "Vitesse max: 15000 rpm, Capacité: 6x50ml",
  },
  {
    id: 3,
    title: "Paillasse de Laboratoire",
    category: "Mobilier de laboratoire",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&q=80",
    description: "Paillasse résistante aux produits chimiques, sur-mesure",
    specs: "Matériau: Époxy, Dimensions: Sur mesure",
  },
  {
    id: 4,
    title: "Hotte de Sécurité",
    category: "Sécurité laboratoire",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&q=80",
    description: "Hotte de sécurité biologique classe II",
    specs: "Norme: NF EN 12469, Débit: 0.4 m/s",
  },
  {
    id: 5,
    title: "Verrerie de Laboratoire",
    category: "Verrerie & consommables",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&q=80",
    description: "Gamme complète de verrerie borosilicatée",
    specs: "Borosilicaté 3.3, Autoclavable",
  },
  {
    id: 6,
    title: "Analyseur Automatique",
    category: "Équipements analytiques",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80",
    description: "Système d'analyse automatisé multi-paramètres",
    specs: "Capacité: 200 tests/heure, Interface: Touchscreen",
  },
  {
    id: 7,
    title: "Armoire de Sécurité",
    category: "Sécurité laboratoire",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    description: "Armoire ventilée pour produits chimiques",
    specs: "Norme: NF EN 14470-1, Ventilation: Intégrée",
  },
  {
    id: 8,
    title: "Dispositif Médical Portable",
    category: "Dispositifs médicaux",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&q=80",
    description: "Appareil de diagnostic médical portable",
    specs: "Certification: CE, Batterie: 8h autonomie",
  },
];

export default function CataloguePage() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredProducts = selectedCategory === "Tous"
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-r from-[#005DAB] to-[#00C4FF] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Catalogue de Produits & Équipements
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Découvrez notre gamme complète d&apos;équipements et produits de laboratoire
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

      {/* Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="border-0 shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                <Link href={`/catalogue/${product.id}`}>
                  <div className="relative h-48 bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-[#005DAB] text-white px-2 py-1 rounded text-xs font-medium">
                      {product.category.split(" ")[0]}
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg group-hover:text-[#005DAB] transition-colors">
                      {product.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">{product.specs}</p>
                    <Button variant="outline" className="w-full group-hover:bg-[#005DAB] group-hover:text-white transition-colors">
                      Détails du produit
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


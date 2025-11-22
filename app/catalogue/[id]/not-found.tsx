import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ProductNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <h1 className="text-4xl font-bold text-[#005DAB] mb-4">Produit non trouvé</h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Le produit que vous recherchez n&apos;existe pas.
        </p>
        <Button asChild size="lg" className="bg-[#005DAB] hover:bg-[#005DAB]/90">
          <Link href="/catalogue">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Retour au catalogue
          </Link>
        </Button>
      </div>
    </div>
  );
}


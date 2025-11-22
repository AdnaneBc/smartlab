import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-[#005DAB] mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-gray-900 mb-4">Page non trouvée</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          La page que vous recherchez n&apos;existe pas ou a été déplacée.
        </p>
        <Button asChild size="lg" className="bg-[#005DAB] hover:bg-[#005DAB]/90">
          <Link href="/">
            <Home className="mr-2 h-5 w-5" />
            Retour à l&apos;accueil
          </Link>
        </Button>
      </div>
    </div>
  );
}


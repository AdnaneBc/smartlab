import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#005DAB] to-[#00C4FF] text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Vous avez un projet de laboratoire ?
        </h2>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
          Contactez-nous dès aujourd&apos;hui pour discuter de vos besoins et obtenir un devis personnalisé.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            asChild 
            size="lg" 
            className="bg-white text-[#005DAB] hover:bg-gray-100 text-lg px-8 py-6 h-auto"
          >
            <Link href="/contact">
              Contactez-nous
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button 
            asChild 
            size="lg" 
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 h-auto"
          >
            <Link href="tel:+212612345678">
              <Phone className="mr-2 h-5 w-5" />
              Appelez-nous
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}


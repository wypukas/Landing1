import { Button } from "./ui/button";
import { CheckCircle2, Phone } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
              Speciali kaina: 640€ + nemokama diagnostika
            </div>
            <h1 className="mb-6">
              Pavienė dantų implantacija per vieną vizitą
            </h1>
            <p className="text-gray-600 mb-8">
              Atgaukite prarastą dantį ir pasitikėjimą savimi su moderniausiais implantais. 
              Garantuota kokybė, profesionalūs gydytojai ir visas procesas vienoje vietoje.
            </p>
            
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-600 flex-shrink-0" size={20} />
                <span className="text-gray-700">10 metų garantija implantui</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-600 flex-shrink-0" size={20} />
                <span className="text-gray-700">Nemokama 3D diagnostika ir planas</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-600 flex-shrink-0" size={20} />
                <span className="text-gray-700">Viskas įskaičiuota kainoje</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Registruotis konsultacijai
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Phone size={20} />
                Skambinti dabar
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1630438994394-3deff7a591bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBhdGllbnQlMjBzbWlsZXxlbnwxfHx8fDE3NjE2MzY5MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Laiminga pacientė"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 text-green-700 rounded-full w-12 h-12 flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <div className="text-gray-500 text-sm">Patenkinti pacientai</div>
                  <div>98% rekomendacijų</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

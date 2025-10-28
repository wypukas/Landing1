import { Button } from "./ui/button";
import { Check } from "lucide-react";

const included = [
  "3D diagnostika ir skenavimas",
  "Individualus gydymo planas",
  "Implanto įdėjimas",
  "Laikina karūnėlė",
  "Galutinė keraminė karūnėlė",
  "Visi vizitai ir patikros",
  "10 metų garantija",
  "Pooperacinė priežiūra",
];

export function Pricing() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Skaidri ir paprasta kaina</h2>
            <p className="text-gray-600">
              Jokių paslėptų mokesčių. Viena kaina - viskas įskaičiuota.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 rounded-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-red-500 text-white px-6 py-2 rounded-bl-2xl">
              Specialus pasiūlymas
            </div>

            <div className="text-center mb-8 mt-4">
              <div className="text-gray-500 line-through mb-2">Įprasta kaina: 890€</div>
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-5xl md:text-6xl text-blue-600">640€</span>
              </div>
              <p className="text-gray-600">+ Nemokama 3D diagnostika (vertė 150€)</p>
            </div>

            <div className="bg-white rounded-xl p-6 md:p-8 shadow-md mb-8">
              <h3 className="mb-6 text-center">Kas įskaičiuota kainoje:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {included.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-green-100 text-green-600 rounded-full p-1 flex-shrink-0">
                      <Check size={16} />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 mb-4">
                Rezervuoti konsultaciją dabar
              </Button>
              <p className="text-sm text-gray-500">
                Galima išsimokėtinai nuo 30€/mėn
              </p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-center text-amber-900">
              ⏰ Pasiūlymas galioja tik šį mėnesį • Liko <span className="font-bold">12 vietų</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

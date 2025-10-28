import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Phone, Mail, MapPin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-white">Pradėkite kelionę į naują šypseną šiandien</h2>
            <p className="text-blue-100 text-lg">
              Užsiregistruokite nemokamam konsultacijai ir gaukite individualų gydymo planą
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white text-gray-900 rounded-xl p-8">
              <h3 className="mb-6">Greita registracija</h3>
              <form className="space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Jūsų vardas"
                    className="w-full"
                  />
                </div>
                <div>
                  <Input
                    type="tel"
                    placeholder="Telefonas"
                    className="w-full"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="El. paštas"
                    className="w-full"
                  />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Registruotis konsultacijai
                </Button>
                <p className="text-xs text-gray-500 text-center">
                  Paspaudę sutinkate su privatumo politika
                </p>
              </form>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="mb-4 text-white">Arba susisiekite</h3>
                <div className="space-y-4">
                  <a
                    href="tel:+37060000000"
                    className="flex items-center gap-3 text-blue-100 hover:text-white transition-colors"
                  >
                    <div className="bg-blue-500 rounded-full p-2">
                      <Phone size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-blue-200">Skambinkite</div>
                      <div>+370 600 00000</div>
                    </div>
                  </a>
                  <a
                    href="mailto:info@klinika.lt"
                    className="flex items-center gap-3 text-blue-100 hover:text-white transition-colors"
                  >
                    <div className="bg-blue-500 rounded-full p-2">
                      <Mail size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-blue-200">Rašykite</div>
                      <div>info@klinika.lt</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 text-blue-100">
                    <div className="bg-blue-500 rounded-full p-2">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-blue-200">Adresas</div>
                      <div>Vilniaus g. 1, Vilnius</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-500 rounded-xl p-6">
                <h4 className="mb-2 text-white">Darbo laikas</h4>
                <div className="text-blue-100 space-y-1">
                  <div>Pr-Pn: 8:00 - 20:00</div>
                  <div>Št: 9:00 - 15:00</div>
                  <div>Sk: Nedirbame</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

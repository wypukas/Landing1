import { Clock, Shield, Award, Heart, Sparkles, TrendingUp } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Greitas procesas",
    description: "Implantacija per vieną vizitą. Jokių ilgų laukimo periodų.",
  },
  {
    icon: Shield,
    title: "10 metų garantija",
    description: "Pasitikime savo darbu ir teikiame ilgiausią garantiją rinkoje.",
  },
  {
    icon: Award,
    title: "Profesionalūs gydytojai",
    description: "15+ metų patirtis implantologijoje ir šimtai sėkmingų atvejų.",
  },
  {
    icon: Heart,
    title: "Be skausmo",
    description: "Šiuolaikinė anestezija ir švelnūs metodai užtikrina komfortą.",
  },
  {
    icon: Sparkles,
    title: "Natūralus rezultatas",
    description: "Implantas neatskirimas nuo natūralių dantų.",
  },
  {
    icon: TrendingUp,
    title: "Ilgalaikis sprendimas",
    description: "Implantas tarnauja visą gyvenimą su tinkama priežiūra.",
  },
];

export function Benefits() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">Kodėl rinktis mūsų kliniką?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Suteikiame aukščiausios kokybės implantacijos paslaugas su akcentu į paciento komfortą ir ilgalaikius rezultatus.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Konsultacija ir diagnostika",
    description: "3D skenavimas, rentgenas ir individualus gydymo planas. Viskas nemokamai!",
    duration: "30-45 min",
  },
  {
    number: "02",
    title: "Implanto įdėjimas",
    description: "Preciziškas implanto įstatymas su šiuolaikine įranga ir vietine anestezija.",
    duration: "45-60 min",
  },
  {
    number: "03",
    title: "Laikinas danties atstatymas",
    description: "Tą pačią dieną gausite laikiną danties koroną - galėsite normaliai šypsotis.",
    duration: "30 min",
  },
  {
    number: "04",
    title: "Galutinė karūnėlė",
    description: "Po 3-6 mėnesių sugyjimu perioado dedama nuolatinė keraminė karūnėlė.",
    duration: "30 min",
  },
];

export function Process() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">Kaip vyksta dantų implantacija?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Paprastas ir aiškus procesas iš 4 žingsnių. Jūs gausite naują dantį greičiau nei manote!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 relative"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-lg flex-shrink-0">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="flex-1">{step.title}</h3>
                      <span className="text-sm text-gray-500 ml-2">{step.duration}</span>
                    </div>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-blue-400">
                    <CheckCircle2 size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 bg-blue-600 text-white rounded-xl p-8 text-center">
            <h3 className="mb-2 text-white">Visas procesas - apie 4-6 mėnesiai</h3>
            <p className="text-blue-100">
              Tačiau laikiną koroną gausite jau pirmą dieną, tad niekad nelikusite be danties!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

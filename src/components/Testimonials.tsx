import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rūta M.",
    age: 42,
    text: "Po nelaimingo atsitikimo praradau priekinį dantį. Bijojau, kad atrodysiu baisiai, bet čia man tą pačią dieną įdėjo laikiną koroną. Po kelių mėnesių - galutinį rezultatą. Niekas net nepastebė, kad tai implantas!",
    rating: 5,
  },
  {
    name: "Tomas K.",
    age: 38,
    text: "Labai profesionalu ir greitai. Visą procedūrą išaiškino, padarė diagnozę nemokamai. Kaina žymiai geresnė nei kitur, o kokybė puiki. Praėjo jau 3 metai - viskas tobula.",
    rating: 5,
  },
  {
    name: "Jurgita S.",
    age: 55,
    text: "Ilgai atidėliojau implanto įdėjimą, nes buvau įsitikinusi, kad bus skausminga. Bet čia viską padarė taip švelniai, kad net nepatikėjau. Rezultatu labai patenkinta, atjaunėjau 10 metų!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">Kas sako mūsų pacientai</h2>
          <p className="text-gray-600">
            Tikri atsiliepimai iš tikrų žmonių, kurie atgavo savo šypseną
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 text-blue-700 rounded-full w-10 h-10 flex items-center justify-center">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div>{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.age} m.</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

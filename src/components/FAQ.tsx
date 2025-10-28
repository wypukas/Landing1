import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    question: "Ar implantacija skaudi?",
    answer: "Ne! Naudojame šiuolaikinę vietinę anesteziją, todėl procedūros metu nieko nejausite. Po procedūros gali būti lengvas diskomfortas, kurį lengvai suvaldo įprasti skausmą malšinantys vaistai.",
  },
  {
    question: "Kiek laiko užtrunka visas procesas?",
    answer: "Pirmą dieną įdedame implantą ir laikiną karūnėlę (apie 2 valandos). Po 3-6 mėnesių, kai implantas sugyja su kaulu, dedame galutinę keraminę karūnėlę. Tačiau jūs galėsite normaliai gyventi ir šypsotis jau nuo pirmos dienos!",
  },
  {
    question: "Kiek laiko tarnauja implantas?",
    answer: "Su tinkama priežiūra implantas gali tarnauti visą gyvenimą. Teikiame 10 metų garantiją ir mokom, kaip tinkamai prižiūrėti implantą.",
  },
  {
    question: "Ar galiu mokėti išsimokėtinai?",
    answer: "Taip! Siūlome patogas išsimokėjimo sąlygas nuo 30€ per mėnesį. Detaliau pasitarkite konsultacijos metu.",
  },
  {
    question: "Ar diagnostika tikrai nemokama?",
    answer: "Taip, 3D skenavimas, rentgenas ir individualaus gydymo plano parengimas yra visiškai nemokamas. Jokių paslėptų mokesčių.",
  },
  {
    question: "Kas atsitiks, jei implantas nesugis?",
    answer: "Implantų prisigyvenimo sėkmė siekia 98%. Tačiau jei atsitiktų komplikacijų, visa procedūra bus pakartota nemokamai pagal mūsų garantijos sąlygas.",
  },
];

export function FAQ() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Dažniausiai užduodami klausimai</h2>
            <p className="text-gray-600">
              Atsakymai į dažniausiai kylančius klausimus apie dantų implantaciją
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

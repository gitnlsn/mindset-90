import ScrollAnimator from "./ScrollAnimator";
import SectionHeading from "./SectionHeading";

const testimonials = [
  {
    name: "Ana Carolina S.",
    city: "São Paulo, SP",
    stars: 5,
    quote:
      "Eu sempre tive dificuldade de manter o foco. Em 30 dias já comecei a sentir diferença. Hoje me sinto outra pessoa!",
  },
  {
    name: "Rafael Oliveira",
    city: "Belo Horizonte, MG",
    stars: 5,
    quote:
      "O método é simples, mas poderoso. Fui promovido no trabalho porque mudei minha postura e confiança. Recomendo!",
  },
  {
    name: "Juliana Mendes",
    city: "Curitiba, PR",
    stars: 5,
    quote:
      "Achei que era mais um ebook qualquer, mas me surpreendi. Os exercícios diários realmente fazem diferença.",
  },
  {
    name: "Carlos Eduardo M.",
    city: "Rio de Janeiro, RJ",
    stars: 5,
    quote:
      "Parei de procrastinar e comecei a tomar atitudes que vinha adiando há anos. Valeu cada centavo investido.",
  },
  {
    name: "Fernanda Costa",
    city: "Florianópolis, SC",
    stars: 5,
    quote:
      "Minha ansiedade diminuiu muito. Aprendi a controlar meus pensamentos e a agir com mais calma e segurança.",
  },
  {
    name: "Lucas Pereira",
    city: "Goiânia, GO",
    stars: 4,
    quote:
      "Por R$ 27 eu não esperava tanto conteúdo de qualidade. O livro é direto ao ponto e muito prático. Nota 10!",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={i < count ? "text-orange-300" : "text-navy-700"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="bg-navy-900 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimator>
          <SectionHeading
            title="O Que Estão Dizendo"
            subtitle="Veja como o método já está transformando vidas reais por todo o Brasil."
          />
        </ScrollAnimator>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollAnimator key={i}>
              <div className="flex h-full flex-col rounded-xl border border-navy-700 bg-navy-800 p-6">
                <Stars count={t.stars} />
                <p className="mt-4 flex-1 text-gray-300 italic">
                  &quot;{t.quote}&quot;
                </p>
                <div className="mt-4 border-t border-navy-700 pt-4">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.city}</p>
                </div>
              </div>
            </ScrollAnimator>
          ))}
        </div>
      </div>
    </section>
  );
}

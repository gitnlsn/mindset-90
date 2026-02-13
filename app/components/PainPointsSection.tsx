import ScrollAnimator from "./ScrollAnimator";
import CTAButton from "./CTAButton";
import SectionHeading from "./SectionHeading";

const painPoints = [
  {
    emoji: "😔",
    text: "Sente que está preso nos mesmos padrões, repetindo os mesmos erros?",
  },
  {
    emoji: "😰",
    text: "Começa projetos com entusiasmo, mas logo perde a motivação e desiste?",
  },
  {
    emoji: "🧠",
    text: "Sabe o que precisa fazer, mas não consegue agir — a autossabotagem vence?",
  },
  {
    emoji: "😶",
    text: "Sente medo de julgamento e evita sair da zona de conforto?",
  },
  {
    emoji: "⏳",
    text: "Tem a sensação de que o tempo está passando e você não está evoluindo?",
  },
];

export default function PainPointsSection() {
  return (
    <section className="bg-navy-900 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <ScrollAnimator>
          <SectionHeading title="Você se identifica com isso?" />
        </ScrollAnimator>

        <div className="space-y-4">
          {painPoints.map((point, i) => (
            <ScrollAnimator key={i}>
              <div className="flex items-start gap-4 rounded-xl border border-navy-700 bg-navy-800 p-5 transition-colors hover:border-orange-500/30">
                <span className="text-2xl">{point.emoji}</span>
                <p className="text-lg text-gray-300">{point.text}</p>
              </div>
            </ScrollAnimator>
          ))}
        </div>

        <ScrollAnimator className="mt-12 text-center">
          <p className="mb-8 text-xl font-medium text-white">
            Se você disse <span className="text-orange-500">&quot;sim&quot;</span> para
            qualquer um desses, esse ebook foi feito para você.
          </p>
          <CTAButton
            label="Quero Mudar Agora"
            sublabel="Por apenas R$ 27,00"
          />
        </ScrollAnimator>
      </div>
    </section>
  );
}

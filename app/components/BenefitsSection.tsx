import ScrollAnimator from "./ScrollAnimator";
import CTAButton from "./CTAButton";
import SectionHeading from "./SectionHeading";

const benefits = [
  {
    icon: "🎯",
    title: "Clareza Mental",
    description:
      "Elimine a confusão mental e saiba exatamente o que você quer e como chegar lá.",
  },
  {
    icon: "💪",
    title: "Autoconfiança Inabalável",
    description:
      "Desenvolva uma crença sólida em si mesmo, mesmo diante de desafios.",
  },
  {
    icon: "🧘",
    title: "Controle Emocional",
    description:
      "Aprenda a gerenciar suas emoções e reagir com inteligência, não impulso.",
  },
  {
    icon: "🚀",
    title: "Mentalidade de Crescimento",
    description:
      "Transforme obstáculos em oportunidades e fracassos em aprendizado.",
  },
  {
    icon: "⚡",
    title: "Hábitos Poderosos",
    description:
      "Construa rotinas que sustentam seu sucesso no longo prazo, dia após dia.",
  },
  {
    icon: "📈",
    title: "Resultados Reais",
    description:
      "Veja mudanças concretas na sua vida pessoal, profissional e financeira.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-navy-900 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimator>
          <SectionHeading
            title="O Que Você Vai Conquistar"
            subtitle="Em 90 dias, você terá desenvolvido habilidades mentais que transformam todas as áreas da sua vida."
          />
        </ScrollAnimator>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => (
            <ScrollAnimator key={i}>
              <div className="h-full rounded-xl border border-navy-700 bg-navy-800 p-6 transition-all hover:border-orange-500/30 hover:-translate-y-1">
                <span className="text-4xl">{benefit.icon}</span>
                <h3 className="mt-4 text-xl font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-gray-400">{benefit.description}</p>
              </div>
            </ScrollAnimator>
          ))}
        </div>

        <ScrollAnimator className="mt-12 text-center">
          <CTAButton
            label="Quero Esses Resultados"
            sublabel="Por apenas R$ 27,00"
          />
        </ScrollAnimator>
      </div>
    </section>
  );
}

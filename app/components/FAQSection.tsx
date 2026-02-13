import ScrollAnimator from "./ScrollAnimator";
import SectionHeading from "./SectionHeading";

const faqs = [
  {
    question: "O ebook é digital ou físico?",
    answer:
      "O Mindset em 90 Dias é 100% digital, em formato PDF. Após a compra, você recebe acesso imediato para baixar e ler no celular, tablet ou computador.",
  },
  {
    question: "Esse método realmente funciona?",
    answer:
      "Sim! O método é baseado em princípios comprovados de psicologia comportamental e neurociência. Centenas de pessoas já aplicaram as técnicas e tiveram resultados reais. Mas lembre-se: os resultados dependem da sua dedicação em praticar os exercícios diários.",
  },
  {
    question: "Quanto tempo por dia preciso dedicar?",
    answer:
      "Apenas 15 a 20 minutos por dia são suficientes para realizar os exercícios propostos. O método foi desenhado para se encaixar na rotina de qualquer pessoa, mesmo as mais ocupadas.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Aceitamos cartão de crédito (até 12x), boleto bancário, PIX e PayPal. O pagamento é processado pela Hotmart, a maior plataforma de produtos digitais do Brasil, com total segurança.",
  },
  {
    question: "E se eu não gostar? Tem garantia?",
    answer:
      "Sim! Você tem 7 dias de garantia incondicional. Se por qualquer motivo não ficar satisfeito, basta solicitar o reembolso e devolvemos 100% do seu investimento. Sem burocracia.",
  },
  {
    question: "Por que o preço é tão acessível?",
    answer:
      "Acreditamos que a transformação mental deve ser acessível a todos. O preço de R$ 27,00 foi escolhido para que qualquer pessoa possa investir em si mesma, independente da sua situação financeira atual.",
  },
];

export default function FAQSection() {
  return (
    <section className="bg-navy-900 px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <ScrollAnimator>
          <SectionHeading title="Perguntas Frequentes" />
        </ScrollAnimator>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <ScrollAnimator key={i}>
              <details className="group rounded-xl border border-navy-700 bg-navy-800">
                <summary className="flex items-center justify-between p-5 text-lg font-semibold text-white">
                  <span className="pr-4">{faq.question}</span>
                </summary>
                <div className="border-t border-navy-700 px-5 pb-5 pt-4 text-gray-300">
                  {faq.answer}
                </div>
              </details>
            </ScrollAnimator>
          ))}
        </div>
      </div>
    </section>
  );
}

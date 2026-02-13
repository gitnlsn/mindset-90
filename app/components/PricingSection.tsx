import ScrollAnimator from "./ScrollAnimator";
import CTAButton from "./CTAButton";
import SectionHeading from "./SectionHeading";

const included = [
  "Ebook completo Mindset em 90 Dias (PDF)",
  "Método estruturado em 3 fases",
  "Exercícios práticos diários",
  "Técnicas de reprogramação mental",
  "Acesso imediato após a compra",
  "Garantia de 7 dias — risco zero",
];

export default function PricingSection() {
  return (
    <section className="bg-navy-950 px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <ScrollAnimator>
          <SectionHeading
            title="Invista em Você"
            subtitle="Quanto vale uma transformação completa da sua mentalidade?"
          />
        </ScrollAnimator>

        <ScrollAnimator>
          <div className="rounded-2xl border border-navy-700 bg-navy-800 p-8 text-center md:p-12">
            {/* Value anchoring */}
            <div className="mb-8 space-y-2 text-gray-400">
              <p>
                Uma sessão de terapia:{" "}
                <span className="text-white line-through">R$ 200+</span>
              </p>
              <p>
                Um curso de desenvolvimento pessoal:{" "}
                <span className="text-white line-through">R$ 500+</span>
              </p>
              <p>
                Um programa de coaching:{" "}
                <span className="text-white line-through">R$ 2.000+</span>
              </p>
            </div>

            <div className="mb-2 text-gray-400">
              De{" "}
              <span className="text-xl text-white line-through">R$ 97,00</span>
            </div>
            <div className="mb-1 text-lg text-orange-400">Por apenas</div>
            <div className="mb-2 text-6xl font-extrabold text-white md:text-7xl">
              R$ 27<span className="text-3xl">,00</span>
            </div>
            <p className="mb-8 text-gray-400">
              Menos de <strong className="text-orange-300">R$ 0,30 por dia</strong>{" "}
              de transformação
            </p>

            {/* What's included */}
            <ul className="mb-10 space-y-3 text-left">
              {included.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-sm text-orange-400">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <CTAButton
              label="Quero Transformar Minha Mente"
              sublabel="Acesso imediato • Garantia de 7 dias"
              size="large"
              className="w-full"
            />
          </div>
        </ScrollAnimator>
      </div>
    </section>
  );
}

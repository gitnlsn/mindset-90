import ScrollAnimator from "./ScrollAnimator";
import CTAButton from "./CTAButton";

export default function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 px-4 py-20">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,117,26,0.1)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-3xl text-center">
        <ScrollAnimator>
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            Daqui a 90 Dias, Você Vai Agradecer a Si Mesmo
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-gray-300">
            Você tem duas opções: continuar onde está, repetindo os mesmos
            padrões... ou dar o primeiro passo para uma{" "}
            <strong className="text-orange-400">transformação real</strong>.
          </p>
          <p className="mt-4 text-lg text-gray-400">
            A mudança começa agora. E o investimento é menor que um lanche.
          </p>
        </ScrollAnimator>

        <ScrollAnimator className="mt-10">
          <CTAButton
            label="Sim, Quero Mudar Minha Vida Agora"
            sublabel="R$ 27,00 • Acesso imediato • Garantia de 7 dias"
            size="large"
          />
        </ScrollAnimator>

        {/* Trust badges */}
        <ScrollAnimator className="mt-12">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span className="text-lg">🔒</span>
              <span>Pagamento 100% seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">⚡</span>
              <span>Acesso imediato</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">✅</span>
              <span>Garantia de 7 dias</span>
            </div>
          </div>
        </ScrollAnimator>
      </div>
    </section>
  );
}

import Image from "next/image";
import ScrollAnimator from "./ScrollAnimator";
import CTAButton from "./CTAButton";
import SectionHeading from "./SectionHeading";

export default function BookShowcase() {
  return (
    <section className="bg-navy-950 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <ScrollAnimator>
          <SectionHeading
            title="Conheça o Método"
            subtitle="Um guia prático de 90 dias para reprogramar sua mente e transformar seus resultados."
          />
        </ScrollAnimator>

        <ScrollAnimator>
          <div className="flex flex-col items-center gap-10 md:flex-row">
            <div className="flex-shrink-0">
              <Image
                src="/images/capa.png"
                alt="Mindset em 90 Dias — Capa do Ebook"
                width={280}
                height={420}
                className="book-glow rounded-lg"
              />
            </div>
            <div className="flex-1">
              <h3 className="mb-4 text-2xl font-bold text-white">
                Mindset em 90 Dias
              </h3>
              <p className="mb-4 text-lg leading-relaxed text-gray-300">
                Este não é mais um livro de autoajuda genérico. É um{" "}
                <strong className="text-orange-400">método estruturado</strong>{" "}
                dividido em 3 fases de 30 dias, com exercícios práticos
                diários que vão reprogramar a forma como você pensa, sente e
                age.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span> Fase 1:
                  Autoconsciência e quebra de padrões
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span> Fase 2:
                  Reprogramação de crenças limitantes
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span> Fase 3:
                  Consolidação de novos hábitos mentais
                </li>
              </ul>
            </div>
          </div>
        </ScrollAnimator>

        {/* Flyer images */}
        <ScrollAnimator className="mt-16">
          <h3 className="mb-8 text-center text-xl font-semibold text-white">
            Veja o que você vai encontrar dentro do ebook:
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { src: "/images/flyer-01.png", alt: "Conteúdo do ebook — Página 1" },
              { src: "/images/flyer-02.png", alt: "Conteúdo do ebook — Página 2" },
              { src: "/images/flyer-03.png", alt: "Conteúdo do ebook — Página 3" },
            ].map((flyer) => (
              <div
                key={flyer.src}
                className="overflow-hidden rounded-xl border border-navy-700"
              >
                <Image
                  src={flyer.src}
                  alt={flyer.alt}
                  width={400}
                  height={560}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </ScrollAnimator>

        <ScrollAnimator className="mt-12 text-center">
          <CTAButton
            label="Quero Meu Exemplar"
            sublabel="Por apenas R$ 27,00"
          />
        </ScrollAnimator>
      </div>
    </section>
  );
}

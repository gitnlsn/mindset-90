import Image from "next/image";
import CTAButton from "./CTAButton";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 px-4 py-16 md:py-24">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,117,26,0.08)_0%,transparent_70%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 md:flex-row md:gap-16">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
            Transforme Sua Mente em Apenas{" "}
            <span className="text-orange-500">90 Dias</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-300 md:text-xl">
            O método prático que já ajudou centenas de pessoas a reprogramar sua
            mentalidade, superar bloqueios e conquistar uma vida com mais
            propósito e resultados reais.
          </p>
          <div className="mt-8">
            <CTAButton
              label="Quero Transformar Minha Mente"
              sublabel="Por apenas R$ 27,00"
              size="large"
            />
          </div>
        </div>

        {/* Book cover */}
        <div className="flex-shrink-0">
          <div className="book-glow">
            <Image
              src="/images/capa.png"
              alt="Mindset em 90 Dias — Capa do Ebook"
              width={380}
              height={570}
              priority
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

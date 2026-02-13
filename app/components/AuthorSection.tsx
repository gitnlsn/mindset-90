import Image from "next/image";
import ScrollAnimator from "./ScrollAnimator";
import SectionHeading from "./SectionHeading";

export default function AuthorSection() {
  return (
    <section className="bg-navy-950 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <ScrollAnimator>
          <SectionHeading title="Sobre o Autor" />
        </ScrollAnimator>

        <ScrollAnimator>
          <div className="flex flex-col items-center gap-8 md:flex-row">
            <div className="flex-shrink-0">
              <Image
                src="/images/author.jpg"
                alt="Mauricio Martins — Autor"
                width={240}
                height={240}
                className="rounded-2xl border-2 border-navy-700"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-white">
                Mauricio Martins
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-gray-300">
                Especialista em desenvolvimento pessoal e reprogramação mental,
                Mauricio dedica sua carreira a ajudar pessoas a superarem suas
                limitações internas. Após anos de estudo em psicologia
                comportamental, neurociência e alta performance, ele criou o
                método <strong className="text-orange-400">Mindset em 90 Dias</strong>{" "}
                — um sistema prático e acessível para qualquer pessoa que deseja
                transformar sua mentalidade e seus resultados de vida.
              </p>
              <p className="mt-4 text-gray-400">
                &quot;Acredito que toda mudança real começa na mente. E se você está
                aqui, é porque já deu o primeiro passo.&quot;
              </p>
            </div>
          </div>
        </ScrollAnimator>
      </div>
    </section>
  );
}

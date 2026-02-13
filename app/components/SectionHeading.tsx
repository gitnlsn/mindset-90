interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 text-center">
      <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-orange-500" />
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface Value {
  icon: string;
  title: string;
  titleAmharic?: string;
  description: string;
}

interface ValuesGridProps {
  title: string;
  subtitle?: string;
  values: Value[];
}

export default function ValuesGrid({ title, subtitle, values }: ValuesGridProps) {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="heading-md text-primary-brown mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-text-light max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center">
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-4 text-4xl flex items-center justify-center bg-secondary-cream rounded-full">
                {value.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {value.title}
              </h3>
              
              {/* Amharic title */}
              {value.titleAmharic && (
                <p className="text-sm text-gray-600 font-ethiopic mb-2" lang="am">
                  {value.titleAmharic}
                </p>
              )}
              
              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
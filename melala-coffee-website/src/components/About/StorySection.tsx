import Image from 'next/image';

interface StorySectionProps {
  title: string;
  subtitle?: string;
  content: string[];
  image?: {
    src: string;
    alt: string;
  };
  imagePosition?: 'left' | 'right';
  backgroundColor?: 'white' | 'cream';
  titleAmharic?: string;
}

export default function StorySection({
  title,
  subtitle,
  content,
  image,
  imagePosition = 'right',
  backgroundColor = 'white',
  titleAmharic
}: StorySectionProps) {
  const bgClass = backgroundColor === 'cream' ? 'bg-secondary-cream' : 'bg-white';
  
  return (
    <section className={`py-12 md:py-16 ${bgClass}`}>
      <div className="container mx-auto px-4">
        <div className={`grid grid-cols-1 ${image ? 'lg:grid-cols-2' : ''} gap-8 lg:gap-12 items-center`}>
          
          {/* Image - Left Position */}
          {image && imagePosition === 'left' && (
            <div className="relative">
              <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          )}

          {/* Content */}
          <div className={`${image ? 'lg:px-6' : 'max-w-4xl mx-auto text-center'}`}>
            {/* Title and Amharic title */}
            <div className="mb-6">
              <h2 className="heading-md text-primary-brown mb-2">
                {title}
              </h2>
              {titleAmharic && (
                <p className="text-xl text-gray-600 font-ethiopic mb-2" lang="am">
                  {titleAmharic}
                </p>
              )}
              {subtitle && (
                <p className="text-lg text-text-light font-medium">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Content paragraphs */}
            <div className="space-y-4 text-gray-700 leading-relaxed">
              {content.map((paragraph, index) => (
                <p key={index} className="text-base md:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Image - Right Position */}
          {image && imagePosition === 'right' && (
            <div className="relative">
              <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          )}
          
        </div>
      </div>
    </section>
  );
}
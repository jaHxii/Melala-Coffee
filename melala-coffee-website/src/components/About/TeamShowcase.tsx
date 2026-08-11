import Image from 'next/image';
import { ExtendedTeamMember } from '@/types';

interface TeamShowcaseProps {
  title: string;
  titleAmharic?: string;
  subtitle?: string;
  teamMembers: ExtendedTeamMember[];
}

export default function TeamShowcase({ title, titleAmharic, subtitle, teamMembers }: TeamShowcaseProps) {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="heading-md text-primary-brown mb-2">
            {title}
          </h2>
          {titleAmharic && (
            <p className="text-xl text-gray-600 font-ethiopic mb-4" lang="am">
              {titleAmharic}
            </p>
          )}
          {subtitle && (
            <p className="text-lg text-text-light max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Team members grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200 max-w-sm mx-auto">
              {/* Team member photo */}
              <div className="relative h-64 sm:h-72 lg:h-64 bg-secondary-cream">
                <Image
                  src={member.image.src}
                  alt={member.image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                  quality={80}
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />
              </div>
              
              {/* Team member information */}
              <div className="p-6">
                {/* Name */}
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                
                {/* Amharic name */}
                {member.nameAmharic && (
                  <p className="text-sm text-gray-600 font-ethiopic mb-2" lang="am">
                    {member.nameAmharic}
                  </p>
                )}
                
                {/* Role */}
                <p className="text-primary-brown font-medium mb-1">
                  {member.role}
                </p>
                
                {/* Amharic role */}
                {member.roleAmharic && (
                  <p className="text-sm text-primary-brown/70 font-ethiopic mb-3" lang="am">
                    {member.roleAmharic}
                  </p>
                )}
                
                {/* Experience */}
                <p className="text-sm text-gray-500 mb-3">
                  {member.yearsExperience} year{member.yearsExperience !== 1 ? 's' : ''} experience
                </p>
                
                {/* Specialty */}
                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700 mb-1">Specialty:</p>
                  <p className="text-sm text-gray-600">
                    {member.specialty}
                  </p>
                </div>
                
                {/* Bio */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
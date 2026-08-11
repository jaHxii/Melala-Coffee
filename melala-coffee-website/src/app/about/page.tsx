import type { Metadata } from 'next';
import StorySection from '@/components/About/StorySection';
import ValuesGrid from '@/components/About/ValuesGrid';
import TeamShowcase from '@/components/About/TeamShowcase';
import CafeGallery from '@/components/About/CafeGallery';
import { getTeamMembers } from '@/data/businessInfo';

export const metadata: Metadata = {
  title: "About Us | Melala Coffee Wesen - Ethiopian Coffee Heritage & Community",
  description: "Discover our story: Melala Coffee brings authentic Ethiopian coffee culture to Wesen, Addis Ababa. Learn about our traditional coffee ceremonies, local team, and community mission.",
  keywords: [
    "Melala Coffee story",
    "Ethiopian coffee heritage",
    "Wesen community café", 
    "traditional coffee ceremony Addis Ababa",
    "Ethiopian coffee culture",
    "coffee shop team Wesen",
    "authentic jebena ceremony",
    "Ethiopian coffee philosophy",
    "community coffee shop",
    "coffee history Ethiopia"
  ],
  openGraph: {
    title: "About Melala Coffee Wesen | Ethiopian Coffee Heritage",
    description: "Discover our story of bringing authentic Ethiopian coffee culture to Wesen, Addis Ababa. Traditional ceremonies, community spirit & coffee heritage.",
    url: "https://melalacoffee.com/about",
    siteName: "Melala Coffee Wesen",
    images: [
      {
        url: "/gallery-interior-main.jpg",
        width: 1200,
        height: 630,
        alt: "Interior of Melala Coffee Wesen showcasing Ethiopian coffee culture and community atmosphere",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Melala Coffee Wesen | Ethiopian Heritage",
    description: "Authentic Ethiopian coffee culture in Wesen, Addis Ababa. Traditional ceremonies, community spirit & coffee heritage.",
    images: ["/gallery-interior-main.jpg"],
  },
  alternates: {
    canonical: "https://melalacoffee.com/about",
  },
};

export default function AboutPage() {
  const galleryImages = [
    {
      src: "/gallery-interior-main.jpg",
      alt: "Main interior of Melala Coffee showing comfortable seating and warm atmosphere",
      caption: "Our welcoming interior space",
      captionAmharic: "የእኛ አስተናጋጅ የውስጥ ቦታ"
    },
    {
      src: "/gallery-coffee-bar.jpg", 
      alt: "Coffee bar area with traditional Ethiopian coffee equipment and baristas at work",
      caption: "Traditional coffee preparation area",
      captionAmharic: "የባህላዊ ቡና ዝግጅት ቦታ"
    },
    {
      src: "/gallery-seating-area.jpg",
      alt: "Comfortable seating area perfect for conversations and community gatherings", 
      caption: "Community seating and gathering space",
      captionAmharic: "የማህበረሰብ መቀመጫ እና መሰብሰቢያ ቦታ"
    },
    {
      src: "/gallery-outdoor-terrace.jpg",
      alt: "Outdoor terrace area with views of the Wesen neighborhood",
      caption: "Outdoor terrace overlooking Wesen",
      captionAmharic: "ወሰንን የሚመለከት የውጭ ቴራስ"
    },
    {
      src: "/hero-coffee-ceremony.jpg",
      alt: "Traditional Ethiopian coffee ceremony setup with jebena and incense",
      caption: "Traditional coffee ceremony experience", 
      captionAmharic: "የባህላዊ የቡና ሥነ ሥርዓት ተሞክሮ"
    },
    {
      src: "/gallery-interior-main.jpg",
      alt: "Evening atmosphere at Melala Coffee with warm lighting",
      caption: "Evening ambiance with warm lighting",
      captionAmharic: "ሙቅ ብርሃን ያለው የምሽት ድባብ"
    }
  ];

  const values = [
    {
      icon: '☕',
      title: 'Quality',
      titleAmharic: 'ጥራት',
      description: 'We source the finest single-origin Ethiopian beans and roast them in small batches to ensure every cup meets our high standards.'
    },
    {
      icon: '🤝',
      title: 'Community',
      titleAmharic: 'ማህበረሰብ',
      description: 'Our café serves as a gathering place where neighbors connect, stories are shared, and friendships flourish over coffee.'
    },
    {
      icon: '🏛️',
      title: 'Tradition',
      titleAmharic: 'ባህል',
      description: 'We honor the ancient Ethiopian coffee ceremony and traditional brewing methods that have been passed down through generations.'
    },
    {
      icon: '🌱',
      title: 'Sustainability',
      titleAmharic: 'ዘለቃይነት',
      description: 'We support local farmers, use eco-friendly practices, and contribute to the sustainable development of our community.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-primary-brown to-primary-brown/90">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="text-center text-white max-w-4xl mx-auto">
            <h1 className="heading-xl mb-4">
              About Melala Coffee
            </h1>
            <p className="text-xl font-ethiopic mb-6" lang="am">
              ስለ ሜላላ ቡና ወሰን
            </p>
            <p className="text-lg md:text-xl leading-relaxed opacity-95">
              Where Ethiopian coffee tradition meets community spirit in the heart of Wesen
            </p>
          </div>
        </div>
      </div>

      {/* Origin Story */}
      <StorySection
        title="Our Story"
        titleAmharic="የእኛ ታሪክ"
        subtitle="From a vision to a community cornerstone"
        content={[
          "Melala Coffee was born from a deep love for authentic Ethiopian coffee culture and a vision to create a genuine community gathering place in Wesen. Our founders recognized the need for a space where the ancient tradition of coffee ceremony could thrive alongside modern café culture.",
          "Located in the vibrant Wesen area of Addis Ababa, we opened our doors with a mission to serve not just exceptional coffee, but to foster connections. Every cup we serve carries the story of Ethiopian coffee heritage, from the highland farms where our beans grow to the traditional ceremonies that celebrate coffee as a gift.",
          "Today, Melala Coffee stands as more than just a café – we are a bridge between tradition and innovation, a place where the aroma of freshly roasted beans mingles with the warmth of community conversations."
        ]}
        image={{
          src: "/hero-coffee-ceremony.jpg",
          alt: "Traditional Ethiopian coffee ceremony at Melala Coffee"
        }}
        imagePosition="right"
        backgroundColor="white"
      />

      {/* Coffee Philosophy */}
      <StorySection
        title="Our Coffee Philosophy"
        titleAmharic="የቡና ፍልስፍናችን"
        subtitle="Honoring Ethiopia's gift to the world"
        content={[
          "Ethiopia is the birthplace of coffee, and we take this heritage seriously. Every bean we serve comes from carefully selected Ethiopian farms, representing the diverse flavor profiles of our country's unique coffee regions – from the bright, floral notes of Yirgacheffe to the wine-like complexity of Sidamo.",
          "Our roasting process honors traditional methods while embracing modern techniques to bring out the best in every bean. We roast in small batches to ensure freshness and quality, treating each batch with the care and respect that Ethiopian coffee deserves.",
          "The traditional coffee ceremony – from the washing and roasting of green beans to the careful brewing in clay jebena pots – is more than a process; it's a celebration. We offer this authentic experience to share the cultural significance of coffee in Ethiopian life."
        ]}
        image={{
          src: "/hero-coffee-ceremony.jpg",
          alt: "Coffee roasting and traditional jebena preparation"
        }}
        imagePosition="left"
        backgroundColor="cream"
      />

      {/* Values Section */}
      <ValuesGrid
        title="Our Values"
        subtitle="The principles that guide everything we do at Melala Coffee"
        values={values}
      />

      {/* Team Showcase */}
      <TeamShowcase
        title="Meet Our Team"
        titleAmharic="የእኛን ቡድን አወቁ"
        subtitle="The passionate people behind every cup of coffee at Melala Coffee"
        teamMembers={getTeamMembers()}
      />

      {/* Café Space Gallery */}
      <CafeGallery
        title="Our Space"
        titleAmharic="የእኛ ቦታ"
        subtitle="Discover the welcoming atmosphere and authentic Ethiopian ambiance of Melala Coffee"
        images={galleryImages}
      />

      {/* Mission Statement */}
      <StorySection
        title="Our Mission"
        titleAmharic="የእኛ ተልእኮ"
        content={[
          "At Melala Coffee, our mission is to preserve and share authentic Ethiopian coffee culture while building a thriving community space. We believe that coffee is more than a beverage – it's a connector of people, a carrier of stories, and a celebration of heritage.",
          "We are committed to supporting local coffee farmers, maintaining traditional brewing methods, and creating an inclusive environment where everyone feels welcome. Through every cup we serve and every interaction we have, we aim to strengthen the bonds that make our Wesen community special.",
          "Our vision extends beyond our café walls: we want to be a positive force in our neighborhood, a place that contributes to the economic and social well-being of our community while sharing the rich tradition of Ethiopian coffee with the world."
        ]}
        backgroundColor="cream"
      />

      {/* Call to Action */}
      <section className="py-12 md:py-16 bg-primary-brown text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="heading-md mb-6">Experience Our Story</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-95">
            Visit us in Wesen to experience authentic Ethiopian coffee culture and become part of our community story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/location"
              className="inline-flex items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-primary-brown bg-white hover:bg-gray-100 transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Find Us
            </a>
            <a
              href="/menu"
              className="inline-flex items-center px-6 py-3 border-2 border-white rounded-lg shadow-sm text-base font-medium text-white hover:bg-white hover:text-primary-brown transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              View Menu
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
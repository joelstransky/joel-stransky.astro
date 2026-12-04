import React from 'react';
import buyOnAmazon from '../../assets/buy-on-amazon.png';

interface AmazonBookCTAProps {
  link: string;
  coverImage: string;
}

export const AmazonBookCTA: React.FC<AmazonBookCTAProps> = ({ link, coverImage }) => {
  const amazonUrl = link && link !== '#' ? link : 'https://a.co/d/9R6LUu5';

  return (
    <section data-no-lightbox className="relative w-full max-w-3xl mx-auto my-16 px-4">
      <div className="bg-surface-secondary rounded-sm border border-border-card overflow-hidden flex flex-col sm:flex-row items-center transition-colors duration-300">
        {/* Image Section */}
        <div className="w-full sm:w-48 h-48 sm:h-auto bg-surface-tertiary flex items-center justify-center p-6 border-b sm:border-b-0 sm:border-r border-border-subtle shrink-0">
          <div className="relative w-24 aspect-[1/1] shadow-md">
            <img
              src={coverImage}
              alt="Quiet Piggy Book Cover"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full p-8 flex flex-col justify-center text-left">
          <h3 className="text-xl font-bold text-foreground-primary mb-2 font-serif">
            Quiet Piggy
          </h3>
          <p className="text-foreground-secondary text-base mb-4 leading-relaxed">
            Peggy is a pig who refuses to take things at face value. Her unyielding desire to understand how things truly work teaches her town a timeless lesson about the dangers of rushing toward convenient solutions—and the power of speaking your mind.
          </p>
          <p className="text-foreground-muted text-xs mb-6">
            Hardcopies of the book are available for purchase on Amazon.
          </p>

          <div>
            <a
              href={amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[50px] inline-block"
            >
              <img
                src={buyOnAmazon.src}
                alt="Buy Quiet Piggy on Amazon"
                title="Buy On Amazon"
                className="h-full object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

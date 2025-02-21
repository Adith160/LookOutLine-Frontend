import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    rating: 5,
    text: "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 2,
    name: 'Michael Chen',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    rating: 5,
    text: "Some quick example text to build on the card title and make up the bulk of the card's content.",
  },
  {
    id: 3,
    name: 'Emily Davis',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    rating: 5,
    text: "'Some quick example text to build on the card title and make up the bulk of the card's content.'",
  },
  {
    id: 4,
    name: 'Wilson',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400',
    rating: 5,
    text: "'Some quick example text to build on the card title and make up the bulk of the card's content.'",
  },
  {
    id: 5,
    name: 'James Wilson',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400',
    rating: 5,
    text: "'Some quick example text to build on the card title and make up the bulk of the card's content.'",
  },
  {
    id: 6,
    name: 'James Wilson',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400',
    rating: 5,
    text: "'Some quick example text to build on the card title and make up the bulk of the card's content.'",
  },
];

const chunkArray = (array, size) => {
  return Array.from({ length: Math.ceil(array.length / size) }, (_, index) =>
    array.slice(index * size, index * size + size)
  );
};

const TestimonialSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slidesPerView = {
    mobile: 1,
    desktop: 2,
  };

  const getSlidesPerView = () => {
    if (typeof window === 'undefined') return slidesPerView.desktop;
    if (window.innerWidth < 768) return slidesPerView.mobile;
    return slidesPerView.desktop;
  };

  const [itemsPerSlide, setItemsPerSlide] = useState(getSlidesPerView());

  React.useEffect(() => {
    const handleResize = () => {
      setItemsPerSlide(getSlidesPerView());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const slides = chunkArray(testimonials, itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="bg-[#f0f2f4] py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-3">
            <div className="relative">
              <h2 className="text-3xl sm:text-5xl lg:text-5xl font-bold text-black relative mb-10">
                What our customers say
              </h2>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={prevSlide}
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-sm"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-sm"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-9 overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((group, index) => (
                <div 
                  key={index} 
                  className="flex flex-shrink-0 w-full gap-4 md:gap-6"
                >
                  {group.map((testimonial) => (
                    <div 
                      key={testimonial.id} 
                      className="bg-white rounded-lg overflow-hidden shadow-md flex-1"
                      style={{ 
                        minWidth: `calc(${100 / itemsPerSlide}% - ${(itemsPerSlide - 1) * 16 / itemsPerSlide}px)`,
                        maxWidth: `calc(${100 / itemsPerSlide}% - ${(itemsPerSlide - 1) * 16 / itemsPerSlide}px)`
                      }}
                    >
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name} 
                        className="w-full h-40 sm:h-48 md:h-56 object-cover"
                      />
                      <div className="p-4 sm:p-6">
                        <h3 className="text-lg sm:text-xl font-semibold mb-2">{testimonial.name}</h3>
                        <div className="flex gap-1 mb-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                          ))}
                        </div>
                        <p className="text-gray-600 text-sm sm:text-base">{testimonial.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;
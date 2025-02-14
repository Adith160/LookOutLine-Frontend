import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Home, Briefcase } from 'lucide-react';
import { FcServices } from "react-icons/fc";
import { Servicestyles } from '../Service/Servicestyles';

const services = [
  { id: 1, title: "Residential Cleaning", description: "We provide the best service quality for residential cleaning.", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1000", icon: Home },
  { id: 2, title: "Office Cleaning", description: "Professional office cleaning services to keep your workspace spotless.", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1000", icon: Briefcase },
  { id: 3, title: "Floor Cleaning", description: "Expert floor cleaning to maintain a pristine environment.", image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=1000", icon: Home },
  { id: 4, title: "Window Cleaning", description: "Crystal-clear window cleaning for homes and offices.", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1000", icon: Home },
  { id: 5, title: "Carpet Cleaning", description: "Deep carpet cleaning for a fresh and allergen-free space.", image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=1000", icon: Briefcase },
  { id: 6, title: "Deep Cleaning", description: "Thorough deep cleaning services for a spotless environment.", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1000", icon: Home }
];

const ServiceCard = ({ service }) => (
  <div className={Servicestyles.servicecardmain}>
    <div className={Servicestyles.card}>
      <img src={service.image} alt={service.title} className={Servicestyles.img} />
      <button className={Servicestyles.button}>
          <ChevronRight className={Servicestyles.arrow} />
        </button>
        </div>
    <h3 className={Servicestyles.title}>{service.title}</h3>
    <p className={Servicestyles.desc}>{service.description}</p>
    <div className={Servicestyles.divmain}>
      <div className={Servicestyles.div1}>
        {React.createElement(service.icon, { className: "w-7 h-7 text-gray-600" })}
      </div>
    </div>
  </div>
);

const Service = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [servicesPerSlide, setServicesPerSlide] = useState(3);
  
  useEffect(() => {
    const updateServicesPerSlide = () => {
      if (window.innerWidth < 640) {
        setServicesPerSlide(1);
      } else if (window.innerWidth < 1024) {
        setServicesPerSlide(2);
      } else {
        setServicesPerSlide(3);
      }
    };
    updateServicesPerSlide();
    window.addEventListener("resize", updateServicesPerSlide);
    return () => window.removeEventListener("resize", updateServicesPerSlide);
  }, []);
  
  const totalSlides = Math.ceil(services.length / servicesPerSlide);
  
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <div className={Servicestyles.div2}>
      <div className={Servicestyles.div3}>
        <div className={Servicestyles.mainbox}>
          <div>

<span className={Servicestyles.heading}>
  <FcServices className={Servicestyles.ourservices} /> OUR SERVICES
</span>


            <h2 className={Servicestyles.manyfields}>
  We work in many fields to clean
  <br className="hidden sm:inline" />
  your surrounding area
</h2>

          </div>
          <div className="flex gap-2">
            <button onClick={prevSlide} className={Servicestyles.button1}>
              <ChevronLeft className={Servicestyles.icon} />
            </button>
            <button onClick={nextSlide} className={Servicestyles.button1}>
              <ChevronRight className={Servicestyles.icon} />
            </button>
          </div>
        </div>

        <div className={Servicestyles.div4}>
          <div className={Servicestyles.slide} style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {[...Array(totalSlides)].map((_, index) => (
              <div key={index} className={Servicestyles.Slides}>
                {services.slice(index * servicesPerSlide, (index + 1) * servicesPerSlide).map(service => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;
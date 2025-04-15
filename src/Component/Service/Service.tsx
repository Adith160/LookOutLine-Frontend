import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Settings,
  Wrench,
  ChevronRight,
  X,
  AlertCircle as CircleAlert,
  CheckCircle as CircleCheck,
  ShieldCheck,
  Star as StarIcon,
} from "lucide-react";
import { Servicestyles } from "./Servicestyles";
import { useCart } from "../Cart/cartcontext";

interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  serviceImage: string;
  icon: string;
  details: {
    services: string[];
    issues: Array<{
      issue: string;
      cause: string;
      solution: string;
    }>;
    reviewStats: number[];
  };
}
const SkeletonCard = () => (
  <div className={Servicestyles.servicecardmain}>
    <div className="relative">
      <div className={`${Servicestyles.imageContainer} animate-pulse`}>
        <div className="w-full h-48 bg-gray-200 rounded-lg"></div>
        <div className={`${Servicestyles.viewButton} bg-gray-300`}></div>
      </div>
    </div>
    <div className={Servicestyles.contentContainer}>
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-full"></div>
    </div>
  </div>
);


const ServiceModal = ({
  isOpen,
  onClose,
  service,
  serviceQuantities,
  setServiceQuantities,
}: {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
  serviceQuantities: Record<number, { showQuantity: boolean; quantity: number }>;
  setServiceQuantities: React.Dispatch<React.SetStateAction<Record<number, { showQuantity: boolean; quantity: number }>>>;
}) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  if (!isOpen || !service) return null;

  const showQuantity = serviceQuantities[service.id]?.showQuantity || false;
  const quantity = serviceQuantities[service.id]?.quantity || 1;

  const handleAddClick = () => {
    setServiceQuantities((prev) => ({
      ...prev,
      [service.id]: { showQuantity: true, quantity: 1 },
    }));
  };

  const increaseQuantity = () => {
    setServiceQuantities((prev) => ({
      ...prev,
      [service.id]: {
        ...prev[service.id],
        quantity: prev[service.id].quantity + 1,
      },
    }));
  };

  const decreaseQuantity = () => {
    setServiceQuantities((prev) => {
      const newQuantity = prev[service.id].quantity - 1;
      if (newQuantity < 1) {
        const { [service.id]: _, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [service.id]: {
          ...prev[service.id],
          quantity: newQuantity,
        },
      };
    });
  };

  const handleDone = () => {
    const cartItem = {
      id: service.id,
      productName: service.title,
      price: service.price,
      imageUrls: [service.serviceImage],
      stockQuantity: quantity,
    };

    addToCart(cartItem, quantity);
    toast.success("Service added to cart")
    navigate("/cart");
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-opacity-50 backdrop-brightness-30 z-40"
        onClick={onClose}
      />
      <div className="fixed inset-x-0 top-[var(--modal-top,12vh)] bottom-4 z-50 flex items-start justify-center px-4 sm:px-6">
        <div className="bg-white w-full max-w-2xl h-full overflow-y-auto rounded-lg relative flex flex-col">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-50 p-1.5 bg-white hover:bg-gray-100 rounded-full shadow-lg"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          <div className="sticky top-0 bg-white z-10 p-4 border-b">
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold">{service.title}</h2>
              <div className="flex flex-col space-y-2">
                <div className="flex items-center text-blue-500">
                  <StarIcon className="w-4 sm:w-5 h-4 sm:h-5" />
                  <span className="text-base sm:text-lg font-semibold text-black ml-1">
                    {service.rating} ({service.reviews} reviews)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base sm:text-lg font-medium text-black">
                    ₹{service.price}
                  </span>
                  {!showQuantity ? (
                    <button
                      onClick={handleAddClick}
                      className="px-4 sm:px-6 py-2 bg-blue-600 text-white text-sm sm:text-base rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Add
                    </button>
                  ) : (
                    <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                      <button
                        onClick={decreaseQuantity}
                        className="w-7 sm:w-8 h-7 sm:h-8 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded"
                      >
                        -
                      </button>
                      <span className="w-6 sm:w-8 text-center text-sm sm:text-base">
                        {quantity}
                      </span>
                      <button
                        onClick={increaseQuantity}
                        className="w-7 sm:w-8 h-7 sm:h-8 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2 order-2 sm:order-1">
                  {service.details.services.map((item, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <CircleCheck className="w-4 sm:w-5 h-4 sm:h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm sm:text-base leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="relative h-48 sm:h-64 order-1 sm:order-2">
                  <img
                    src={service.serviceImage}
                    alt={service.title}
                    className="w-full h-full object-cover rounded-lg shadow-md"
                  />
                </div>
              </div>

              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <div className="min-w-full inline-block align-middle">
                  <div className="overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="px-3 py-2 sm:p-3 text-left text-xs sm:text-sm font-medium text-gray-500">
                            Issue
                          </th>
                          <th className="px-3 py-2 sm:p-3 text-left text-xs sm:text-sm font-medium text-gray-500">
                            Possible Cause
                          </th>
                          <th className="px-3 py-2 sm:p-3 text-left text-xs sm:text-sm font-medium text-gray-500">
                            Solution
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {service.details.issues.map((item, index) => (
                          <tr key={index}>
                            <td className="px-3 py-2 sm:p-3 text-xs sm:text-sm text-gray-800">
                              {item.issue}
                            </td>
                            <td className="px-3 py-2 sm:p-3 text-xs sm:text-sm text-gray-800">
                              {item.cause}
                            </td>
                            <td className="px-3 py-2 sm:p-3 text-xs sm:text-sm text-gray-800">
                              {item.solution}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-4">
                  Please Note:-
                </h3>
                <div className="space-y-2">
                  {[
                    "Ensure that the premises are available without interruption during the service technician working hours.",
                    "The customer may need to provide the Ladder.",
                    "Mobile configuration can be done if internet connectivity is available on the premises.",
                    "The installer's liability is limited to patching holes made during installation. They are not responsible for providing paint or wall coverings to match existing colors.",
                    "Payment for accessories like HDMI cables, pipes, clamps, etc., will be charged extra.",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <CircleAlert className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-100 p-4 sm:p-6 rounded-lg flex flex-col items-center space-y-4 shadow-md">
                  <ShieldCheck className="w-7 sm:w-9 h-7 sm:h-9 text-gray-700 mt-6" />
                  <div className="text-center">
                    <p className="text-base sm:text-lg font-semibold">
                      30-day service
                    </p>
                    <p className="text-base sm:text-lg font-semibold">
                      warranty
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-lg shadow-md">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl sm:text-3xl font-bold">
                      {service.rating}
                    </span>
                    <span className="text-sm sm:text-base text-gray-600">
                      {service.reviews} reviews
                    </span>
                  </div>

                  <div className="mt-2 space-y-1">
                    {[5, 4, 3, 2, 1].map((star, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="text-sm sm:text-base">{star}★</span>
                        <div className="w-32 sm:w-48 bg-gray-200 h-2 rounded overflow-hidden">
                          <div
                            className="bg-black h-2 rounded"
                            style={{
                              width: `${service.details.reviewStats[index]}%`,
                            }}
                          ></div>
                        </div>
                        <span className="text-xs sm:text-sm text-gray-600">
                          {Math.round(
                            (service.details.reviewStats[index] / 100) *
                              service.reviews
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t pt-4">
                <h3 className="text-lg sm:text-xl font-semibold mb-3">
                  All reviews
                </h3>

                <div className="mt-2 flex flex-wrap gap-2">
                  <button className="text-sm sm:text-base bg-gray-200 px-3 py-1 rounded">
                    Most detailed
                  </button>
                  <button className="text-sm sm:text-base bg-gray-200 px-3 py-1 rounded">
                    In my area
                  </button>
                  <button className="text-sm sm:text-base bg-gray-200 px-3 py-1 rounded">
                    Frequent users
                  </button>
                </div>

                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm sm:text-base font-semibold">
                      Anjani Devi
                    </span>
                    <div className="bg-green-500 text-white px-2 py-1 rounded flex items-center">
                      <StarIcon className="w-3 sm:w-4 h-3 sm:h-4 mr-1" /> 5
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Feb 12, 2025 • For {service.title}
                  </p>
                  <p className="mt-2 text-sm sm:text-base">
                    He is very polite and patient. He completed the work.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {showQuantity && (
            <div className="sticky bottom-0 bg-white border-t p-4">
              <button
                onClick={handleDone}
                className="w-full py-2.5 sm:py-3 bg-blue-600 text-white text-sm sm:text-base rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const Service = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [services, setServices] = useState<Service[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [serviceQuantities, setServiceQuantities] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(`${backendUrl}/api/services`);
        if (!response.ok) {
          throw new Error('Failed to fetch services');
        }
        const data = await response.json();
        setServices(data.services);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching services:', err);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      const servicesSection = document.querySelector(`.${Servicestyles.div2}`);
      if (servicesSection) {
        const rect = servicesSection.getBoundingClientRect();
        document.documentElement.style.setProperty(
          "--modal-top",
          `${rect.top}px`
        );
      }
    }
  }, [isModalOpen]);



  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  // if (loading) {
  //   return (
  //     <div className="min-h-screen bg-gray-100 flex items-center justify-center">
  //       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  //     </div>
  //   );
  // }
  
  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-red-600 mb-2">Error</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  const ServiceCard = ({ service }: { service: Service }) => (
    <div className={Servicestyles.servicecardmain}>
      <div className="relative">
        <div className={Servicestyles.imageContainer}>
          <img
            src={service.image}
            alt={service.title}
            className={Servicestyles.img}
          />
          <button
            onClick={() => handleServiceClick(service)}
            className={Servicestyles.viewButton}
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
      <div className={Servicestyles.contentContainer}>
        <h3 className={Servicestyles.title}>{service.title}</h3>
        <p className={Servicestyles.description}>
          {service.description}
        </p>

      </div>
    </div>
  );

  const LoadingView = () => (
    <div className={Servicestyles.div2}>
      <div className={Servicestyles.div3}>
        <div className={Servicestyles.mainbox}>
          <div>
            <div className="h-6 bg-gray-200 rounded w-32 animate-pulse"></div>
            <div className="h-12 bg-gray-200 rounded w-full mt-4 animate-pulse"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {[...Array(6)].map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return <LoadingView />;
  }



  return (
    <div className={Servicestyles.div2}>
      <div className={Servicestyles.div3}>
        <div className={Servicestyles.mainbox}>
          <div>
            <span className={Servicestyles.heading}>
              <Settings className={Servicestyles.ourservices} /> OUR SERVICES
            </span>
            <h2 className={Servicestyles.manyfields}>
              We Cover Every Aspect of CCTV
              <br className="hidden sm:inline" />
              Security Solutions
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>

      <ServiceModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        service={selectedService}
        serviceQuantities={serviceQuantities}
        setServiceQuantities={setServiceQuantities}
      />
    </div>
  );
};

export default Service;
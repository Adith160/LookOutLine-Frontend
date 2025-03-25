import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  Settings,
  ChevronLeft,
  ChevronRight,
  Wrench,
  X,
  AlertCircle as CircleAlert,
  CheckCircle as CircleCheck,
  ShieldCheck,
} from "lucide-react";
import { Servicestyles1 } from "./Servicestyles1";
import { StarIcon } from "lucide-react";
import { useCart } from "../Cart/cartcontext";
import analog from "../../assets/images/Analog.png";
import wifi from "../../assets/images/wifi.jpg";

const services = [
  {
    id: 1,
    title: "Analog CCTV Repair",
    description:
      "Quick and reliable repair services to restore your analog CCTV systems to full functionality.",
    image:
      "https://iindia.hik-connect.com/views/login/child/attendance/img/value_added_1.a8fc0bd6.webp",
    rating: 4.9,
    reviews: 892,
    price: 650,
    serviceImage: analog,
    icon: Wrench,
    details: {
      services: [
        "CCTV System Troubleshooting & Diagnosis",
        "Camera Repair & Replacement",
        "DVR Maintenance & Repair",
        "Power Supply & Voltage Checking",
        "Remote Viewing Setup & Networking Support",
        "Common Repair Conditions & Solutions",
      ],
      issues: [
        {
          issue: "No video signal",
          cause: "Power failure, loose BNC connection",
          solution: "Check power supply, tighten/replace cables",
        },
        {
          issue: "Blurry or distorted image",
          cause: "Dirty lens, damaged sensor",
          solution: "Clean lens, replace camera if needed",
        },
        {
          issue: "DVR not recording",
          cause: "HDD failure, firmware issue",
          solution: "Check HDD status, update firmware",
        },
        {
          issue: "Night vision not working",
          cause: "Faulty IR LEDs, low power",
          solution: "Replace camera or ensure proper power supply",
        },
        {
          issue: "Rolling or flickering screen",
          cause: "Ground loop issue, electrical interference",
          solution: "Use a ground loop isolator, re-route cables",
        },
        {
          issue: "No remote access",
          cause: "Network configuration issue",
          solution: "Check port forwarding, reset DVR network settings",
        },
      ],
      reviewStats: [92, 5, 1, 0.5, 1.5],
    },
  },
  {
    id: 2,
    title: "WIFI Camera Installation ",
    description:
      "Quick and easy installation of a WiFi camera for seamless security and remote monitoring.",
    image:
      "https://iindia.hik-connect.com/views/login/child/attendance/img/value_added_2.289886a1.webp",
    rating: 4.7,
    reviews: 654,
    price: 650,
    serviceImage: wifi,
    icon: Wrench,
    details: {
      services: [
        "Mounting the Camera",
        "Connecting the Camera to Power",
        "Download the Camera's App",
        "Set Up the Camera on the App",
        "Connect to Wi-Fi",
        "Test the Camera",
        "Adjust Settings",
        "Mount and Finalize",
      ],
      issues: [
        {
          issue: "Camera Wi-Fi Connection Issue",
          cause: "Incorrect Wi-Fi password, weak signal",
          solution:
            "Verify Wi-Fi password, reposition the camera closer to the router or use a Wi-Fi extender",
        },
        {
          issue: "Camera image is pixelated or blurry",
          cause: " Weak signal, dirty lens, camera resolution setting",
          solution:
            "Check Wi-Fi signal strength, clean the lens, adjust camera resolution settings",
        },
        {
          issue: "Motion detection not working",
          cause: "Incorrect app settings, camera sensitivity too low",
          solution:
            "Adjust motion detection settings in the app, increase sensitivity.",
        },
      ],
      reviewStats: [88, 7, 3, 1, 1],
    },
  },
  {
    id: 3,
    title: "IP CCTV Repair Services",
    description:
      "Reliable IP CCTV repair services for quick fixes, maintenance, and system restoration.",
    image:
      "https://iindia.hik-connect.com/views/login/child/attendance/img/value_added_1.a8fc0bd6.webp",
    rating: 4.8,
    reviews: 723,
    price: 650,
    serviceImage:
      "https://images.unsplash.com/photo-1595079676339-1534801ad6c5?w=500&auto=format",
    icon: Wrench,
    details: {
      services: [
        "IP Camera Troubleshooting & Diagnosis",
        "Camera Repair & Replacement",
        "NVR Maintenance & Repair",
        "Power Supply & Voltage Checking",
        "Remote Viewing Setup & Networking Support",
        "Common Repair Conditions & Solutions",
      ],
      issues: [
        {
          issue: "No video signal",
          cause: "Power failure, loose network connection",
          solution: "Check power supply, reconnect or replace cables",
        },
        {
          issue: "Blurry or distorted image",
          cause: "Dirty lens, damaged sensor",
          solution: "Clean lens, replace camera if needed",
        },
        {
          issue: "NVR not recording",
          cause: "HDD failure, firmware issue",
          solution: "Check HDD status, update firmware",
        },
        {
          issue: "Night vision not working",
          cause: "Faulty IR LEDs, low power",
          solution: "Replace camera or ensure proper power supply",
        },
        {
          issue: "Network disconnection",
          cause: "IP conflict, weak Wi-Fi signal",
          solution: "Check router settings, use wired connection",
        },
        {
          issue: "No remote access",
          cause: "Incorrect port forwarding, firewall",
          solution: "Configure router, adjust firewall settings",
        },
      ],
      reviewStats: [90, 6, 2, 1, 1],
    },
  },
  {
    id: 4,
    title: "Analog & IP CCTV Camera Refixing Services",
    description:
      "Professional refixing services for Analog & IP CCTV cameras to ensure optimal positioning and stability.",
    image:
      "https://iindia.hik-connect.com/views/login/child/attendance/img/value_added_1.a8fc0bd6.webp",
    rating: 4.6,
    reviews: 543,
    price: 650,
    serviceImage:
      "https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=500&auto=format",
    icon: Wrench,
    details: {
      services: [
        "Inspection of Existing Camera Mount & Position",
        "Assessment of Camera Alignment & Stability",
        "Removal & Repositioning of Camera",
        "Rewiring & Power Supply Adjustments",
        "Network & Connectivity Check (for IP Cameras)",
        "Testing & Final Optimization",
      ],
      issues: [
        {
          issue: "Camera misalignment",
          cause: "Loose mounting, external impact",
          solution: "Refix & securely tighten the camera mount",
        },
        {
          issue: "Camera shaking/vibrating",
          cause: "Weak mounting, strong wind impact",
          solution: "Reinforce mounting with strong brackets",
        },
        {
          issue: "Poor viewing angle",
          cause: "Incorrect installation position",
          solution: "Adjust & refix camera to the correct angle",
        },
        {
          issue: "Loose cables",
          cause: "Worn-out wiring, improper connections",
          solution: "Secure cables & refix for a stable connection",
        },
        {
          issue: "Camera obstruction",
          cause: "Blocked view due to objects or walls",
          solution: "Reposition to a clear line of sight",
        },
        {
          issue: "Water leakage inside camera",
          cause: "Improper sealing, loose casing",
          solution: "Refix & ensure weatherproof sealing",
        },
      ],
      reviewStats: [85, 8, 4, 2, 1],
    },
  },
  {
    id: 5,
    title: "DVR / NVR / IP Camera Password Reset Services",
    description:
      "Expert password reset services for DVRs, NVRs, and IP cameras to restore access and ensure system security.",
    image:
      "https://iindia.hik-connect.com/views/login/child/attendance/img/value_added_1.a8fc0bd6.webp",
    rating: 4.5,
    reviews: 432,
    price: 650,
    serviceImage:
      "https://images.unsplash.com/photo-1557862921-37829c790f19?w=500&auto=format",
    icon: Wrench,
    details: {
      services: [
        "Assessment of Device Model & Firmware Version",
        "Verification of Ownership & Authorization",
        "Password Reset Procedure (Software/Hardware Reset)",
        "System Configuration & New Password Setup",
        "Testing & Ensuring Proper Functionality",
        "User Guidance on Secure Password Management",
      ],
      issues: [
        {
          issue: "Forgot admin password",
          cause: "Lost credentials, incorrect login attempts",
          solution: "Perform system reset using default methods",
        },
        {
          issue: "Device locked",
          cause: "Security lockout",
          solution: "Reset using manufacturer-recommended method",
        },
        {
          issue: "No reset option",
          cause: "Firmware restrictions",
          solution: "Use master reset tools or contact manufacturer",
        },
      ],
      reviewStats: [82, 10, 5, 2, 1],
    },
  },
  {
    "id": 6,
    "title": "Biometric Repair & Reinstallation Services",
    "description": "Professional repair and reinstallation services for biometric systems to restore functionality and enhance security.",
    "image":      "https://iindia.hik-connect.com/views/login/child/attendance/img/value_added_1.a8fc0bd6.webp",

    "rating": 4.7,
    "reviews": 389,
    "price": 650,
    "serviceImage":       "https://iindia.hik-connect.com/views/login/child/attendance/img/value_added_1.a8fc0bd6.webp",

    "icon": Wrench,
    "details": {
      "services": [
        "Diagnosis of Biometric Scanner Issues",
        "Verification of System Compatibility",
        "Reinstallation & Calibration of Biometric Sensors",
        "Firmware Update & Security Patch Installation",
        "Testing & Ensuring System Accuracy",
        "User Training on Proper Usage & Maintenance"
      ],
      "issues": [
        {
          "issue": "Fingerprint scanner not working",
          "cause": "Hardware malfunction or software glitch",
          "solution": "Clean sensor, update drivers, or replace hardware"
        },
        {
          "issue": "System not recognizing enrolled users",
          "cause": "Corrupt data or outdated software",
          "solution": "Re-enroll users and update software"
        },
        {
          "issue": "Biometric authentication failure",
          "cause": "Sensor damage or incorrect settings",
          "solution": "Calibrate sensor and configure settings properly"
        }
      ],
      "reviewStats": [85, 8, 4, 2, 0]
    }
  },  
  {
    "id": 7,
    "title": "EM Lock Repair & Reinstallation Services",
    "description": "Expert repair and reinstallation services for electromagnetic locks to ensure secure and reliable access control.",
    "image":       "https://iindia.hik-connect.com/views/login/child/attendance/img/value_added_1.a8fc0bd6.webp",

    "rating": 4.6,
    "reviews": 275,
    "price": 650,
    "serviceImage":       "https://iindia.hik-connect.com/views/login/child/attendance/img/value_added_1.a8fc0bd6.webp",

    "icon": Wrench,
    "details": {
      "services": [
        "Diagnosis of EM Lock Malfunctions",
        "Verification of Power Supply & Wiring",
        "Reinstallation & Alignment of Lock Components",
        "Testing of Holding Force & Magnetic Strength",
        "Firmware Update & Access Control Integration",
        "User Guidance on Maintenance & Troubleshooting"
      ],
      "issues": [
        {
          "issue": "EM lock not engaging",
          "cause": "Power supply issue or wiring fault",
          "solution": "Check power source and repair wiring connections"
        },
        {
          "issue": "Lock remains engaged even when deactivated",
          "cause": "Relay malfunction or control board failure",
          "solution": "Inspect and replace faulty components"
        },
        {
          "issue": "Weak holding force",
          "cause": "Dust buildup or improper installation",
          "solution": "Clean lock surface and ensure proper alignment"
        }
      ],
      "reviewStats": [78, 12, 6, 3, 1]
    }
  }  
];

const ServiceModal = ({
  isOpen,
  onClose,
  service,
  serviceQuantities,
  setServiceQuantities,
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
                        <span className="text-sm sm:text-base">{`★ ${star}`}</span>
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

const MultiService = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [serviceQuantities, setServiceQuantities] = useState({});
  const [servicesPerSlide, setServicesPerSlide] = useState(2);

  useEffect(() => {
    const updateServicesPerSlide = () => {
      if (window.innerWidth < 640) {
        // sm
        setServicesPerSlide(1);
      } else if (window.innerWidth >= 640 && window.innerWidth < 1024) {
        // md
        setServicesPerSlide(2);
      } else {
        // lg and above
        setServicesPerSlide(2);
      }
    };

    updateServicesPerSlide();
    window.addEventListener("resize", updateServicesPerSlide);
    return () => window.removeEventListener("resize", updateServicesPerSlide);
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      const servicesSection = document.querySelector(`.${Servicestyles1.div2}`);
      if (servicesSection) {
        const rect = servicesSection.getBoundingClientRect();
        document.documentElement.style.setProperty(
          "--modal-top",
          `${rect.top}px`
        );
      }
    }
  }, [isModalOpen]);

  const totalSlides = Math.ceil(services.length / servicesPerSlide);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  const handleButtonClick = (service, event) => {
    event.stopPropagation();
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  const ServiceCard = ({ service }) => (
    <div className={Servicestyles1.servicecardmain}>
      <div className={Servicestyles1.card}>
        <img
          src={service.image}
          alt={service.title}
          className={Servicestyles1.img}
        />
        <button
          className={Servicestyles1.button}
          onClick={(e) => handleButtonClick(service, e)}
        >
          <ChevronRight className={Servicestyles1.arrow} />
        </button>
      </div>
      <h3 className={Servicestyles1.title}>{service.title}</h3>
      <p className={Servicestyles1.desc}>{service.description}</p>

      <div className={Servicestyles1.divmain}>
        <div className={Servicestyles1.div1}>
          {React.createElement(service.icon, {
            className: "w-6 h-6 sm:w-7 sm:h-7 text-gray-600",
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className={Servicestyles1.div2}>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        {/* Left side with heading and controls */}
        <div className="lg:w-1/4">
          <div className="lg:top-24 mb-6 lg:mb-0">
            <span className={Servicestyles1.heading}>
              <Settings className={Servicestyles1.ourservices} /> OUR SERVICES
            </span>
            <h2 className={Servicestyles1.manyfields}>
              We Cover Every Aspect of CCTV Security Solutions
            </h2>
            <div className="flex gap-2 mt-4 sm:mt-20">
              <button
                onClick={prevSlide}
                className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-gray-300  bg-blue-800 transition-colors cursor-pointer text-white"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-gray-300  bg-blue-800 transition-colors cursor-pointer text-white"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Right side with service cards */}
        <div className="lg:w-3/4">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {[...Array(totalSlides)].map((_, index) => (
                <div key={index} className="flex gap-4 sm:gap-6 min-w-full">
                  {services
                    .slice(
                      index * servicesPerSlide,
                      (index + 1) * servicesPerSlide
                    )
                    .map((service) => (
                      <div
                        key={service.id}
                        className={`${
                          servicesPerSlide === 1 ? "w-full" : "w-1/2"
                        }`}
                      >
                        <ServiceCard service={service} />
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>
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

export default MultiService;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Phone, Mail, MapPin, ChevronLeft, ChevronRight, Briefcase, HeartHandshake, Award, X } from 'lucide-react';

// Data for all courses, including images and details for their dedicated pages
const coursesData = [
  {
    id: 'makeup-basics',
    name: "Makeup Basics",
    icon: "💄",
    price: "₹5,000",
    description: "Master the art of everyday makeup, from foundation to eyeliner. This course covers essential techniques and product knowledge for a flawless daily look.",
    images: [
      { url: "https://placehold.co/400x400/FFC0CB/333333?text=Daily+1", alt: "Makeup Basics Customer" },
      { url: "https://placehold.co/400x400/E5A8AD/333333?text=Daily+2", alt: "Makeup Basics Customer" },
      { url: "https://placehold.co/400x400/C197A2/333333?text=Daily+3", alt: "Makeup Basics Customer" },
      { url: "https://placehold.co/400x400/C0B3B8/333333?text=Daily+4", alt: "Makeup Basics Customer" },
      { url: "https://placehold.co/400x400/A3B8C1/333333?text=Daily+5", alt: "Makeup Basics Customer" },
    ]
  },
  {
    id: 'advanced-skincare',
    name: "Advanced Skincare",
    icon: "🌸",
    price: "₹7,500",
    description: "Learn professional-level skincare routines, facials, and treatments. This course focuses on rejuvenating skin for a healthy, natural glow.",
    images: [
      { url: "https://placehold.co/400x400/FFD8D8/333333?text=Skin+1", alt: "Skincare Customer" },
      { url: "https://placehold.co/400x400/EFE7E7/333333?text=Skin+2", alt: "Skincare Customer" },
      { url: "https://placehold.co/400x400/D0B3B3/333333?text=Skin+3", alt: "Skincare Customer" },
      { url: "https://placehold.co/400x400/B8C1A3/333333?text=Skin+4", alt: "Skincare Customer" },
      { url: "https://placehold.co/400x400/E8E3D8/333333?text=Skin+5", alt: "Skincare Customer" },
    ]
  },
  {
    id: 'hair-styling',
    name: "Hair Styling",
    icon: "💇‍♀️",
    price: "₹6,000",
    description: "Discover the secrets to elegant updos, chic braids, and professional blowouts. Perfect for special events or daily style.",
    images: [
      { url: "https://placehold.co/400x400/D8FFD8/333333?text=Hair+1", alt: "Hair Styling Customer" },
      { url: "https://placehold.co/400x400/E7FFE7/333333?text=Hair+2", alt: "Hair Styling Customer" },
      { url: "https://placehold.co/400x400/B3D8B3/333333?text=Hair+3", alt: "Hair Styling Customer" },
      { url: "https://placehold.co/400x400/D8B3B3/333333?text=Hair+4", alt: "Hair Styling Customer" },
      { url: "https://placehold.co/400x400/C1D8D8/333333?text=Hair+5", alt: "Hair Styling Customer" },
    ]
  },
  {
    id: 'threading-waxing',
    name: "Threading & Waxing",
    icon: "✨",
    price: "₹4,000",
    description: "This course provides hands-on training in precise hair removal techniques for smooth, clean, and beautiful results.",
    images: [
      { url: "https://placehold.co/400x400/C6D8FF/333333?text=Waxing+1", alt: "Threading & Waxing Customer" },
      { url: "https://placehold.co/400x400/A3C1E8/333333?text=Waxing+2", alt: "Threading & Waxing Customer" },
      { url: "https://placehold.co/400x400/B8D8C1/333333?text=Waxing+3", alt: "Threading & Waxing Customer" },
    ]
  },
  {
    id: 'bridal-makeup',
    name: "Bridal Makeup",
    icon: "👰",
    price: "₹15,000 - ₹30,000",
    description: "A comprehensive package for the most important day. This includes a pre-bridal consultation, a full makeover, and post-service care tips.",
    images: [
      { url: "https://placehold.co/400x400/FFB3D8/333333?text=Bridal+1", alt: "Bridal Makeup Customer" },
      { url: "https://placehold.co/400x400/FFC1E5/333333?text=Bridal+2", alt: "Bridal Makeup Customer" },
      { url: "https://placehold.co/400x400/FFB3FF/333333?text=Bridal+3", alt: "Bridal Makeup Customer" },
      { url: "https://placehold.co/400x400/E8D8FF/333333?text=Bridal+4", alt: "Bridal Makeup Customer" },
      { url: "https://placehold.co/400x400/D8B8FF/333333?text=Bridal+5", alt: "Bridal Makeup Customer" },
      { url: "https://placehold.co/400x400/C6D8FF/333333?text=Bridal+6", alt: "Bridal Makeup Customer" },
      { url: "https://placehold.co/400x400/A3B8FF/333333?text=Bridal+7", alt: "Bridal Makeup Customer" },
    ]
  },
  {
    id: 'advance-skin-treatment',
    name: "Advance Skin Care Treatment",
    icon: "🧴",
    price: "₹9,000",
    description: "Specialized treatments for various skin concerns like acne, pigmentation, and aging. Get a personalized plan for radiant, healthy skin.",
    images: [
      { url: "https://placehold.co/400x400/FFB3D8/333333?text=Treatment+1", alt: "Skin Treatment Customer" },
      { url: "https://placehold.co/400x400/FFC1E5/333333?text=Treatment+2", alt: "Skin Treatment Customer" },
      { url: "https://placehold.co/400x400/FFB3FF/333333?text=Treatment+3", alt: "Skin Treatment Customer" },
    ]
  },
  {
    id: 'spa-massage',
    name: "Spa & Body Massage",
    icon: "💆‍♀️",
    price: "₹3,500",
    description: "Relax and rejuvenate with our luxurious spa and body massage services. Relieve stress and restore your body's balance.",
    images: [
      { url: "https://placehold.co/400x400/C6D8FF/333333?text=Spa+1", alt: "Spa & Body Massage Customer" },
      { url: "https://placehold.co/400x400/A3C1E8/333333?text=Spa+2", alt: "Spa & Body Massage Customer" },
      { url: "https://placehold.co/400x400/B8D8C1/333333?text=Spa+3", alt: "Spa & Body Massage Customer" },
    ]
  },
  {
    id: 'nail-art',
    name: "Nail Art Basic",
    icon: "💅",
    price: "₹2,500",
    description: "Learn the fundamentals of nail art and design. From simple to intricate patterns, unleash your creativity.",
    images: [
      { url: "https://placehold.co/400x400/D8FFC1/333333?text=Nail+1", alt: "Nail Art Customer" },
      { url: "https://placehold.co/400x400/E7FFE7/333333?text=Nail+2", alt: "Nail Art Customer" },
      { url: "https://placehold.co/400x400/B3D8B3/333333?text=Nail+3", alt: "Nail Art Customer" },
    ]
  },
  {
    id: 'product-knowledge',
    name: "Cosmetic Product Knowledge",
    icon: "🧖‍♀️",
    price: "₹4,500",
    description: "A deep dive into the world of cosmetics. Understand ingredients, product types, and how to select the best products for different skin types.",
    images: [
      { url: "https://placehold.co/400x400/FFC0D8/333333?text=Product+1", alt: "Product Knowledge" },
    ]
  },
  {
    id: 'hair-colour',
    name: "Hair Colour",
    icon: "🎨",
    price: "₹8,000",
    description: "Explore the art of hair coloring, including techniques for highlights, lowlights, and full-color applications. Learn to create stunning, vibrant results.",
    images: [
      { url: "https://placehold.co/400x400/D8C1FF/333333?text=Colour+1", alt: "Hair Colour Customer" },
      { url: "https://placehold.co/400x400/E8D8FF/333333?text=Colour+2", alt: "Hair Colour Customer" },
      { url: "https://placehold.co/400x400/D8B3FF/333333?text=Colour+3", alt: "Hair Colour Customer" },
    ]
  },
  {
    id: 'engagement-makeup',
    name: "Engagement Makeup",
    icon: "💍",
    price: "₹12,000",
    description: "Look perfect for your engagement ceremony with a customized makeup look that captures your unique style and personality.",
    images: [
      { url: "https://placehold.co/400x400/FFD8D8/333333?text=Engagement+1", alt: "Engagement Makeup Customer" },
      { url: "https://placehold.co/400x400/EFE7E7/333333?text=Engagement+2", alt: "Engagement Makeup Customer" },
      { url: "https://placehold.co/400x400/D0B3B3/333333?text=Engagement+3", alt: "Engagement Makeup Customer" },
    ]
  },
  {
    id: 'party-makeup',
    name: "HD / Party Makeup",
    icon: "🌟",
    price: "₹10,000",
    description: "Get a stunning high-definition or party makeup look that will make you stand out at any event. Long-lasting and photo-ready.",
    images: [
      { url: "https://placehold.co/400x400/FFC1E5/333333?text=Party+1", alt: "Party Makeup Customer" },
      { url: "https://placehold.co/400x400/FFD8FF/333333?text=Party+2", alt: "Party Makeup Customer" },
      { url: "https://placehold.co/400x400/D8B3D8/333333?text=Party+3", alt: "Party Makeup Customer" },
      { url: "https://placehold.co/400x400/B3C1D8/333333?text=Party+4", alt: "Party Makeup Customer" },
    ]
  },
];

// Data for main gallery, combines a few images from each course
const allGalleryImages = coursesData.flatMap(course => 
  course.images.slice(0, 3).map(img => ({ ...img, courseName: course.name }))
);

const reviews = [
  { name: "Priya Sharma", text: "Amazing service! I felt so confident after my makeover.", rating: 5, img: "/re1.jpeg" },
  { name: "Neha Verma", text: "Very professional and friendly. Loved the hairstyle.", rating: 4, img: "/re2.jpeg" },
  { name: "Anjali Gupta", text: "Good service overall, will definitely recommend to friends.", rating: 4, img: "/re3.jpeg" },
  { name: "Riya Patel", text: "Nice ambience and affordable pricing. Happy with results.", rating: 3, img: "/re4.jpeg" },
  { name: "Simran Kaur", text: "Excellent bridal makeup, everyone complimented me!", rating: 5, img: "/re5.jpeg" },
  { name: "Priya singh", text: "Amazing makeup - for day to day life. Am happy", rating: 4, img: "/re6.jpeg" },
];

function App() {
  const [page, setPage] = useState('main'); // 'main' or 'course_details'
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [showOfferPopup, setShowOfferPopup] = useState(false);
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [visibleGalleryImages, setVisibleGalleryImages] = useState(9); // Initial images to show

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOfferPopup(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const nextReview = () => {
    setCurrentReviewIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReviewIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length);
  };

  const loadMoreImages = () => {
    setVisibleGalleryImages(prevCount => prevCount + 9);
  };

  const navigateToCourse = (course) => {
    setSelectedCourse(course);
    setPage('course_details');
  };

  const navigateBack = () => {
    setPage('main');
    setSelectedCourse(null);
  };

  // Main page component
  const MainPage = () => (
    <>
      {/* Home Section */}
      <section id="home" className="flex flex-col items-center text-center p-6 sm:p-10 bg-pink-50">
        <motion.img
          src="/profile.jpeg"
          alt="Beautician"
          className="w-40 h-40 rounded-full border-4 border-pink-400 shadow-lg object-cover"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          width={160}
          height={160}
        />
        <h2 className="mt-4 text-3xl sm:text-4xl font-semibold text-pink-600">
          Let me introduce myself
        </h2>
        <p className="mt-2 max-w-2xl mx-auto text-gray-700 text-sm sm:text-base px-4 font-normal">
          I’m <span className="font-semibold text-gray-900">Deepsikha Singh</span>, a professional beautician with years of expertise in enhancing natural beauty.
          My passion is to help every client feel <span className="italic text-pink-500 font-medium">confident, radiant, and truly beautiful</span>.
        </p>
        <div className="mt-6 flex justify-center">
          <a
            href="https://www.instagram.com/makeupbydristi09?igsh=MWhpeGZiZmdoZmJjOA=="
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-pink-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-pink-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-pink-400/50 hover:shadow-pink-500/70"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="text-white" viewBox="0 0 24 24">
              <path d="M7.5 2C4.462 2 2 4.462 2 7.5v9C2 19.538 4.462 22 7.5 22h9c3.038 0 5.5-2.462 5.5-5.5v-9C22 4.462 19.538 2 16.5 2h-9zm0 2h9C18.43 4 20 5.57 20 7.5v9c0 1.93-1.57 3.5-3.5 3.5h-9C5.57 20 4 18.43 4 16.5v-9C4 5.57 5.57 4 7.5 4zm9.25 1a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
            </svg>
            Follow Me on Instagram
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="p-6 sm:p-10 bg-pink-100">
        <h2 className="text-3xl font-bold mb-6 text-center text-pink-700">About Me</h2>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="md:w-1/2">
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base font-normal">
              Hi, I'm Deepsikha! I am a passionate and dedicated beautician with over 1 years of experience in the beauty and wellness industry. My journey began with a simple belief: that true beauty comes from confidence and self-care. I specialize in a wide range of services, including advanced skincare, professional makeup artistry, and creative hair styling.
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed text-sm sm:text-base font-normal">
              My mission is to provide personalized and exceptional services that not only enhance your natural features but also make you feel refreshed and empowered. I am committed to using high-quality products and the latest techniques to ensure every client has a truly radiant experience.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center">
                <Briefcase size={32} className="text-pink-600 mb-2" />
                <span className="font-semibold text-gray-700">1+ Years Experience</span>
              </div>
              <div className="flex flex-col items-center">
                <HeartHandshake size={32} className="text-pink-600 mb-2" />
                <span className="font-semibold text-gray-700">Personalized Service</span>
              </div>
              <div className="flex flex-col items-center">
                <Award size={32} className="text-pink-600 mb-2" />
                <span className="font-semibold text-gray-700">Certified Professional</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
            <img src="/profile.jpeg" alt="Deepsikha" width={400} height={400} className="w-full max-w-xs md:max-w-md rounded-2xl shadow-lg object-cover" />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="p-6 sm:p-10 bg-pink-100">
        <h2 className="text-3xl font-bold mb-8 text-center text-pink-700">
          My Work Gallery
        </h2>
        <div className="flex flex-nowrap overflow-x-auto gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {allGalleryImages.slice(0, visibleGalleryImages).map((image, i) => (
            <div key={i} className="min-w-[200px] w-[200px] h-[200px] sm:w-auto sm:h-auto relative group overflow-hidden rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
              <img src={image.url} alt={image.alt} width={300} height={300} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110 group-hover:opacity-90" />
            </div>
          ))}
        </div>
        {visibleGalleryImages < allGalleryImages.length && (
          <div className="text-center mt-8">
            <button
              onClick={loadMoreImages}
              className="bg-pink-500 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-pink-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-pink-400/50 hover:shadow-pink-500/70"
            >
              Load More
            </button>
          </div>
        )}
      </section>

      {/* Courses Section */}
      <section id="courses" className="p-6 sm:p-10 bg-white">
        <h2 className="text-3xl font-bold mb-8 text-center text-pink-700">
          Courses Offered
        </h2>
        <div className="flex flex-nowrap overflow-x-auto gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {coursesData.map((course, i) => (
            <div
              key={i}
              onClick={() => navigateToCourse(course)}
              className="min-w-[150px] w-[150px] flex-shrink-0 bg-white border-2 border-pink-200 p-4 rounded-2xl shadow-lg 
                         hover:shadow-xl hover:shadow-pink-300/50 transform hover:scale-105 transition-all duration-300 
                         flex flex-col items-center justify-center text-center cursor-pointer"
            >
              <span className="text-4xl mb-3">{course.icon}</span>
              <h3 className="font-semibold text-gray-700">{course.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="p-6 sm:p-10 bg-pink-50">
        <h2 className="text-3xl font-bold mb-8 text-center text-pink-600">
          Customer Testimonials
        </h2>
        <div className="relative overflow-hidden w-full max-w-3xl mx-auto">
          <motion.div
            className="flex"
            animate={{ x: `-${currentReviewIndex * 100}%` }}
            transition={{ duration: 0.5 }}
          >
            {reviews.map((review, i) => (
              <div
                key={i}
                className="min-w-full flex-shrink-0 bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
              >
                <img src={review.img} alt={review.name} width={80} height={80} className="w-20 h-20 rounded-full object-cover border-2 border-pink-400 mb-4" />
                <h3 className="font-semibold text-lg">{review.name}</h3>
                <p className="mt-2 text-sm text-gray-600 font-normal">{review.text}</p>
                <div className="flex mt-3">
                  {Array(review.rating).fill().map((_, idx) => (
                    <Star key={idx} size={18} className="text-yellow-500 fill-yellow-500 mx-0.5" />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
          <button
            onClick={prevReview}
            className="absolute top-1/2 left-0 -translate-y-1/2 bg-white/70 p-2 rounded-full shadow-lg hover:bg-white transition-colors z-10"
          >
            <ChevronLeft size={24} className="text-gray-600" />
          </button>
          <button
            onClick={nextReview}
            className="absolute top-1/2 right-0 -translate-y-1/2 bg-white/70 p-2 rounded-full shadow-lg hover:bg-white transition-colors z-10"
          >
            <ChevronRight size={24} className="text-gray-600" />
          </button>
        </div>
        <div className="flex justify-center mt-4 space-x-2">
          {reviews.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentReviewIndex(index)}
              className={`w-3 h-3 rounded-full cursor-pointer transition-colors ${currentReviewIndex === index ? 'bg-pink-500' : 'bg-pink-200'}`}
            ></div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-6 sm:p-10 bg-white text-center">
        <h2 className="text-3xl font-bold mb-6 text-pink-600">
          Contact & Book Appointment
        </h2>
        <div className="flex flex-col items-center gap-4 text-gray-700">
          <a href="tel:+916207413198" className="flex items-center space-x-2 hover:text-pink-600 transition">
            <Phone size={20} className="text-pink-500" />
            <span>+91 6207413198</span>
          </a>
          <div className="flex items-center space-x-2">
            <MapPin size={20} className="text-pink-500" />
            <span>Near TV Tower, Bairiya, Daltonganj</span>
          </div>
          <a href="mailto:deepsikha_beautician@gmail.com" className="flex items-center space-x-2 hover:text-pink-600 transition">
            <Mail size={20} className="text-pink-500" />
            <span>deepsikha_beautician@gmail.com</span>
          </a>
          <button
            onClick={() => setShowContactPopup(true)}
            className="mt-4 bg-pink-500 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-pink-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-pink-400/50 hover:shadow-pink-500/70"
          >
            Book Appointment
          </button>
        </div>
      </section>
    </>
  );

  // Course Details page component
  const CourseDetailsPage = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Scroll to the top when the component mounts
    useEffect(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [selectedCourse]);

    const nextImage = () => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % selectedCourse.images.length);
    };

    const prevImage = () => {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + selectedCourse.images.length) % selectedCourse.images.length);
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="p-6 sm:p-10 bg-pink-50"
      >
        <div className="container mx-auto">
          <button
            onClick={navigateBack}
            className="flex items-center text-pink-600 font-semibold mb-6 hover:text-pink-800 transition-colors"
          >
            <ChevronLeft size={20} className="mr-1" />
            Go Back
          </button>

          <h2 className="text-4xl font-bold text-pink-700 text-center mb-4">{selectedCourse.name}</h2>
          <p className="text-lg text-gray-700 text-center mb-8">{selectedCourse.description}</p>
          <p className="text-3xl font-extrabold text-center text-pink-500 mb-8">
            Price: {selectedCourse.price}
          </p>
          
          <h3 className="text-2xl font-semibold text-center text-pink-600 mb-6">Customer Work Gallery</h3>
          <div className="relative overflow-hidden w-full max-w-3xl mx-auto">
            <AnimatePresence initial={false}>
              <motion.img
                key={currentImageIndex}
                src={selectedCourse.images[currentImageIndex].url}
                alt={selectedCourse.images[currentImageIndex].alt}
                width={600}
                height={600}
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>
            <button
              onClick={prevImage}
              className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/70 p-2 rounded-full shadow-lg hover:bg-white transition-colors z-10"
            >
              <ChevronLeft size={24} className="text-gray-600" />
            </button>
            <button
              onClick={nextImage}
              className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/70 p-2 rounded-full shadow-lg hover:bg-white transition-colors z-10"
            >
              <ChevronRight size={24} className="text-gray-600" />
            </button>
          </div>
          <div className="flex justify-center mt-4 space-x-2">
            {selectedCourse.images.map((_, index) => (
              <div
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full cursor-pointer transition-colors ${currentImageIndex === index ? 'bg-pink-500' : 'bg-pink-200'}`}
              ></div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowContactPopup(true)}
              className="bg-pink-500 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:bg-pink-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-pink-400/50 hover:shadow-pink-500/70"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  // Main App component rendering logic
  return (
    <div className="flex flex-col min-h-screen font-sans bg-gray-50 text-gray-800 scroll-smooth">
      {/* Navbar */}
      <header className="bg-pink-600 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-2 md:mb-0">
            <h1 className="text-2xl md:text-3xl font-bold font-poppins">Radiance by Deepsikha</h1>
            <h6 className="text-base md:text-lg italic font-pacifico text-pink-100 mt-1">
              Every Face Deserves to Shine
            </h6>
          </div>
          <nav className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2 text-sm md:text-base">
            <a href="#home" className="hover:text-pink-200 transition-colors">Home</a>
            <a href="#about" className="hover:text-pink-200 transition-colors">About</a>
            <a href="#gallery" className="hover:text-pink-200 transition-colors">Gallery</a>
            <a href="#courses" className="hover:text-pink-200 transition-colors">Courses</a>
            <a href="#testimonials" className="hover:text-pink-200 transition-colors">Testimonials</a>
            <button onClick={() => setShowContactPopup(true)} className="hover:text-pink-200 transition-colors">Contact</button>
          </nav>
        </div>
      </header>

      {/* Main content area based on page state */}
      <main className="flex-grow">
        {page === 'main' && <MainPage />}
        {page === 'course_details' && selectedCourse && <CourseDetailsPage />}
      </main>

      {/* Footer */}
      <footer className="bg-pink-600 text-white p-4 mt-auto">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between text-sm md:text-base text-center md:text-left">
          <div className="flex items-center space-x-2 mb-2 md:mb-0">
            <span>© {new Date().getFullYear()}</span>
            <span>All Rights Reserved</span>
          </div>
          <p className="text-center md:text-right">
            Designed by Nav with <span className="text-red-400">🤍</span>
          </p>
          <a
            href="https://www.instagram.com/navneet_singh.31?igsh=MThiMWhpamFvcXRpNA=="
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 md:mt-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" className="text-white hover:text-pink-300 transition-colors" viewBox="0 0 24 24">
              <path d="M7.5 2C4.462 2 2 4.462 2 7.5v9C2 19.538 4.462 22 7.5 22h9c3.038 0 5.5-2.462 5.5-5.5v-9C22 4.462 19.538 2 16.5 2h-9zm0 2h9C18.43 4 20 5.57 20 7.5v9c0 1.93-1.57 3.5-3.5 3.5h-9C5.57 20 4 18.43 4 16.5v-9C4 5.57 5.57 4 7.5 4zm9.25 1a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
            </svg>
          </a>
        </div>
      </footer>

      {/* Pop-up Card Offer */}
      <AnimatePresence>
        {showOfferPopup && (
          <motion.div
            className="fixed inset-0 bg-gray-800 bg-opacity-70 flex justify-center items-center z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full mx-4 relative"
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <button
                onClick={() => setShowOfferPopup(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold text-center text-pink-600 mb-4">Special Offer!</h3>
              <div className="text-center mb-6">
                <p className="text-4xl font-extrabold text-pink-500">20% OFF</p>
                <p className="text-lg text-gray-700 mt-2">on your first service!</p>
              </div>
              <p className="text-center text-sm text-gray-500 mb-6">
                Valid for new customers only. Book your appointment today to claim this offer.
              </p>
              <button
                onClick={() => {
                  setShowOfferPopup(false);
                  setShowContactPopup(true);
                }}
                className="block w-full text-center bg-pink-500 text-white font-semibold py-3 rounded-full 
                           hover:bg-pink-600 transition-colors transform hover:scale-105 shadow-lg shadow-pink-400/50"
              >
                Book Now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Pop-up */}
      <AnimatePresence>
        {showContactPopup && (
          <motion.div
            className="fixed inset-0 bg-gray-800 bg-opacity-70 flex justify-center items-center z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full mx-4 relative text-center"
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <button
                onClick={() => setShowContactPopup(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold text-pink-600 mb-4">Book Your Appointment</h3>
              <p className="text-gray-700 mb-6">
                Ready to transform? Contact me directly to book your session!
              </p>
              <div className="flex flex-col gap-4">
                <a
                  href="tel:+916207413198"
                  className="flex items-center justify-center space-x-2 bg-pink-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-pink-600 transition-all"
                >
                  <Phone size={20} />
                  <span>Call Now: +91 6207413198</span>
                </a>
                <a
                  href="mailto:deepsikha_beautician@gmail.com"
                  className="flex items-center justify-center space-x-2 bg-gray-200 text-gray-700 px-6 py-3 rounded-full shadow-lg hover:bg-gray-300 transition-all"
                >
                  <Mail size={20} />
                  <span>Email: deepsikha_beautician@gmail.com</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

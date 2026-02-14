'use client';

import { useState, useEffect } from 'react';

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Mumbai, Maharashtra",
      rating: 5,
      text: "The best paan I've ever tasted! The quality of ingredients is exceptional and you can really taste the difference. Manak Paan Palace has become my go-to place for authentic paan.",
      image: "/images/testimonials/customer-1.jpg"
    },
    {
      name: "Priya Sharma",
      location: "Delhi, NCR",
      rating: 5,
      text: "I ordered their chocolate paan for a family gathering and everyone loved it! The delivery was prompt and the packaging kept everything fresh. Highly recommended!",
      image: "/images/testimonials/customer-2.jpg"
    },
    {
      name: "Amit Patel",
      location: "Ahmedabad, Gujarat",
      rating: 5,
      text: "As someone who's very particular about paan, I can say that Manak Paan Palace maintains consistent quality. Their meetha paan is absolutely divine!",
      image: "/images/testimonials/customer-3.jpg"
    },
    {
      name: "Sneha Reddy",
      location: "Hyderabad, Telangana",
      rating: 5,
      text: "The signature paan collection is amazing! Each variety has its unique taste and the freshness is maintained perfectly. Great service and quality.",
      image: "/images/testimonials/customer-4.jpg"
    },
    {
      name: "Vikram Singh",
      location: "Jaipur, Rajasthan",
      rating: 5,
      text: "I've been ordering from Manak Paan Palace for months now. The consistency in taste and quality is remarkable. They truly understand the art of making perfect paan.",
      image: "/images/testimonials/customer-5.jpg"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-gold-premium' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ));
  };

  return (
    <section className="py-20 bg-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-royal-green/10 text-royal-green rounded-full text-sm font-medium mb-4">
            Customer Reviews
          </div>
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-black mb-6">
            What Our Customers
            <span className="text-gradient block">Say About Us</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our satisfied customers have to say about 
            their experience with Manak Paan Palace.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-cream-white to-white rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-100">
            {/* Quote Icon */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-cream-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                </svg>
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="text-center">
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {renderStars(testimonials[currentTestimonial].rating)}
              </div>

              {/* Text */}
              <blockquote className="text-gray-700 text-lg lg:text-xl leading-relaxed mb-8 font-medium">
                "{testimonials[currentTestimonial].text}"
              </blockquote>

              {/* Customer Info */}
              <div className="flex items-center justify-center space-x-4">
                {/* Avatar */}
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-cream-white font-playfair font-bold text-xl">
                  {testimonials[currentTestimonial].name.charAt(0)}
                </div>

                {/* Details */}
                <div className="text-left">
                  <div className="font-playfair font-semibold text-lg text-dark-black">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonials[currentTestimonial].location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-royal-green scale-125' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="font-playfair font-bold text-4xl text-royal-green mb-2">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
            <div className="flex justify-center mt-2">
              {renderStars(5)}
            </div>
          </div>
          <div className="p-6">
            <div className="font-playfair font-bold text-4xl text-royal-green mb-2">50K+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="p-6">
            <div className="font-playfair font-bold text-4xl text-royal-green mb-2">98%</div>
            <div className="text-gray-600">Satisfaction Rate</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Ready to experience the best paan in India?</p>
          <a
            href="/products"
            className="btn-primary inline-flex items-center space-x-2 group"
          >
            <span>Order Now</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
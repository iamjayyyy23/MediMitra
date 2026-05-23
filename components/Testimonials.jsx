"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Anil Verma",
    role: "Patient",
    content: "The AI symptom checker accurately suggested what my issue could be and connected me with an excellent physician within minutes. The Bengali language support was a lifesaver for my parents.",
    rating: 4,
    image: "/anil_verma.jpg",
  },
  {
    name: "Sneha Das",
    role: "Parent",
    content: "When my daughter fell ill at night, MediMitra's emergency detection alerted us to seek immediate care. The hospital search feature helped us find the nearest pediatric ER instantly.",
    rating: 5,
    image: "/snehaDas.jpg",
  },
  {
    name: "Amit Roy",
    role: "Patient",
    content: "A truly futuristic healthcare experience. Booking appointments has never been this simple, and the doctor recommendations are always spot-on based on the initial AI diagnosis.",
    rating: 5,
    image: "/amit_roy.jpg",
  },{
    name: "Sneha Das",
    role: "Parent",
    content: "When my daughter fell ill at night, MediMitra's emergency detection alerted us to seek immediate care. The hospital search feature helped us find the nearest pediatric ER instantly.",
    rating: 5,
    image: "/snehaDas.jpg",
  },
  {
    name: "Amit Roy",
    role: "Patient",
    content: "A truly futuristic healthcare experience. Booking appointments has never been this simple, and the doctor recommendations are always spot-on based on the initial AI diagnosis.",
    rating: 5,
    image: "/amit_roy.jpg",
  },
];

export default function Testimonials() {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(testimonials.length); // starts at index 5

  // Triple the array to achieve seamless infinite looping
  const infiniteTestimonials = [...testimonials, ...testimonials, ...testimonials];

  const getScrollStep = () => {
    if (scrollRef.current && scrollRef.current.children.length > 0) {
      const firstChild = scrollRef.current.children[0];
      const rect = firstChild.getBoundingClientRect();
      return rect.width + 24; // Card width + gap-6 (24px)
    }
    return 350;
  };

  // Synchronize scroll position on mount
  useEffect(() => {
    const initScroll = () => {
      if (scrollRef.current) {
        const step = getScrollStep();
        scrollRef.current.scrollLeft = step * currentIndex;
      }
    };
    const timer = setTimeout(initScroll, 100);
    return () => clearTimeout(timer);
  }, []);

  // Handle automatic index incrementing
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 4000); // timed auto scroll every 4 seconds

    return () => clearInterval(interval);
  }, [isPaused]);

  // Smooth scroll and boundary reset when index changes
  useEffect(() => {
    if (scrollRef.current) {
      const step = getScrollStep();
      
      // Perform smooth scroll to the active index
      scrollRef.current.scrollTo({
        left: currentIndex * step,
        behavior: "smooth"
      });

      // Boundary Check: If reached the start of the 3rd set (index 10)
      if (currentIndex >= testimonials.length * 2) {
        const timer = setTimeout(() => {
          if (scrollRef.current) {
            // Silently snap back to the start of the middle set (index 5)
            scrollRef.current.scrollLeft = testimonials.length * step;
            setCurrentIndex(testimonials.length);
          }
        }, 600); // 600ms corresponds to smooth scroll duration
        return () => clearTimeout(timer);
      }

      // Boundary Check: If went below the middle set (index 4)
      if (currentIndex < testimonials.length) {
        const timer = setTimeout(() => {
          if (scrollRef.current) {
            // Silently snap forward to the end of the middle set (index 9)
            scrollRef.current.scrollLeft = (testimonials.length * 2 - 1) * step;
            setCurrentIndex(testimonials.length * 2 - 1);
          }
        }, 600);
        return () => clearTimeout(timer);
      }
    }
  }, [currentIndex]);

  const scroll = (direction) => {
    if (direction === "left") {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-40 -mt-40"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header with navigation arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
              Trusted by <span className="text-primary">Patients</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Don&apos;t just take our word for it. Here&apos;s what our users have to say about their experience with MediMitra&apos;s AI.
            </p>
          </div>
          
          {/* Custom navigation buttons */}
          <div className="flex gap-3 shrink-0 self-start md:self-end">
            <button
              onClick={() => scroll("left")}
              className="p-3 bg-secondary/80 hover:bg-primary/20 border border-border hover:border-primary/50 text-foreground hover:text-primary rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:scale-105"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-3 bg-secondary/80 hover:bg-primary/20 border border-border hover:border-primary/50 text-foreground hover:text-primary rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:scale-105"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal scroll container */}
        <div 
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="flex overflow-x-auto gap-6 snap-x snap-mandatory scroll-smooth no-scrollbar pb-6 px-1"
        >
          {infiniteTestimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (idx % testimonials.length) * 0.1 }}
              className="w-full md:w-[calc((100%-3rem)/3)] shrink-0 snap-center relative bg-card/50 backdrop-blur-xl border border-border/50 p-8 rounded-3xl shadow-xl hover:bg-card/80 transition-colors duration-300"
            >
              <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/10" />
              
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 ${i < t.rating ? "text-accent fill-accent" : "text-muted"}`} 
                  />
                ))}
              </div>
              
              <p className="text-foreground/90 mb-8 leading-relaxed relative z-10 text-sm md:text-base">
                &quot;{t.content}&quot;
              </p>
              
              <div className="flex items-center gap-4 relative z-10 pt-6 border-t border-border/50">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-primary/30 shrink-0">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-primary">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

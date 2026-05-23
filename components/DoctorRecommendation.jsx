"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Star,
  MapPin,
  Clock,
  IndianRupee,
  CalendarCheck2,
} from "lucide-react";

const doctors = [
    {
      id: 1,
      name: "Dr. Arvind Mehta",
      specialty: "Cardiologist",
      hospital: "Apollo Multispeciality Hospital",
      rating: 4.9,
      reviews: 124,
      experience: "15 Years",
      distance: "2.4 km",
      waitTime: "15 mins",
      fee: "1500",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
  
    {
      id: 2,
      name: "Dr. Sunita Sharma",
      specialty: "Pediatrician",
      hospital: "AMRI Salt Lake",
      rating: 4.8,
      reviews: 98,
      experience: "10 Years",
      distance: "3.1 km",
      waitTime: "5 mins",
      fee: "1000",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  
    {
      id: 3,
      name: "Dr. Rajesh Kumar",
      specialty: "General Physician",
      hospital: "Fortis Anandapur",
      rating: 4.7,
      reviews: 210,
      experience: "12 Years",
      distance: "1.2 km",
      waitTime: "None",
      fee: "800",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
    },
  
    {
      id: 4,
      name: "Dr. Vikram Sen",
      specialty: "Orthopedic",
      hospital: "SSKM Hospital",
      rating: 4.6,
      reviews: 84,
      experience: "9 Years",
      distance: "4.8 km",
      waitTime: "20 mins",
      fee: "1200",
      image: "https://randomuser.me/api/portraits/men/33.jpg",
    },
  
    {
      id: 5,
      name: "Dr. Priyanka Roy",
      specialty: "Dermatologist",
      hospital: "Ruby General Hospital",
      rating: 4.9,
      reviews: 176,
      experience: "11 Years",
      distance: "2.7 km",
      waitTime: "12 mins",
      fee: "1300",
      image: "https://randomuser.me/api/portraits/women/52.jpg",
    },
  
    {
      id: 6,
      name: "Dr. Aniket Bose",
      specialty: "Neurologist",
      hospital: "Medica Superspecialty",
      rating: 4.8,
      reviews: 143,
      experience: "14 Years",
      distance: "5.3 km",
      waitTime: "25 mins",
      fee: "1800",
      image: "https://randomuser.me/api/portraits/men/61.jpg",
    },
  
    {
      id: 7,
      name: "Dr. Sneha Das",
      specialty: "Gynecologist",
      hospital: "Woodlands Hospital",
      rating: 4.7,
      reviews: 201,
      experience: "13 Years",
      distance: "3.6 km",
      waitTime: "18 mins",
      fee: "1100",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
  
    {
      id: 8,
      name: "Dr. Rahul Chatterjee",
      specialty: "ENT Specialist",
      hospital: "Belle Vue Clinic",
      rating: 4.6,
      reviews: 97,
      experience: "8 Years",
      distance: "2.9 km",
      waitTime: "10 mins",
      fee: "900",
      image: "https://randomuser.me/api/portraits/men/41.jpg",
    },
  
    {
      id: 9,
      name: "Dr. Neha Kapoor",
      specialty: "Psychiatrist",
      hospital: "Peerless Hospital",
      rating: 4.9,
      reviews: 132,
      experience: "16 Years",
      distance: "4.1 km",
      waitTime: "30 mins",
      fee: "2000",
      image: "https://randomuser.me/api/portraits/women/31.jpg",
    },
  
    {
      id: 10,
      name: "Dr. Sourav Dey",
      specialty: "Pulmonologist",
      hospital: "Apollo Multispeciality Hospital",
      rating: 4.8,
      reviews: 118,
      experience: "10 Years",
      distance: "2.2 km",
      waitTime: "14 mins",
      fee: "1400",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
  
    {
      id: 11,
      name: "Dr. Ritu Agarwal",
      specialty: "Ophthalmologist",
      hospital: "Disha Eye Hospital",
      rating: 4.7,
      reviews: 167,
      experience: "9 Years",
      distance: "1.8 km",
      waitTime: "8 mins",
      fee: "950",
      image: "https://randomuser.me/api/portraits/women/28.jpg",
    },
  
    {
      id: 12,
      name: "Dr. Abhishek Mitra",
      specialty: "Urologist",
      hospital: "Fortis Anandapur",
      rating: 4.8,
      reviews: 109,
      experience: "12 Years",
      distance: "5.0 km",
      waitTime: "22 mins",
      fee: "1700",
      image: "https://randomuser.me/api/portraits/men/19.jpg",
    },
  
    {
      id: 13,
      name: "Dr. Tania Ghosh",
      specialty: "Endocrinologist",
      hospital: "AMRI Dhakuria",
      rating: 4.9,
      reviews: 154,
      experience: "15 Years",
      distance: "3.4 km",
      waitTime: "16 mins",
      fee: "1600",
      image: "https://randomuser.me/api/portraits/women/57.jpg",
    },
  
    {
      id: 14,
      name: "Dr. Kunal Sinha",
      specialty: "Oncologist",
      hospital: "Tata Medical Center",
      rating: 4.8,
      reviews: 88,
      experience: "18 Years",
      distance: "6.2 km",
      waitTime: "35 mins",
      fee: "2500",
      image: "https://randomuser.me/api/portraits/men/66.jpg",
    },
  
    {
      id: 15,
      name: "Dr. Moumita Paul",
      specialty: "Dentist",
      hospital: "Smile Dental Care",
      rating: 4.6,
      reviews: 220,
      experience: "7 Years",
      distance: "1.5 km",
      waitTime: "5 mins",
      fee: "700",
      image: "https://randomuser.me/api/portraits/women/36.jpg",
    },
  
    {
      id: 16,
      name: "Dr. Debojyoti Sarkar",
      specialty: "Cardiologist",
      hospital: "BM Birla Heart Research Centre",
      rating: 4.9,
      reviews: 190,
      experience: "20 Years",
      distance: "4.5 km",
      waitTime: "18 mins",
      fee: "2200",
      image: "https://randomuser.me/api/portraits/men/11.jpg",
    },
  
    {
      id: 17,
      name: "Dr. Pooja Nair",
      specialty: "Nephrologist",
      hospital: "Medica Superspecialty",
      rating: 4.7,
      reviews: 102,
      experience: "11 Years",
      distance: "3.7 km",
      waitTime: "20 mins",
      fee: "1750",
      image: "https://randomuser.me/api/portraits/women/63.jpg",
    },
  
    {
      id: 18,
      name: "Dr. Arpan Banerjee",
      specialty: "Orthopedic",
      hospital: "Ruby General Hospital",
      rating: 4.8,
      reviews: 130,
      experience: "13 Years",
      distance: "2.6 km",
      waitTime: "17 mins",
      fee: "1250",
      image: "https://randomuser.me/api/portraits/men/70.jpg",
    },
  
    {
      id: 19,
      name: "Dr. Ipsita Sen",
      specialty: "Gynecologist",
      hospital: "Woodlands Hospital",
      rating: 4.9,
      reviews: 144,
      experience: "14 Years",
      distance: "3.3 km",
      waitTime: "9 mins",
      fee: "1350",
      image: "https://randomuser.me/api/portraits/women/24.jpg",
    },
  
    {
      id: 20,
      name: "Dr. Rohit Malhotra",
      specialty: "Neurologist",
      hospital: "Apollo Multispeciality Hospital",
      rating: 4.8,
      reviews: 171,
      experience: "16 Years",
      distance: "5.9 km",
      waitTime: "28 mins",
      fee: "2100",
      image: "https://randomuser.me/api/portraits/men/55.jpg",
    },
];

export default function DoctorRecommendation({
  recommendedSpecialist = "",
}) {

  const sortedDoctors = useMemo(() => {
    // 1. Sort all doctors by distance ascending
    const sortedByDistance = [...doctors].sort((a, b) => {
      const distA = parseFloat(a.distance) || 0;
      const distB = parseFloat(b.distance) || 0;
      return distA - distB;
    });

    if (recommendedSpecialist) {
      // 2a. If specialist is recommended, show ONLY doctors of that specialty
      return sortedByDistance.filter((doc) => doc.specialty === recommendedSpecialist);
    } else {
      // 2b. If no specialist, show exactly one closest doctor per category/specialty as a preview
      const uniqueDocs = [];
      const seenSpecialties = new Set();

      for (const doc of sortedByDistance) {
        if (!seenSpecialties.has(doc.specialty)) {
          seenSpecialties.add(doc.specialty);
          uniqueDocs.push(doc);
        }
      }

      // Limit preview to a clean grid size, e.g. 6 doctors
      return uniqueDocs.slice(0, 6);
    }
  }, [recommendedSpecialist]);

  return (
    <section id="doctors" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">

        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              {recommendedSpecialist ? (
                <>
                  Recommended <span className="text-primary">{recommendedSpecialist}</span>
                </>
              ) : (
                <>
                  Top <span className="text-primary">Specialists</span> Near You
                </>
              )}
            </h2>

            <p className="text-lg text-muted-foreground">
              {recommendedSpecialist ? (
                "AI prioritized specialists based on your symptom analysis."
              ) : (
                "Consult with our highly-rated medical professionals, or use the AI symptom checker above for a personalized recommendation."
              )}
            </p>
          </div>

          <button className="text-primary hover:text-accent font-medium text-sm transition-colors border-b border-transparent hover:border-accent pb-1">
            View All Doctors
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedDoctors.map((doc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`bg-card/60 backdrop-blur-md border rounded-3xl p-6 transition-all duration-300 flex flex-col
              
              ${
                doc.specialty === recommendedSpecialist
                  ? "border-primary shadow-[0_0_25px_rgba(6,182,212,0.2)]"
                  : "border-border/50 hover:border-primary/40"
              }
              `}
            >
              <div className="flex gap-4 mb-6">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-primary/20 shrink-0">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1">
                    {doc.name}
                  </h3>

                  <p className="text-sm text-primary font-medium mb-2">
                    {doc.specialty}
                  </p>

                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />

                    <span className="font-bold text-foreground">
                      {doc.rating}
                    </span>

                    <span>({doc.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6 bg-secondary/50 rounded-2xl p-4 border border-border/50">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />

                  <span className="text-sm font-medium text-foreground">
                    {doc.distance}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />

                  <span className="text-sm font-medium text-foreground">
                    {doc.waitTime}
                  </span>
                </div>

                <div className="flex items-center gap-2 col-span-2 mt-1 pt-3 border-t border-border/50">
                  <IndianRupee className="h-4 w-4 text-muted-foreground" />

                  <span className="text-sm font-medium text-foreground">
                    {doc.fee}

                    <span className="text-xs text-muted-foreground font-normal">
                      {" "}
                      Consultation Fee
                    </span>
                  </span>
                </div>
              </div>

              <button
                className={`mt-auto w-full flex items-center justify-center gap-2 py-3 rounded-xl transition-colors font-medium
                
                ${
                  doc.specialty === recommendedSpecialist
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground"
                }
                `}
              >
                <CalendarCheck2 className="h-4 w-4" />
                Book Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
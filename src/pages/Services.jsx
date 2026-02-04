import Header from "../components/Header";
import Footer from "../components/Footer";
import serviceHero from "../assets/services-hero.jpg";
import service1 from "../assets/service-1.jpg";
import service2 from "../assets/service-2.jpg";
import serviceGeneric from "../assets/service-img.jpg";
import doctor1 from "../assets/doctor-1.jpg";
import doctor2 from "../assets/doctor-2.jpg";
import doctor3 from "../assets/doctor-3.jpg";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Free Checkup",
    desc: "Comprehensive health checkups to detect issues early and keep you healthy.",
    image: service1,
  },
  {
    title: "Cardiogram",
    desc: "Advanced ECG testing to monitor and diagnose heart conditions accurately.",
    image: service2,
  },
  {
    title: "DNA Testing",
    desc: "Reliable genetic testing services for accurate diagnosis and prevention.",
    image: serviceGeneric,
  },
  {
    title: "Blood Bank",
    desc: "Safe and well-maintained blood storage with emergency availability.",
    image: doctor2,
  },
  {
    title: "Neurology Care",
    desc: "Expert neurological treatments for brain and nervous system disorders.",
    image: doctor1,
  },
  {
    title: "Orthopedic Care",
    desc: "Specialized bone and joint treatments to restore mobility and strength.",
    image: doctor3,
  },
];

export default function Services() {
  return (
    <div className="overflow-x-hidden">
      <Header />

      {/* HERO */}
      <section
        className="relative h-[300px] bg-cover bg-center"
        style={{ backgroundImage: `url(${serviceHero})` }}
      >
        <div className="absolute inset-0 bg-white/80" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-10">
          <p className="text-sm text-gray-600 mb-2">
            Home / <span className="text-blue-900">Services</span>
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-blue-900">
            Our Services
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-900" />
      </section>

      {/* SERVICES GRID */}
      <section className="py-20 px-6 md:px-10 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-52 object-cover transform group-hover:scale-110 transition duration-500"
                />

                <div className="absolute bottom-4 right-4 w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white">
                  +
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4">
                  {service.desc}
                </p>

                <Link
                  to="/contact"
                  className="text-blue-700 text-sm font-semibold hover:underline"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>



              
<section className="py-16 bg-gray-50">
        <div className="text-center mb-10">
          <p className="text-blue-500 tracking-widest font-semibold">
            GET IN TOUCH
          </p>
          <h2 className="text-4xl font-serif text-blue-900">
            Contact
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
          {[
            { title: "EMERGENCY", value: "99524-04890\n96981-25979" },
            { title: "LOCATION", value: "TIRUPUR\nINDIA" },
            { title: "EMAIL", value: "anbuhospital@gmail.com" },
            { title: "WORKING HOURS", value: "Mon-Sun\n09:00-20:00" },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 text-center rounded-lg ${
                i === 1
                  ? "bg-blue-900 text-white"
                  : "bg-blue-100 text-blue-900"
              }`}
            >
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="whitespace-pre-line text-sm">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

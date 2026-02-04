import Header from "../components/Header";
import Footer from "../components/Footer";
import aboutHero from "../assets/about-hero.jpg";
import aboutImg from "../assets/about-img.jpg";
import founderImg from "../assets/founder.jpg";

export default function About() {
  return (
    <div className="overflow-x-hidden">
      <Header />

      {/* HERO IMAGE */}
      <section
        className="relative h-[320px] bg-cover bg-center"
        style={{ backgroundImage: `url(${aboutHero})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/50"></div>

        <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-10">
          <p className="text-sm text-gray-600 mb-2">
            Home / <span className="text-[var(--primary)]">About</span>
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-[var(--primary)]">
            About us
          </h1>
        </div>

       
        <div className="absolute bottom-0 left-0 w-full h-1 bg-[var(--secondary)]"></div>
      </section>

      {/*  ABOUT CONTENT */}
      <section className="bg-white py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}
          <div>
            <img
              src={aboutImg}
              alt="Doctors"
              className="w-full rounded-lg"
            />
          </div>

          {/* TEXT */}
          <div>
            <p className="text-[var(--secondary)] tracking-widest font-semibold mb-3">
              WELCOME TO ANBU HOSPITALS
            </p>

            <h2 className="text-4xl font-serif text-[var(--primary)] mb-6 leading-tight">
              Best Care for Your <br /> Good Health
            </h2>

            {/* LIST */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {[
                "A Passion for Healing",
                "5-Star Care",
                "All our best",
                "Believe in Us",
                "Always Caring",
                "A Legacy of Excellence",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--secondary)]"></span>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            {/* PARAGRAPH */}
            <p className="text-gray-600 leading-relaxed mb-4">
              At Anbu Hospital, our mission is rooted in a deep commitment to patient-centered care. We approach every treatment with compassion, integrity, and a genuine passion for healing.
               Our team strives to deliver 5-star medical services by combining clinical excellence with personal attention, ensuring that every patient feels supported and valued. 
              We believe in earning trust through transparency, dedication, and consistent quality care, while continuously upholding a legacy of excellence that defines our healthcare standards.
            </p>

          </div>
        </div>
      </section>

         {/*  TESTIMONIAL*/}
     <section className="relative py-24 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white px-6">
  <div className="max-w-5xl mx-auto flex flex-col items-center text-center">

    {/* IMAGE */}
    <div className="relative mb-8">
      <div className="w-36 h-36 rounded-full border-4 border-blue-300 overflow-hidden shadow-lg">
        <img
          src={founderImg}
          alt="Mr. Gokul K - Founder & CEO"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Decorative Lines */}
      <span className="absolute -left-10 top-1/2 w-8 h-[2px] bg-blue-300"></span>
      <span className="absolute -right-10 top-1/2 w-8 h-[2px] bg-blue-300"></span>
    </div>

    {/* QUOTE */}
    <p className="text-xl md:text-2xl italic font-light max-w-3xl leading-relaxed mb-6 font-serif">
      “Mr. Gokul K is the visionary Founder and CEO of ANBU Hospitals, committed
      to delivering compassionate and world-class healthcare.”
    </p>

    {/* NAME */}
    <h4 className="text-2xl font-semibold tracking-wide font-serif">
      Mr. Gokul K
    </h4>

    {/* ROLE */}
    <p className="text-blue-200 tracking-widest text-sm mt-2 uppercase">
      Founder & Chief Executive Officer
    </p>
  </div>
</section>
<br/>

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

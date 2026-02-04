import { Link } from "react-router-dom";
import emailjs from "emailjs-com";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    if (!email) return alert("Please enter your email");

    emailjs.send(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      { user_email: email },
      "YOUR_PUBLIC_KEY"
    )
    .then(() => {
      alert("Email sent successfully!");
      setEmail("");
    })
    .catch(() => {
      alert("Failed to send email");
    });
  };

  return (
    <footer className="bg-[var(--primary)] text-white px-6 md:px-10 pt-16">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

        {/* LOGO */}
        <div>
          <h2 className="text-3xl font-serif mb-4">ANBU HOSPITAL</h2>
          <p className="text-gray-200 leading-relaxed">
            Leading the Way in Medical Excellence, Trusted Care.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h4 className="font-semibold mb-4">Important Links</h4>
          <ul className="space-y-2 text-gray-200">
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/doctors">Doctors</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-2 text-gray-200">
            <li>📞 99524-04890</li>
            <li>📧 gokulkuppusamy18@gmail.com</li>
            <li>Pudhur Pirivu, Tirupur</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h4 className="font-semibold mb-4">Newsletter</h4>
          <form
            onSubmit={sendEmail}
            className="flex bg-white rounded overflow-hidden"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 text-black w-full outline-none"
            />
            <button className="bg-[var(--button)] px-4 text-[var(--primary)] font-bold">
              ➤
            </button>
          </form>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/30 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-200">
          © 2026 ANBU HOSPITALS All Rights Reserved
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex gap-4">
          <a
            href="https://www.instagram.com/YOUR_PAGE"
            target="_blank"
            className="w-8 h-8 flex items-center justify-center bg-white text-[var(--primary)] rounded-full"
          >
            IG
          </a>
          <a
            href="https://www.facebook.com/YOUR_PAGE"
            target="_blank"
            className="w-8 h-8 flex items-center justify-center bg-white text-[var(--primary)] rounded-full"
          >
            FB
          </a>
          <a
            href="https://www.youtube.com/YOUR_CHANNEL"
            target="_blank"
            className="w-8 h-8 flex items-center justify-center bg-white text-[var(--primary)] rounded-full"
          >
            YT
          </a>
        </div>
      </div>
    </footer>
  );
}

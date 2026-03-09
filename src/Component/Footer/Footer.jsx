import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

  

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-14 px-5 text-gray-700">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
          <a href="/" className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center">
              {/* <img src={logo} alt="Prime Holiday Logo" className="w-full h-full object-cover" /> */}
            </div>

            <h2 className="text-xl font-semibold">Prime Holiday</h2>
          </a>

          <p className="mt-4 text-sm leading-relaxed text-gray-600">
            A modern platform offering premium stays, travel solutions, 
            and top-rated hospitality services across India.
          </p>
        </div>

       
        <div>
          <h3 className="text-lg font-semibold mb-4">About</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" className="hover:text-black">About Us</a></li>
            <li><a href="/services" className="hover:text-black">Our Services</a></li>
            <li><a href="/terms" className="hover:text-black">Terms & Conditions</a></li>
            <li><a href="/privacy" className="hover:text-black">Privacy Policy</a></li>
          </ul>
        </div>

      
        <div>
          <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
          <div className="flex gap-4 text-xl">
            <a href="https://facebook.com" target="_blank" className="hover:text-blue-600"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" className="hover:text-pink-600"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" className="hover:text-blue-400"><FaTwitter /></a>
            <a href="https://youtube.com" target="_blank" className="hover:text-red-600"><FaYoutube /></a>
            <a href="https://wa.me/919999999999" target="_blank" className="hover:text-green-600"><FaWhatsapp /></a>
          </div>
        </div>

       
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:support@mywebsite.com" className="hover:text-black">support@mywebsite.com</a></li>
            <li><a href="tel:+919876543210" className="hover:text-black">+91 98765 43210</a></li>
            <li><a href="https://maps.google.com/?q=Delhi,+India" target="_blank" className="hover:text-black">Delhi, India</a></li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-200 mt-10 pt-6 text-center text-sm text-gray-500">
        © 2026 MyWebsite. All Rights Reserved.
      </div>
    </footer>
  );
}

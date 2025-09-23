import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#E9544D] text-white relative">
      <div className="max-w-7xl mx-auto py-12 px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Logo + Info */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            {/* Hourglass Logo */}
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <div className="w-4 h-4 bg-[#E9544D] rounded-sm"></div>
            </div>
            <span className="text-2xl font-bold">Tempo Co</span>
          </div>
          <p className="text-sm leading-relaxed">
            Tempo Co, your local go-to agency delivering top-notch virtual 
            assistance and tailored tech solutions for small to medium enterprises.
          </p>
        </div>

        {/* Explore Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Explore</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:underline text-sm">Home</Link>
            </li>
            <li>
              <Link to="/services" className="hover:underline text-sm">Services</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline text-sm">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Social & Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Connect with us:</h3>
          <div className="flex space-x-4 text-2xl mb-4">
            <a href="#" className="hover:text-gray-200">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <FaFacebookF className="text-white text-sm" />
              </div>
            </a>
            <a href="#" className="hover:text-gray-200">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <FaInstagram className="text-white text-sm" />
              </div>
            </a>
            <a href="#" className="hover:text-gray-200">
              <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                <FaLinkedinIn className="text-white text-sm" />
              </div>
            </a>
          </div>
          <div className="flex items-center text-sm">
            <FaEnvelope className="mr-2" />
            <span>hello@tempoco.com.au</span>
          </div>
        </div>

        {/* Free Download Box */}
        <div className="bg-white text-[#E9544D] rounded-lg p-6 space-y-4">
          <h3 className="font-bold text-lg text-white">Discover Our Free Download:</h3>
          <p className="text-sm text-gray-800">
            With our free PDF download, <span className="font-semibold">"150 Tasks Your VA Can Handle Today,"</span> 
            you can discover how to reclaim your time and boost productivity.
          </p>
          <button className="w-full bg-orange-300 text-white font-bold px-6 py-3 rounded-full hover:bg-orange-400 transition">
            Get your Free Download
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/40 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© Copyright {new Date().getFullYear()} Tempo Co. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Join the Tempo Co family and see how we make your business easier, one task at a time.
          </p>
        </div>
      </div>

      {/* Floating Chat Icon */}
      <div className="fixed bottom-6 right-6 w-14 h-14 bg-[#E9544D] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition cursor-pointer z-50">
        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;

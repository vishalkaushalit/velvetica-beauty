import { FaFacebookF, FaGift, FaInstagram, FaYoutube } from "react-icons/fa";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <>
      {/* Topbar */}
      <div className="topbar_sec bg-dark-pink text-white py-2">
        <div className="container mx-auto px-4">
          <div className="top-box flex justify-between items-center">
            <div className="top-left flex items-center gap-2">
              <FaGift className="text-xs sm:text-base" />
              <p className="text-xs md:text-[14px]">Free Shipping on orders over ₹999 | Use code GLOW15 for 15% OFF</p>
            </div>
            <div className="top-right hidden md:flex items-center gap-4 d-none">
              <a href="#" className="hover:text-gray-300">
                <FaFacebookF className="text-md" />
              </a>
              <a href="#" className="hover:text-gray-300">
                <FaInstagram className="text-md" />
              </a>
              <a href="#" className="hover:text-gray-300">
                <FaYoutube className="text-md" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <Navbar />
    </>
  );
};

export default Header;
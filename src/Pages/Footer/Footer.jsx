import { Link } from "react-router";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-300 via-blue-500 to-blue-600 text-gray-800 mt-16">
      <div className="w-11/12 mx-auto py-10">
        <div className="footer sm:footer-horizontal text-base-content">
          {/* Brand Section */}
          <aside>
            <Link to="/">
              <h2 className="font-extrabold text-3xl">
                <span className="text-white">Toy</span> Topia
              </h2>
            </Link>
            <p className="mt-2 text-sm">
              Explore the world of joy and imagination — your trusted toy shop
              for every child’s happiness.
            </p>
          </aside>

          {/* Services */}
          <nav>
            <h6 className="footer-title text-gray-800">Services</h6>
            <a href="/" className="link link-hover">
              Home
            </a>
            <a href="Alltoys" className="link link-hover">
              All Toys
            </a>
            <a href="ContactUs" className="link link-hover">
              Contact Us
            </a>
            <a href="AboutUs" className="link link-hover">
              About Us
            </a>
            <a href="login" className="link link-hover">
              Log In
            </a>
          </nav>

          {/* Company */}
          <nav>
            <h6 className="footer-title text-gray-800">Company</h6>
            <a className="link link-hover">About ToyTopia</a>
            <a className="link link-hover">Contact Us</a>
            <a className="link link-hover">Careers</a>
            <a className="link link-hover">Press & Media</a>
          </nav>

          {/* Legal */}
          <nav>
            <h6 className="footer-title text-gray-800">Legal</h6>
            <Link to="#" className="link link-hover">
              Terms of Use
            </Link>
            <Link to="#" className="link link-hover">
              Privacy Policy
            </Link>
            <Link to="#" className="link link-hover">
              Cookie Policy
            </Link>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 my-6"></div>

        {/* Social Media */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-800">
            © {new Date().getFullYear()} ToyTopia — All rights reserved.
          </p>
          <div className="flex gap-4 text-2xl text-gray-800">
            <Link
              to="https://www.facebook.com/hamidur.800"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook className="hover:text-white transition-colors" />
            </Link>
            <Link to="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter className="hover:text-white transition-colors" />
            </Link>
            <Link to="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram className="hover:text-pink-500 transition-colors" />
            </Link>
            <Link to="https://youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube className="hover:text-red-600 transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

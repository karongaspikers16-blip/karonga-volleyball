import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <>
      {/* FOOTER */}
      <footer className="bg-blue-900 text-white pt-12 pb-6 relative">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8">

          {/* CLUB INFO */}
          <div>
            <h2 className="text-xl font-bold mb-4">Karonga Spikers</h2>
            <p className="text-gray-200">
              Official Volleyball Club of Karonga, Malawi. Building champions on and off the court.
            </p>
            <p className="mt-3 text-gray-300 text-sm">
              📧 karongaspikers16@gmail.com <br />
              📍 P.O Box 35, Karonga, Malawi
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-yellow-400 transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-yellow-400 transition">About</Link></li>
              <li><Link href="/players" className="hover:text-yellow-400 transition">Players</Link></li>
              <li><Link href="/fixtures" className="hover:text-yellow-400 transition">Fixtures</Link></li>
              <li><Link href="/contact" className="hover:text-yellow-400 transition">Contact</Link></li>
            </ul>
          </div>

          {/* SOCIAL MEDIA */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex flex-col gap-2">
              <div className="flex gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition">Facebook</a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition">Instagram</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">Twitter</a>
              </div>
            </div>
          </div>

          {/* SPONSOR LOGOS */}
          <div>
            <h3 className="font-semibold mb-4">Our Sponsors</h3>
            <div className="flex flex-wrap gap-4">
              <Image src="/sponsor1.png" alt="Sponsor 1" width={100} height={50} className="object-contain" />
              <Image src="/sponsor2.png" alt="Sponsor 2" width={100} height={50} className="object-contain" />
              <Image src="/sponsor3.png" alt="Sponsor 3" width={100} height={50} className="object-contain" />
            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-12 text-center text-gray-300 text-sm">
          &copy; 2025 Karonga Spikers Volleyball Club. All rights reserved.
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON WITH PULSE ANIMATION */}
      <a
        href="https://wa.me/265881049237"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full font-semibold shadow-lg transition transform animate-pulse"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M20.52 3.48A11.89 11.89 0 0012 0C5.373 0 0 5.373 0 12c0 2.11.551 4.08 1.52 5.8L0 24l6.4-1.48A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12 0-3.19-1.245-6.19-3.48-8.52zM12 22a10.01 10.01 0 01-5.28-1.52l-.38-.22-3.8.88.88-3.8-.22-.38A10.01 10.01 0 012 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.08-7.28c-.24-.12-1.44-.72-1.66-.8-.22-.08-.38-.12-.54.12s-.62.8-.76.96c-.14.16-.28.18-.52.06s-1.22-.44-2.32-1.44c-.86-.76-1.44-1.7-1.6-1.86-.16-.16-.02-.24.12-.36.12-.12.28-.3.42-.46.14-.16.18-.28.28-.46.1-.18.05-.36-.02-.48-.08-.12-.54-1.3-.74-1.78-.2-.48-.4-.42-.54-.42-.14 0-.3-.02-.46-.02s-.48.07-.74.36c-.26.28-1 1.04-1 2.54s1.02 2.94 1.16 3.14c.14.2 2.02 3.08 4.9 4.32.68.29 1.21.46 1.62.59.68.22 1.3.19 1.79.12.54-.08 1.44-.58 1.64-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z" />
        </svg>
        WhatsApp Us
      </a>
    </>
  );
}

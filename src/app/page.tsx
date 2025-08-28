import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-20">

      {/* HERO SECTION */}
      <section className="relative h-[80vh] flex items-center justify-center text-center text-white">
        <Image
          src="/hero-volleyball.jpg" // Replace with your team photo
          alt="Karonga Spikers"
          fill
          className="object-cover -z-10 brightness-75"
        />
        <div className="max-w-3xl px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold">
            Karonga Spikers Volleyball Club
          </h1>
          <p className="mt-6 text-lg md:text-xl">
            Champions on the Court, Leaders in the Community 🏐
          </p>
          <div className="mt-8 space-x-4">
            <Link
              href="/fixtures"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-lg font-semibold"
            >
              See Fixtures
            </Link>
            <Link
              href="/about"
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-900">About Us</h2>
        <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
          Karonga Spikers is a top volleyball club based in Karonga, Malawi.
          Established in [Year], we focus on teamwork, discipline, and community engagement.
          Our mission is to nurture talent and represent Karonga proudly in national tournaments.
        </p>
        <Link
          href="/about"
          className="mt-6 inline-block bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800"
        >
          Read More
        </Link>
      </section>

      {/* FIXTURES PREVIEW */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-blue-900">Upcoming Fixtures</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="font-semibold">Vs Lilongwe Giants</h3>
              <p className="text-gray-600">Sep 15, 2025 - Lilongwe</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="font-semibold">Vs Mzuzu Warriors</h3>
              <p className="text-gray-600">Sep 22, 2025 - Karonga</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="font-semibold">Vs Blantyre Stars</h3>
              <p className="text-gray-600">Oct 5, 2025 - Blantyre</p>
            </div>
          </div>
          <Link
            href="/fixtures"
            className="mt-8 inline-block bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800"
          >
            View All Fixtures
          </Link>
        </div>
      </section>

      {/* PLAYERS PREVIEW */}
      <section className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-900">Meet Our Players</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white shadow-md rounded-xl p-6">
            <Image
              src="/player1.jpg"
              alt="John Banda"
              width={200}
              height={200}
              className="mx-auto rounded-full"
            />
            <h3 className="mt-4 font-semibold">John Banda</h3>
            <p className="text-gray-600">Captain | Setter</p>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6">
            <Image
              src="/player2.jpg"
              alt="Peter Mvula"
              width={200}
              height={200}
              className="mx-auto rounded-full"
            />
            <h3 className="mt-4 font-semibold">Peter Mvula</h3>
            <p className="text-gray-600">Middle Blocker</p>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6">
            <Image
              src="/player3.jpg"
              alt="James Phiri"
              width={200}
              height={200}
              className="mx-auto rounded-full"
            />
            <h3 className="mt-4 font-semibold">James Phiri</h3>
            <p className="text-gray-600">Outside Hitter</p>
          </div>
        </div>
        <Link
          href="/players"
          className="mt-8 inline-block bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800"
        >
          View Full Squad
        </Link>
      </section>

      {/* SPONSORS */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-blue-900">Our Sponsors</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 mt-8">
            <Image src="/sponsor1.png" alt="Sponsor 1" width={120} height={60} />
            <Image src="/sponsor2.png" alt="Sponsor 2" width={120} height={60} />
            <Image src="/sponsor3.png" alt="Sponsor 3" width={120} height={60} />
          </div>
          <Link
            href="/sponsors"
            className="mt-8 inline-block bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600"
          >
            Become a Sponsor
          </Link>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-blue-900">Get in Touch</h2>
          <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
            Have questions, want to join the team, or become a sponsor? Contact us today!
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-600">+265 881 049 237</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-600">karongaspikers16@gmail.com</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6">
              <h3 className="font-semibold">Address</h3>
              <p className="text-gray-600">P.O. Box 35, Karonga, Malawi</p>
            </div>
          </div>
          <a
            href="https://wa.me/265881049237"
            target="_blank"
            className="mt-8 inline-block bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-blue-900 text-white py-16 text-center">
        <h2 className="text-3xl font-bold">Join the Karonga Spikers Family</h2>
        <p className="mt-4">
          Support us, play with us, or partner with us — together we rise!
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600"
        >
          Contact Us
        </Link>
      </section>

      {/* NEWSLETTER SIGNUP */}
      <section className="bg-gray-100 py-16 text-center">
        <div className="container mx-auto px-6 max-w-xl">
          <h2 className="text-3xl font-bold text-blue-900">Stay Updated</h2>
          <p className="mt-4 text-gray-700">
            Subscribe to our newsletter for the latest news, fixtures, and events.
          </p>
          <form className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 rounded-lg border border-gray-300 w-full sm:w-auto flex-1"
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-lg font-semibold transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}

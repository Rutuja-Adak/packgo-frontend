
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";
import "./Home.css";

const destinationSlugs = [
  {
    slug: "chitrakoot",
    className: "chitrakoot",
  },
  {
    slug: "ziro-valley",
    className: "ziro",
  },
  {
    slug: "gandikota",
    className: "gandikota",
  },
  {
    slug: "varanasi",
    className: "varanasi",
  },
  {
    slug: "dholavira",
    className: "dholavira",
  },
];
const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Explore a carefully curated collection of destinations worth visiting that inspire your next journey across the subcontinent.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Turn your inspiration into an organized, actionable itinerary seamlessly with live attraction details.",
  },
  {
    number: "03",
    title: "Organize",
    description:
      "Keep your journeys, budget records, weather forecasts, and packing checklists together in one sanctuary.",
  },
];


const heroImages = [
  "https://images.unsplash.com/photo-1759387759149-2109e4fa3198?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=2000&q=90",
  "https://images.openai.com/static-rsc-4/Sq5n03-27T-1jMHd332JXDhy3pFt-lm1tayCvnMXS8ZQltmXQLNoCO7HIq_LTUIoA3jyX9WL-FvhqDdS5GBFvh4cbTu9CdTQKw2JyppRDwP_FWtxJT9NTbcsWeOTXE2lIY2HJllW_rukze2E77mzEupsfNyn322KNo8scYdMso3T4YwP_Jbf4OF51r_kJWsz?purpose=fullsize",
  "https://images.openai.com/static-rsc-4/u6ZKDhKA0F4NB5y-bwCHU2shgKCppM9xPnaZKN8tn3nJbmvT0NSepes6e4AwqdfrzgJW8Yr0ZtVCno6bkrOsgv-P57OgmKKK6UtmPuwF860f_SghPiOAQtfp6cNtwHJpBJoIIjZx9huPBFgqgXJ50Cb64fDSKNIo42y5bLrAhrk4awt7-gob1mCUvna6OXVc?purpose=fullsize",
];

function Home() {

const [activeHero, setActiveHero] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setActiveHero((previous) => (previous + 1) % heroImages.length);
  }, 4000);

  return () => clearInterval(interval);
}, []);

  const [destinations, setDestinations] = useState([]);

useEffect(() => {
  const fetchHomeDestinations = async () => {
    try {
     const response = await api.get("/destinations", {
  params: { page: 1, limit: 50 },
});

      const allDestinations = response.data.destinations || [];

      const selectedDestinations = destinationSlugs
        .map((item) => {
          const destination = allDestinations.find(
            (destination) => destination.slug === item.slug
          );

          return destination
            ? { ...destination, className: item.className }
            : null;
        })
        .filter(Boolean);

      setDestinations(selectedDestinations);
    } catch (error) {
      console.error(
        "Failed to load home destinations:",
        error.response?.data?.message || error.message
      );
    }
  };

  fetchHomeDestinations();
}, []);
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      
<section className="hero-section">

  <div className="hero-backgrounds">
    {heroImages.map((image, index) => (
      <div
        key={image}
        className={`hero-background ${
          activeHero === index ? "active" : ""
        }`}
        style={{ backgroundImage: `url("${image}")` }}
      />
    ))}
  </div>

  <div className="hero-overlay"></div>


        <div className="hero-content">
         

          <h1>
            Your next journey starts
            <br />
            here.
          </h1>

          <p>
            Discover remarkable places across India and turn
            inspiration into a journey worth remembering.
          </p>

          <div className="hero-buttons">
            <Link to="/explore" className="primary-button">
              Explore Destinations
            </Link>

            <a href="/how-it-works" className="secondary-button">
              How It Works
            </a>
          </div>
        </div>
      </section>

      {/* EXPLORE INDIA SECTION */}
      <section className="explore-section" id="explore">
        <div className="explore-heading">
          <div>
            <span className="section-eyebrow">
              CURATED SANCTUARY CATALOGUE
            </span>

            <h2>Explore India</h2>

            <p>
              Find your next destination, from timeless heritage cities
              to peaceful escapes.
            </p>
          </div>

          <Link to="/explore" className="view-all-link">
            View all destinations <ArrowRight size={15} />
          </Link>
        </div>

       <div className="destination-mosaic">
  {destinations.map((destination) => (
    <Link
      to={`/destinations/${destination.slug}`}
      className={`destination-tile ${destination.className}`}
      key={destination.slug}
    >
      <img
        src={destination.image}
        alt={destination.name}
      />

      <div className="tile-overlay"></div>

      <div className="tile-content">
        <span>{destination.state}</span>
        <h3>{destination.name}</h3>
      </div>
    </Link>
  ))}
</div>
      </section>

      {/* TRAVEL PLANNING SECTION */}
      <section className="planning-section">
        <div className="planning-heading">
<span className="section-span">
              WHY PACKGO
            </span>

         
          <h2>
            Travel planning, without the
            <br />
            clutter.
          </h2>
        </div>

        <div className="planning-steps">
          {steps.map((step) => (
            <div className="planning-step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      

      {/* FINAL CALL TO ACTION */}
      <section className="final-cta">
        <div className="cta-overlay"></div>
       
        <div className="cta-content">
          
          <h2>
            Ready to Make Your Next <br />Trip Memorable?
          </h2>

          <p>
            Discover new places, plan your journey and let PackGo make
          travelling simpler.
          </p>

          <Link to="/explore" className="primary-button">
            Explore Destinations
          </Link>
        </div>
      </section>

     
    </main>
  );
}

export default Home;

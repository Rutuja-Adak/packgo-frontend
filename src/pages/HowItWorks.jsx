
import { Link } from "react-router-dom";
import {
  Compass,
  MapPinned,
  CalendarDays,
  Hotel,
  Plane,
  Wallet,
  CloudSun,
  Languages,
  ArrowRight,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./HowItWorks.css";

const tools = [
  {
    icon: Wallet,
    title: "Expense Manager",
    description: "Keep track of your trip expenses and spending.",
  },
  {
    icon: CloudSun,
    title: "Weather Updates",
    description: "Check weather conditions before your journey.",
  },
  {
    icon: Languages,
    title: "Travel Translator",
    description: "Communicate more easily while travelling.",
  },
  {
    icon: MapPinned,
    title: "My Trips",
    description: "Access and manage all your saved journeys.",
  },
]; 

const steps = [
  {
    number: "01",
    icon: Compass,
    image:  "https://travelhippo.in/storage/blogs/December2021/2V8xv5ZulkPrW0PXOMbb.webp",
    title: "Discover Your Destination",
    description:
      "Explore beautiful destinations across India. Discover popular places, read destination details, view photos and find the perfect place for your next adventure.",
    features: ["Explore destinations", "View photos and highlights", "Discover travel information"],
  },
  {
    number: "02",
    icon: CalendarDays,
    image:  "https://lh3.googleusercontent.com/aida-public/AB6AXuC3R8ShNgEmS5ECeXeRuNpYnlY5WjIsErRl3FOYlDR6rGiSlyhx4IebROuCyg5pvH5c-Cv-NmSHk-J5LstQ-muebIOZvJNRuD8_OJwX17hoMLgRHrVkj7kakUnKB-2tKfbI9YvW2r9MpwHAb2Aft2kJ6iibmrZO1q0t755_Uaf6fV2seNhuvgBEzafSMGdlZYWa3UepzdosPBXbOiqa2oiQsf_MNPZe5kBQxg75Pw3ZjTmsYLiG-C2ISQ",
    title: "Plan Your Journey",
    description:
      "Create your personalized trip by selecting your destination, travel dates and other trip details. Keep your travel plans organized in one place.",
    features: ["Choose your destination", "Select travel dates", "Save and manage your trips"],
  },
  {
    number: "03",
    icon: Plane,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQQE0l1QgbmClEtK_T5OixMdV4rAR2pFm87WGVihonEQ&s=10",
    title: "Explore Hotels & Flights",
    description:
      "Explore available hotel and flight options for your journey. Manage your bookings and keep your travel details organized.",
    features: ["Explore hotels", "Search flights", "Manage your bookings"],
  },
  {
    number: "04",
    icon: Wallet,
    image:"https://lh3.googleusercontent.com/aida-public/AB6AXuCJgxw4D2KyJcgXLRuXuMK4zDQnAlXpIWTLz2r4CNkHTdzqfzW55vl1QAi7HJMS3ChvKL6nFUwe0IAXoGrd-LqMnxzk-l4q0VS0HY0hhdvaFoRSdkOD_fhXu_37RQaeO22mGX7gY9HqHNVEzmUCFRHhDNGGF4-Vf57-CdGJcD-Jqw1v5d3V3Rtp2P8IqLkrR8WHmECqNJKOFIkb-zVYQy-DHrl7Ovo1KnMgvCE8w7sGQNM0ypPuk1hSnw",
    title: "Manage Your Journey",
    description:
      "Keep track of your travel expenses and make use of helpful travel tools throughout your journey.",
    features: ["Track trip expenses", "Check weather updates", "Use the travel translator"],
  },
];

function HowItWorks() {
      const { isAuthenticated } = useAuth();

  return (
    <div className="how-page">
      {/* HERO */}
      <section className="how-hero">
        <div className="how-hero-content">
          <span className="how-eyebrow">
            <MapPin size={15} />
            YOUR JOURNEY, SIMPLIFIED
          </span>

          <h1>
            Your Next Adventure
            <br />
            Starts <span>With PackGo.</span>
          </h1>

          <p>
            From discovering amazing destinations to managing your entire
            journey, PackGo brings your travel planning experience together
            in one place.
          </p>

          <div className="how-hero-actions">
            <Link to="/explore" className="how-primary-btn">
              Explore Destinations
              <ArrowRight size={18} />
            </Link>

          {!isAuthenticated && (
  <Link to="/register" className="how-secondary-btn">
    Get Started
  </Link>
)}
          </div>
        </div>

        
      </section>

      {/* INTRODUCTION */}
      <section className="how-intro">
        <span className="how-section-label">HOW PACKGO WORKS</span>
        <h2>Travel Planning Made Simple</h2>
        <p>
          Planning a trip should be exciting, not complicated. Follow these
          four simple steps to make your next journey easier with PackGo.
        </p>
      </section>

      {/* STEPS */}
      <section className="how-steps">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article
              className={`how-step-card ${index % 2 !== 0 ? "reverse" : ""}`}
              key={step.number}
            >
              
<div className="how-step-visual">
  <img
    src={step.image}
    alt={step.title}
    className="how-step-image"
    loading="lazy"
  />

  <div className="how-step-image-overlay"></div>

  <span className="how-step-number">{step.number}</span>

  <span className="how-step-caption">
    STEP {step.number}
  </span>
</div>


              <div className="how-step-content">
                <span className="how-section-label">
                  STEP {step.number}
                </span>
                <h2>{step.title}</h2>
                <p>{step.description}</p>

                <ul>
                  {step.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={17} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {index === 0 && (
                  <Link to="/explore" className="how-text-link">
                    Discover destinations <ArrowRight size={17} />
                  </Link>
                )}

                {index === 1 && (
                  <Link to="/plan-trip" className="how-text-link">
                    Plan your trip <ArrowRight size={17} />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* TRAVEL TOOLS */}
      <section className="how-tools">
        <div className="how-tools-heading">
          <span className="how-section-label">MORE THAN JUST PLANNING</span>
          <h2>Everything You Need Along the Way</h2>
          <p>
            Your journey comes with helpful tools designed to make travelling
            more convenient.
          </p>
        </div>

        <div className="how-tools-grid">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <div className="how-tool-card" key={tool.title}>
                <div className="how-tool-icon">
                  <Icon size={25} />
                </div>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="how-final-cta">
        <span>YOUR NEXT CHAPTER IS WAITING</span>
        <h2>Ready to Make Your Next Trip Memorable?</h2>
        <p>
          Discover new places, plan your journey and let PackGo make
          travelling simpler.
        </p>

         <div className="how-final"><Link to="/explore" className="how-primary-btn">
              Explore Destinations
              <ArrowRight size={18} />
            </Link>

            {!isAuthenticated && (
  <Link to="/register" className="how-secondary-btn">
    Get Started
  </Link>
)}
</div>
      </section>
    </div>
  );
}

export default HowItWorks;

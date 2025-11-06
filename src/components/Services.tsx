import { Camera, Heart, Users, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";

const services = [
  {
    icon: Users,
    title: "Family Portraits",
    description: "Capturing the love and connection that makes your family special",
  },
  {
    icon: Heart,
    title: "Wedding Photography",
    description: "Preserving the magic of your most important day",
  },
  {
    icon: Camera,
    title: "Lifestyle Sessions",
    description: "Authentic moments in your natural environment",
  },
  {
    icon: Sparkles,
    title: "Editorial Shoots",
    description: "Creative and artistic photography for unique visions",
  },
];

const Services = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollStep = 0.5;

    const scroll = () => {
      scrollAmount += scrollStep;
      scrollContainer.scrollLeft = scrollAmount;

      if (scrollAmount >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
        scrollAmount = 0;
      }
    };

    const interval = setInterval(scroll, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            What I Offer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized photography services tailored to your unique needs
          </p>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-hidden pb-4"
          style={{ scrollBehavior: "smooth" }}
        >
          {[...services, ...services].map((service, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-80 bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

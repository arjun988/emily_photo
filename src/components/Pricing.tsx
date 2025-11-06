import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const pricingTiers = [
  {
    name: "Essential",
    price: "$350",
    description: "Perfect for individuals and couples",
    features: [
      "1 hour photo session",
      "1 location of your choice",
      "20 edited high-resolution images",
      "Online gallery for viewing",
      "Personal usage rights",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "$650",
    description: "Ideal for families and special events",
    features: [
      "2 hour photo session",
      "2 locations of your choice",
      "50 edited high-resolution images",
      "Online gallery + prints",
      "Commercial usage rights",
      "Wardrobe consultation",
    ],
    popular: true,
  },
  {
    name: "Luxury",
    price: "$1,200",
    description: "Complete photography experience",
    features: [
      "4 hour photo session",
      "Unlimited locations",
      "100+ edited high-resolution images",
      "Premium album + prints",
      "Full commercial rights",
      "Wardrobe & styling consultation",
      "Behind-the-scenes video",
    ],
    popular: false,
  },
];

const Pricing = () => {
  const scrollToContact = () => {
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Investment Options
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the package that best fits your photography needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-card border rounded-3xl p-8 transition-all duration-300 hover:shadow-xl ${
                tier.popular
                  ? "border-primary shadow-lg scale-105"
                  : "border-border"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {tier.description}
                  </p>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-foreground">
                    {tier.price}
                  </span>
                  <span className="text-muted-foreground">/session</span>
                </div>

                <ul className="space-y-4">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="bg-primary/10 rounded-full p-1 mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground text-sm leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={scrollToContact}
                  variant={tier.popular ? "default" : "outline"}
                  className="w-full rounded-full py-6"
                >
                  Book Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            Need something custom?{" "}
            <button
              onClick={scrollToContact}
              className="text-primary hover:underline font-semibold"
            >
              Let's talk
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

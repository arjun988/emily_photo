import heroPortrait1 from "@/assets/hero-portrait-1.jpg";
import heroPortrait2 from "@/assets/hero-portrait-2.jpg";

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-24 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Column 1: Brand Narrative */}
          <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Timeless
                <span className="block text-primary">Moments</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every family has a story worth telling. I capture the authentic connections, 
                genuine laughter, and precious moments that make your family unique.
              </p>
            </div>
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3">
                <div className="h-1 w-12 bg-primary rounded-full" />
                <span className="text-sm text-muted-foreground">10+ Years Experience</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-1 w-12 bg-accent rounded-full" />
                <span className="text-sm text-muted-foreground">500+ Happy Families</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-1 w-12 bg-primary rounded-full" />
                <span className="text-sm text-muted-foreground">Award-Winning Artist</span>
              </div>
            </div>
          </div>

          {/* Column 2: Portrait 1 */}
          <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl animate-in fade-in duration-700 delay-200">
            <img
              src={heroPortrait1}
              alt="Family portrait"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Column 3: Portrait 2 */}
          <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl animate-in fade-in duration-700 delay-300">
            <img
              src={heroPortrait2}
              alt="Couple portrait"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

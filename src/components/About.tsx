import { Camera, Award, Heart } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-32 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground">
              Passionate about capturing authentic moments and telling stories through imagery
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-foreground leading-relaxed">
                With over 10 years of experience in professional photography, I specialize in creating 
                timeless images that tell compelling stories. My approach combines technical expertise 
                with artistic vision to capture the essence of every moment.
              </p>
              <p className="text-foreground leading-relaxed">
                Based in Los Angeles, I work with clients worldwide, bringing their visions to life 
                through portrait, lifestyle, and editorial photography. Every session is a unique 
                collaboration, resulting in images that you'll treasure forever.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Professional Experience</h3>
                  <p className="text-muted-foreground">10+ years capturing life's beautiful moments</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Award-Winning</h3>
                  <p className="text-muted-foreground">Recognized for excellence in portrait photography</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Passionate Storyteller</h3>
                  <p className="text-muted-foreground">Creating authentic connections through imagery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

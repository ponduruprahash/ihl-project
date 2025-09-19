import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Users, Award, Globe, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "10,000+",
    label: "Active Developers",
    description: "Trust our API worldwide"
  },
  {
    icon: Globe,
    value: "50M+",
    label: "Images Analyzed",
    description: "Every month across all platforms"
  },
  {
    icon: Award,
    value: "99.9%",
    label: "Accuracy Rate",
    description: "Industry-leading precision"
  },
  {
    icon: TrendingUp,
    value: "150%",
    label: "Year-over-Year Growth",
    description: "Fastest growing AI vision API"
  }
];

const AboutSection = () => {
  return (
    <section id="about" className="py-32">
      <div className="container mx-auto px-6">
        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <Badge variant="outline" className="mb-6">
                About Our Technology
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Built by AI Experts for
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Real-World Impact</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Our team of machine learning engineers and computer vision specialists have developed 
                the most advanced image detection API available today. Trusted by startups and Fortune 500 companies alike.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Advanced Neural Networks</h4>
                  <p className="text-muted-foreground">
                    Custom-trained models using millions of labeled images and cutting-edge deep learning techniques.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-accent rounded-full mt-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Scalable Infrastructure</h4>
                  <p className="text-muted-foreground">
                    Global edge network ensures low latency and high availability for applications worldwide.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-success rounded-full mt-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Continuous Learning</h4>
                  <p className="text-muted-foreground">
                    Our AI models are constantly improving through federated learning and user feedback loops.
                  </p>
                </div>
              </div>
            </div>

            <Button variant="hero" className="group">
              Learn More About Our Tech
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Right Content - Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-accent transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                    <div className="font-semibold mb-1">{stat.label}</div>
                    <div className="text-sm text-muted-foreground">{stat.description}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Trust Section */}
        <div className="bg-gradient-card rounded-2xl p-12 border border-border/50">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">Trusted by Industry Leaders</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From healthcare to security, e-commerce to entertainment - our API powers critical applications 
              across every industry.
            </p>
          </div>

          {/* Industry Use Cases */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-lg bg-background/30">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏥</span>
              </div>
              <h4 className="font-semibold mb-2">Healthcare</h4>
              <p className="text-sm text-muted-foreground">Medical imaging analysis and diagnosis assistance</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-background/30">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h4 className="font-semibold mb-2">Security</h4>
              <p className="text-sm text-muted-foreground">Real-time surveillance and threat detection</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-background/30">
              <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛒</span>
              </div>
              <h4 className="font-semibold mb-2">E-commerce</h4>
              <p className="text-sm text-muted-foreground">Product recognition and visual search</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
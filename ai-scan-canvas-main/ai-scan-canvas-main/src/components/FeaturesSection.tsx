import { Card, CardContent } from "@/components/ui/card";
import { Zap, Target, Eye, Shield, Clock, Cpu } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Process thousands of images per second with our optimized AI algorithms. Sub-100ms response times guaranteed.",
    highlight: "< 100ms"
  },
  {
    icon: Target,
    title: "Pixel-Perfect Accuracy",
    description: "Industry-leading 99.9% accuracy rate powered by state-of-the-art neural networks and continuous learning.",
    highlight: "99.9% Accurate"
  },
  {
    icon: Eye,
    title: "Real-time Detection",
    description: "Live image analysis with instant results. Perfect for video streams, security cameras, and interactive applications.",
    highlight: "Real-time"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption, GDPR compliance, and on-premise deployment options. Your data stays secure.",
    highlight: "SOC 2 Compliant"
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Global infrastructure with 99.99% uptime SLA. Scale from prototype to production with confidence.",
    highlight: "99.99% Uptime"
  },
  {
    icon: Cpu,
    title: "Smart Learning",
    description: "AI that gets smarter over time. Custom model training and domain-specific optimizations available.",
    highlight: "Self-Improving"
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-32 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-card border border-border mb-6">
            <Cpu className="w-4 h-4 text-primary mr-2" />
            <span className="text-sm font-medium">Advanced AI Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose Our
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> AI Solution</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built for developers who demand performance, accuracy, and reliability. 
            Our cutting-edge technology delivers results that exceed expectations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-glow transition-all duration-300 bg-gradient-card border-border/50 hover:border-primary/30">
                <CardContent className="p-8">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                      <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-full">
                        {feature.highlight}
                      </span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
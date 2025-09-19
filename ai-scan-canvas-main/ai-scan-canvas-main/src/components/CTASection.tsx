import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ArrowRight, Zap, Users, Headphones } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for testing and small projects",
    features: [
      "1,000 API calls/month",
      "Basic image detection",
      "Community support",
      "99.5% uptime SLA"
    ],
    buttonText: "Get Started Free",
    buttonVariant: "outline" as const,
    popular: false
  },
  {
    name: "Professional",
    price: "$49/mo",
    description: "For growing businesses and applications",
    features: [
      "50,000 API calls/month",
      "Advanced AI models",
      "Priority support",
      "99.9% uptime SLA",
      "Custom integrations",
      "Real-time analytics"
    ],
    buttonText: "Start Free Trial",
    buttonVariant: "hero" as const,
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale deployments",
    features: [
      "Unlimited API calls",
      "Custom model training",
      "Dedicated support",
      "99.99% uptime SLA",
      "On-premise deployment",
      "White-label solution"
    ],
    buttonText: "Contact Sales",
    buttonVariant: "outline" as const,
    popular: false
  }
];

const CTASection = () => {
  return (
    <section id="pricing" className="py-32 bg-muted/10">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-card border border-border mb-6">
            <Zap className="w-4 h-4 text-primary mr-2" />
            <span className="text-sm font-medium">Simple Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Perfect Plan</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Start free and scale as you grow. No hidden fees, no surprises. 
            Cancel anytime with our transparent pricing.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative bg-gradient-card border-border/50 hover:shadow-glow transition-all duration-300 ${
                plan.popular ? 'border-primary/50 shadow-accent' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-hero text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}
              
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold mb-2">
                    {plan.price}
                    {plan.price !== "Free" && plan.price !== "Custom" && (
                      <span className="text-lg text-muted-foreground font-normal">/month</span>
                    )}
                  </div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button variant={plan.buttonVariant} className="w-full group">
                  {plan.buttonText}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-hero text-white border-0 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
            <CardContent className="p-12 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-4">
                    Ready to Get Started?
                  </h3>
                  <p className="text-white/90 mb-6 text-lg">
                    Join thousands of developers building the future with AI-powered image detection. 
                    Start your free trial today and see the difference.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="secondary" size="lg" className="group">
                      Start Free Trial
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="outline" size="lg" className="bg-transparent border-white/20 text-white hover:bg-white/10">
                      Schedule Demo
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <Users className="w-8 h-8 mx-auto mb-2" />
                    <div className="text-2xl font-bold">10K+</div>
                    <div className="text-sm text-white/70">Developers</div>
                  </div>
                  <div>
                    <Zap className="w-8 h-8 mx-auto mb-2" />
                    <div className="text-2xl font-bold">50M+</div>
                    <div className="text-sm text-white/70">API Calls</div>
                  </div>
                  <div>
                    <Headphones className="w-8 h-8 mx-auto mb-2" />
                    <div className="text-2xl font-bold">24/7</div>
                    <div className="text-sm text-white/70">Support</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
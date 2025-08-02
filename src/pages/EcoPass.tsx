import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import {
  Truck,
  Leaf,
  Star,
  CheckCircle,
  Gift,
  Zap,
  Users,
  Target,
  Heart,
  Clock,
  ArrowRight,
  Percent,
  ShoppingBag,
  MapPin,
  Crown,
  Calculator,
  Phone,
  Mail,
  Sparkles,
  Shield,
  DollarSign,
  Award,
  Lightbulb,
  Check,
  Banknote,
  HelpCircle,
} from "lucide-react";

const EcoPass = () => {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const subscriptionPlans = [
    {
      id: "trial",
      name: "Your Free Trial",
      subtitle: "Start Free",
      description: "Full Eco-Pass Pro access for one month",
      price: 0,
      originalPrice: 249,
      duration: "1st Month",
      afterTrial: "Then choose a plan",
      popular: true,
      isFreeTier: true,
      features: [
        "Full Eco-Pass Pro access for one month",
        "Unlimited Free Deliveries", 
        "Exclusive Discounts",
        "No credit card required to start",
      ],
      icon: Gift,
      color: "green",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      buttonVariant: "default",
    },
    {
      id: "lite",
      name: "Eco-Pass Lite",
      subtitle: "Casual Shopper",
      description: "Perfect for light shopping needs",
      price: 99,
      duration: "month",
      popular: false,
      features: [
        "5 Free Deliveries per month (on orders > ₹150)",
        "10% Off additional deliveries",
        "Early shop access",
        "Standard customer support",
      ],
      icon: Star,
      color: "blue", 
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      buttonVariant: "outline",
    },
    {
      id: "pro",
      name: "Eco-Pass Pro",
      subtitle: "Best Value",
      description: "Ultimate savings & convenience",
      price:
        billingCycle === "monthly"
          ? 249
          : billingCycle === "quarterly"
            ? 649
            : 2499,
      duration:
        billingCycle === "monthly"
          ? "month"
          : billingCycle === "quarterly"
            ? "3 months"
            : "year",
      popular: false,
      isBestValue: true,
      features: [
        "Unlimited Free Deliveries",
        "No Surge Pricing",
        "Extra Shop Discounts",
        "Double Loyalty Points",
        "Support Green Causes",
      ],
      icon: Crown,
      color: "purple",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200", 
      buttonVariant: "default",
    },
  ];

  const howItWorksSteps = [
    {
      step: 1,
      icon: Check,
      title: "Activate Your Free Eco-Pass",
      description: "Sign up for your free first month instantly",
    },
    {
      step: 2,
      icon: ShoppingBag,
      title: "Enjoy Limitless Benefits", 
      description: "Get free deliveries and exclusive shop discounts",
    },
    {
      step: 3,
      icon: Leaf,
      title: "Shop Local, Deliver Green",
      description: "Support local businesses and eco-friendly EV deliveries",
    },
  ];

  const whyEcoPassBenefits = [
    {
      icon: Banknote,
      title: "Maximized Savings",
      description: "Save significantly on delivery fees",
    },
    {
      icon: Clock,
      title: "Total Convenience", 
      description: "Hassle-free, consistent deliveries",
    },
    {
      icon: Heart,
      title: "Support Local",
      description: "Empower neighborhood shops",
    },
    {
      icon: Leaf,
      title: "Go Green",
      description: "Directly support eco-friendly EV deliveries",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      avatar: "👩‍💼",
      rating: 5,
      plan: "Eco-Pass Pro",
      quote: "I save over ₹800 every month on deliveries alone! The convenience and sustainability make it a no-brainer.",
      savings: "₹800+ monthly",
      usage: "12 orders/month",
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi",
      avatar: "👨‍💼",
      rating: 5,
      plan: "Eco-Pass Lite",
      quote: "Perfect for my family's weekly shopping. The 10% discount adds up quickly, and I love the eco-friendly delivery.",
      savings: "₹350+ monthly",
      usage: "4 orders/month",
    },
    {
      name: "Anita Patel",
      location: "Bangalore",
      avatar: "👩‍💻",
      rating: 5,
      plan: "Eco-Pass Pro", 
      quote: "The priority slots are a game changer during busy periods. Never have to worry about surge pricing anymore!",
      savings: "₹1200+ monthly",
      usage: "18 orders/month",
    },
  ];

  const faqs = [
    {
      question: "How does the free trial work?",
      answer: "Your first month of Eco-Pass Pro is completely free with no obligations. Experience unlimited free deliveries, no surge pricing, and exclusive discounts. Cancel anytime during the trial with no charges.",
    },
    {
      question: "What happens after my free trial ends?",
      answer: "After your free month, you can choose to continue with Eco-Pass Pro at ₹249/month, downgrade to Eco-Pass Lite at ₹99/month, or cancel with no charges. You'll receive reminders before your trial expires.",
    },
    {
      question: "Which delivery zones are covered?",
      answer: "Eco-Pass covers all Near me delivery zones within your city. You can check zone coverage during signup or in the app's delivery settings.",
    },
    {
      question: "How do loyalty points work?",
      answer: "Eco-Pass Pro members earn double loyalty points on every order. Points can be redeemed for discounts, free deliveries, or donated to local green initiatives through our app.",
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes! You can cancel your Eco-Pass subscription anytime through the app or by contacting support. Free trial cancellations are immediate with no charges.",
    },
    {
      question: "How does Eco-Pass support green initiatives?",
      answer: "A portion of every Eco-Pass Pro subscription directly funds local environmental projects, EV charging infrastructure, and carbon offset programs in your community.",
    },
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const calculateSavings = () => {
    if (billingCycle === "quarterly") {
      const monthlyCost = 249 * 3;
      const savings = monthlyCost - 649;
      return { savings, percentage: Math.round((savings / monthlyCost) * 100) };
    } else if (billingCycle === "annually") {
      const monthlyCost = 249 * 12;
      const savings = monthlyCost - 2499;
      return { savings, percentage: Math.round((savings / monthlyCost) * 100) };
    }
    return { savings: 0, percentage: 0 };
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Badge variant="secondary" className="mb-4">
              Your Eco-Pass Awaits
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Shop Smarter, Live Greener:{" "}
              <span className="text-primary">Your Near me Eco-Pass</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Enjoy unlimited deliveries and exclusive savings with your{" "}
              <strong>first month FREE!</strong>
            </p>

            <Button 
              size="lg"
              onClick={() => document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" })}
            >
              Start Your Free Month
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Unlock a Smarter Way to Shop
            </h2>
            <p className="text-lg text-muted-foreground">
              Your path to sustainable, convenient shopping in just 3 simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {howItWorksSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="text-center"
              >
                <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="relative">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      {step.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Eco-Pass Plans Section - Static Horizontal Row */}
      <section id="plans" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Find Your Perfect Eco-Pass Plan
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Pick the plan that suits your shopping, all starting with a{" "}
              <strong>FREE month</strong>
            </p>

            {/* Billing Toggle for Pro Plan */}
            <div className="flex items-center justify-center space-x-4">
              <span className={`text-sm font-medium ${billingCycle === "monthly" ? "text-foreground" : "text-muted-foreground"}`}>
                Monthly
              </span>
              <Switch
                checked={billingCycle !== "monthly"}
                onCheckedChange={(checked) =>
                  setBillingCycle(checked ? "annually" : "monthly")
                }
              />
              <span className={`text-sm font-medium ${billingCycle !== "monthly" ? "text-foreground" : "text-muted-foreground"}`}>
                Annual
              </span>
              <Badge variant="secondary">Save up to 16%</Badge>
            </div>
          </motion.div>

          {/* Static Horizontal Row of Eco-Pass Plans */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mb-8">
            {subscriptionPlans.map((plan, index) => {
              const savings = calculateSavings();

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="h-full"
                >
                  <Card className={`h-full relative ${plan.popular ? "ring-2 ring-primary shadow-lg" : plan.isBestValue ? "ring-2 ring-purple-500 shadow-lg" : ""} ${plan.bgColor} ${plan.borderColor} border`}>
                    {/* Best Value Badge */}
                    {plan.isBestValue && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-purple-600 text-white">
                          <Crown className="w-3 h-3 mr-1" />
                          Best Value
                        </Badge>
                      </div>
                    )}

                    <CardHeader className="text-center pb-4">
                      <div className={`w-16 h-16 bg-${plan.color}-100 rounded-xl flex items-center justify-center mx-auto mb-4`}>
                        <plan.icon className={`w-8 h-8 text-${plan.color}-600`} />
                      </div>
                      
                      <CardTitle className="text-xl mb-2">{plan.name}</CardTitle>
                      <CardDescription className="text-sm mb-4">{plan.subtitle}</CardDescription>
                      <p className="text-sm text-muted-foreground">{plan.description}</p>
                    </CardHeader>

                    <CardContent className="pt-0">
                      {/* Pricing */}
                      <div className="text-center mb-6">
                        {plan.isFreeTier ? (
                          <>
                            <div className="text-3xl font-bold mb-1">FREE</div>
                            <div className="text-sm text-muted-foreground mb-2">for {plan.duration}</div>
                            <div className="text-xs text-muted-foreground">{plan.afterTrial}</div>
                          </>
                        ) : (
                          <>
                            <div className="text-3xl font-bold mb-1">
                              {formatPrice(plan.price)}
                            </div>
                            <div className="text-sm text-muted-foreground mb-2">
                              per {plan.duration}
                            </div>
                            {plan.id === "pro" && billingCycle !== "monthly" && (
                              <div className="text-xs text-green-600">
                                Save {formatPrice(savings.savings)} ({savings.percentage}%)
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      <Separator className="mb-4" />

                      {/* Features */}
                      <div className="space-y-2 mb-6">
                        {plan.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start text-sm">
                            <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTA Button */}
                      <Button
                        className="w-full"
                        variant={plan.buttonVariant as any}
                      >
                        {plan.isFreeTier
                          ? "Start Free Month"
                          : plan.id === "lite"
                            ? "Choose Lite"
                            : "Choose Pro"}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>

                      {plan.isFreeTier && (
                        <p className="text-xs text-center text-muted-foreground mt-2">
                          No credit card required to start
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Go Eco-Pass Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Smart Savings, Green Impact
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover why thousands of customers choose Eco-Pass for their daily needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyEcoPassBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      {benefit.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Loved by Thousands of Customers
            </h2>
            <p className="text-lg text-muted-foreground">
              See how Eco-Pass members are saving money and supporting sustainability
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    <blockquote className="text-muted-foreground italic mb-6">
                      "{testimonial.quote}"
                    </blockquote>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-lg mr-3">
                          {testimonial.avatar}
                        </div>
                        <div>
                          <div className="font-semibold">{testimonial.name}</div>
                          <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="text-xs mb-2 block">
                          {testimonial.plan}
                        </Badge>
                        <div className="text-sm font-semibold text-green-600">
                          {testimonial.savings}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Eco-Pass FAQs
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about your free trial and subscription
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border rounded-lg px-6 bg-background"
              >
                <AccordionTrigger className="text-left hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Experience Near me Differently?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of happy customers enjoying free deliveries and sustainable shopping
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                asChild
              >
                <Link to="/customer-signup">
                  Get Your Eco-Pass Now!
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <HelpCircle className="w-5 h-5 mr-2" />
                Visit Our Help Center
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center space-x-6 text-sm opacity-80">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <span>+91 800-000-0000</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                <span>support@nearme.com</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default EcoPass;

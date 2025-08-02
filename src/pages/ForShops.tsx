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
  Store,
  TrendingUp,
  Users,
  Award,
  CheckCircle,
  Star,
  BarChart3,
  Shield,
  Leaf,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Crown,
  Zap,
  Target,
  Heart,
  Calculator,
  Clock,
  DollarSign,
  Eye,
  Truck,
  Sparkles,
  MessageCircle,
  TrendingDown,
  Gift,
} from "lucide-react";

const ForShops = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const subscriptionTiers = [
    {
      id: "free-starter",
      name: "Free Starter",
      subtitle: "No Credit Card Required",
      description: "Risk-free trial with limited freebies",
      monthlyPrice: 0,
      annualPrice: 0,
      commission: "20% after free orders",
      guaranteedOrders: "5 free orders",
      popular: false,
      credit: null,
      isFreeTier: true,
      features: [
        "Basic Digital Storefront & App Listing",
        "5 Free Orders (Commission-Free)",
        "Basic Analytics Dashboard Access",
        "Standard Email Support",
      ],
      icon: Heart,
      color: "green",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      buttonVariant: "default",
    },
    {
      id: "introductory",
      name: "Local Connect",
      subtitle: "Introductory",
      description: "Ideal for new paid partners",
      monthlyPrice: 999,
      annualPrice: 9999,
      commission: "15-20%",
      guaranteedOrders: "Getting Started",
      popular: false,
      credit: null,
      features: [
        "Basic Shop Dashboard",
        "Standard App Listing", 
        "Customer Support Access",
        "Payment Processing",
      ],
      icon: Store,
      color: "blue",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      buttonVariant: "outline",
    },
    {
      id: "catalyst",
      name: "Community Catalyst",
      subtitle: "Guaranteed Growth",
      description: "Guaranteed growth for established shops",
      monthlyPrice: 2999,
      annualPrice: 32999,
      commission: "12%",
      guaranteedOrders: "50+ per month",
      popular: false,
      credit: "₹50 per missing order",
      features: [
        "Guaranteed 50 orders/month",
        "Enhanced Visibility in Search",
        "12% Commission Rate",
        "Basic Analytics Access",
      ],
      icon: TrendingUp,
      color: "green",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      buttonVariant: "outline",
    },
    {
      id: "hero",
      name: "Hyperlocal Hero",
      subtitle: "Most Popular",
      description: "Accelerated growth & priority",
      monthlyPrice: 5999,
      annualPrice: 64999,
      commission: "10%",
      guaranteedOrders: "120+ per month",
      popular: true,
      credit: "₹45 per missing order",
      features: [
        "Guaranteed 120 orders/month",
        "Priority Listing & Features",
        "10% Commission Rate",
        "Advanced Analytics Suite",
      ],
      icon: Zap,
      color: "orange",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      buttonVariant: "default",
    },
    {
      id: "gold",
      name: "Green Gold Partner",
      subtitle: "Elite Partnership",
      description: "Exclusive partnership for top performers",
      monthlyPrice: 9999,
      annualPrice: 109999,
      commission: "8% (Negotiable)",
      guaranteedOrders: "250+ per month",
      popular: false,
      credit: "₹40 per missing order",
      features: [
        "Guaranteed 250+ orders/month (Custom)",
        "Homepage & Curated List Features",
        "8% Commission (Negotiable)",
        "Dedicated Account Manager",
      ],
      icon: Crown,
      color: "purple",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      buttonVariant: "secondary",
    },
  ];

  const valuePropositions = [
    {
      icon: Eye,
      title: "Expand Your Reach",
      description: "Connect with a hyperlocal customer base within 500m",
    },
    {
      icon: Truck,
      title: "Effortless Logistics",
      description: "Leverage our Eco-EV fleet for timely deliveries",
    },
    {
      icon: Target,
      title: "Predictable Growth",
      description: "Guaranteed orders for stability",
    },
    {
      icon: BarChart3,
      title: "Simple Management",
      description: "Intuitive dashboard & analytics",
    },
    {
      icon: Leaf,
      title: "Sustainable Partnership",
      description: "Join the green movement",
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      business: "Kumar General Store",
      location: "Mumbai",
      rating: 5,
      quote: "Near me transformed my local business. From 20 orders per day to over 100! The guaranteed order system gives me confidence to plan ahead.",
      tier: "Hyperlocal Hero",
      growth: "+400% orders",
      avatar: "👨‍💼",
    },
    {
      name: "Priya Sharma", 
      business: "Fresh Fruits & Veggies",
      location: "Delhi",
      rating: 5,
      quote: "The sustainable delivery approach aligns perfectly with my values. My customers love the eco-friendly service.",
      tier: "Community Catalyst",
      growth: "+250% customers",
      avatar: "👩‍💼",
    },
    {
      name: "Arjun Patel",
      business: "Patel's Electronics",
      location: "Pune", 
      rating: 5,
      quote: "Being a Green Gold Partner has been incredible. The dedicated support and premium placement have boosted my revenue by 500%.",
      tier: "Green Gold Partner",
      growth: "+500% revenue",
      avatar: "👨‍💻",
    },
  ];

  const faqs = [
    {
      question: "How does the Free Starter tier work?",
      answer: "The Free Starter tier gives you 5 completely commission-free and delivery-fee free orders to experience our platform. You get a basic digital storefront, app listing, basic analytics, and standard email support - all at no cost. After the 5 free orders, a 20% commission applies to subsequent orders.",
    },
    {
      question: "How do order guarantees work?",
      answer: "We guarantee a minimum number of orders per month based on your tier. If we don't meet this guarantee, we provide credits (₹40-50 per missing order) applied to your next month's subscription fee.",
    },
    {
      question: "What happens after I use my 5 free orders?",
      answer: "After using your 5 free orders, you can continue on the Free Starter tier with a 20% commission, or upgrade to any of our paid plans for lower commission rates and additional features. You can upgrade anytime with no commitment.",
    },
    {
      question: "How does sustainable delivery work?",
      answer: "All deliveries are made using electric vehicles (EVs), reducing carbon footprint. This appeals to environmentally conscious customers and supports your brand's sustainability goals.",
    },
    {
      question: "Can I change my subscription tier?",
      answer: "Yes, you can upgrade your tier at any time. Downgrades are processed at the end of your current billing cycle. Green Gold Partner tier requires an invitation based on performance.",
    },
    {
      question: "How are commissions calculated?",
      answer: "Commission percentages are applied to each completed order value. Free Starter has 20% commission after 5 free orders, Local Connect has 15-20%, higher tiers have lower commission rates, and Green Gold Partners can negotiate custom rates based on volume.",
    },
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const calculateSavings = (monthly: number, annual: number) => {
    const monthlyCost = monthly * 12;
    const savings = monthlyCost - annual;
    const percentage = Math.round((savings / monthlyCost) * 100);
    return { savings, percentage };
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
              Partnership Opportunities
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Grow Your Local Business with{" "}
              <span className="text-primary">Near me</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Partner with us for guaranteed growth, eco-friendly delivery, and a thriving local presence
            </p>

            <Button 
              size="lg"
              onClick={() => document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Partnership Plans
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Value Proposition Section */}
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
              How Near me Empowers Your Business
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of successful shop owners who have transformed their business
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {valuePropositions.map((prop, index) => (
              <motion.div
                key={prop.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <Card className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <prop.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">{prop.title}</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      {prop.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Tiers Section - Static Horizontal Row */}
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
              Partnership Tiers Designed for You
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Select the plan that best fits your business goals, from free trials to guaranteed growth
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4">
              <span className={`text-sm font-medium ${!isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
                Monthly
              </span>
              <Switch
                checked={isAnnual}
                onCheckedChange={setIsAnnual}
              />
              <span className={`text-sm font-medium ${isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
                Annual
              </span>
              <Badge variant="secondary">Save up to 17%</Badge>
            </div>
          </motion.div>

          {/* Static Horizontal Row of Partnership Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
            {subscriptionTiers.map((tier, index) => {
              const savings = calculateSavings(tier.monthlyPrice, tier.annualPrice);
              const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;

              return (
                <motion.div
                  key={tier.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="h-full"
                >
                  <Card className={`h-full relative ${tier.popular ? "ring-2 ring-primary shadow-lg" : ""} ${tier.bgColor} ${tier.borderColor} border`}>
                    {/* Popular Badge */}
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-primary text-primary-foreground">
                          <Sparkles className="w-3 h-3 mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}

                    <CardHeader className="text-center pb-4">
                      <div className={`w-16 h-16 bg-${tier.color}-100 rounded-xl flex items-center justify-center mx-auto mb-4`}>
                        <tier.icon className={`w-8 h-8 text-${tier.color}-600`} />
                      </div>
                      
                      <CardTitle className="text-xl mb-2">{tier.name}</CardTitle>
                      <CardDescription className="text-sm mb-4">{tier.subtitle}</CardDescription>
                      <p className="text-sm text-muted-foreground">{tier.description}</p>
                    </CardHeader>

                    <CardContent className="pt-0">
                      {/* Pricing */}
                      <div className="text-center mb-6">
                        {tier.isFreeTier ? (
                          <>
                            <div className="text-3xl font-bold mb-1">FREE</div>
                            <div className="text-sm text-muted-foreground">No Credit Card Required</div>
                          </>
                        ) : (
                          <>
                            <div className="text-3xl font-bold mb-1">
                              {formatPrice(price)}
                            </div>
                            <div className="text-sm text-muted-foreground mb-2">
                              per {isAnnual ? "year" : "month"}
                            </div>
                            {isAnnual && savings.percentage > 0 && (
                              <div className="text-xs text-green-600">
                                Save {formatPrice(savings.savings)} ({savings.percentage}%)
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      {/* Key Metrics */}
                      <div className="space-y-2 mb-6 p-3 bg-background rounded-lg">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Commission:</span>
                          <span className="font-medium">{tier.commission}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Orders:</span>
                          <span className="font-medium">{tier.guaranteedOrders}</span>
                        </div>
                        {tier.credit && (
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Credit:</span>
                            <span className="font-medium text-green-600">{tier.credit}</span>
                          </div>
                        )}
                      </div>

                      <Separator className="mb-4" />

                      {/* Features */}
                      <div className="space-y-2 mb-6">
                        {tier.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start text-sm">
                            <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Commission Note */}
                      {tier.isFreeTier && (
                        <p className="text-xs text-muted-foreground mb-4 text-center">
                          20% commission applies after 5 free orders
                        </p>
                      )}

                      {/* CTA Button */}
                      <Button
                        className="w-full"
                        variant={tier.buttonVariant as any}
                      >
                        {tier.isFreeTier
                          ? "Start Free Now"
                          : tier.id === "gold"
                            ? "Contact Sales"
                            : tier.popular
                              ? "Get Started"
                              : "Choose Plan"}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>

                      {tier.id === "gold" && (
                        <p className="text-xs text-center text-muted-foreground mt-2">
                          Invite-only tier for qualified partners
                        </p>
                      )}
                      {tier.isFreeTier && (
                        <p className="text-xs text-center text-muted-foreground mt-2">
                          Upgrade anytime • No commitment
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

      {/* Success Stories / Testimonials */}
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
              Success Stories from Our Partners
            </h2>
            <p className="text-lg text-muted-foreground">
              See how Near me has transformed local businesses across India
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
                          <div className="text-sm text-muted-foreground">{testimonial.business}</div>
                          <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="text-xs mb-2 block">
                          {testimonial.tier}
                        </Badge>
                        <div className="text-sm font-semibold text-green-600">
                          {testimonial.growth}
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
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about partnering with Near me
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
              Ready to Grow Your Business?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of successful shop owners on the Near me platform
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                asChild
              >
                <Link to="/shop-owner-signup">
                  Join Near me Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Contact Partnership Team
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center space-x-6 text-sm opacity-80">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <span>+91 800-000-0000</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                <span>partners@nearme.com</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ForShops;

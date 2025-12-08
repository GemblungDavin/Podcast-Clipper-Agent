"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 29,
    description: "Perfect for getting started",
    features: [
      "30 clips per month",
      "Up to 1 hour videos",
      "3 social platforms",
      "Basic caption styles",
      "Email support",
    ],
    popular: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 49,
    description: "For serious content creators",
    features: [
      "Unlimited clips",
      "Up to 2 hour videos",
      "All social platforms",
      "Advanced caption styles",
      "Priority processing",
      "Priority support",
      "Custom branding",
    ],
    popular: true,
  },
];

export function PricingSection() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-16">
        <Badge variant="secondary" className="mb-4">Pricing</Badge>
        <h2 className="text-5xl font-bold mb-4 font-heading">Simple, Transparent Pricing</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Start with 3 free clips. No credit card required.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={`relative transition-all duration-300 ${
              plan.popular
                ? "border-primary shadow-2xl shadow-primary/20 scale-[1.02]"
                : "hover:border-primary/50"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="default" className="bg-primary text-white font-bold px-4 py-1">
                  <Sparkles className="w-3 h-3 mr-2" />
                  Most Popular
                </Badge>
              </div>
            )}
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-3xl font-heading tracking-wide">{plan.name}</CardTitle>
              <CardDescription className="text-base">{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="text-center">
                <span className="text-6xl font-bold font-heading">${plan.price}</span>
                <span className="text-muted-foreground ml-2">/month</span>
              </div>
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-green-500" />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/signup?plan=${plan.id}`} className="block pt-4">
                <Button
                  variant={plan.popular ? "gradient" : "outline"}
                  className="w-full rounded-full"
                  size="lg"
                >
                  Get Started
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="text-center text-muted-foreground mt-12 text-sm">
        All plans include a 7-day money-back guarantee
      </p>
    </div>
  );
}

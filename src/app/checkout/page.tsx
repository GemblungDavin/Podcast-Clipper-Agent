"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle } from "lucide-react";
import { useSupabase } from "@/components/providers/supabase-provider";
import { useToast } from "@/components/ui/use-toast";

export default function CheckoutPage() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan");
  const { user } = useSupabase();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) {
      router.push(`/login?redirect=/checkout?plan=${plan}`);
      return;
    }

    if (!plan || !["starter", "pro"].includes(plan)) {
      router.push("/dashboard");
      return;
    }

    // Redirect to Stripe checkout
    const createCheckout = async () => {
      try {
        const response = await fetch("/api/stripe/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ planId: plan }),
        });

        const data = await response.json();

        if (data.url) {
          window.location.href = data.url;
        } else {
          throw new Error(data.error || "Failed to create checkout");
        }
      } catch (error: any) {
        toast({
          title: "Error",
          description: error.message || "Failed to create checkout session",
          variant: "destructive",
        });
        setLoading(false);
      }
    };

    createCheckout();
  }, [user, plan, router, toast]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Redirecting to Checkout</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          {loading ? (
            <>
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-muted-foreground">
                Setting up your subscription...
              </p>
            </>
          ) : (
            <>
              <p className="text-muted-foreground">
                Something went wrong. Please try again.
              </p>
              <Button onClick={() => router.push("/dashboard")}>
                Back to Dashboard
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

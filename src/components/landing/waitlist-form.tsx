"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, CheckCircle } from "lucide-react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) throw new Error("Failed to join waitlist");

      setSuccess(true);
      toast({
        title: "You're on the list!",
        description: "We'll notify you when we launch new features.",
      });
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 py-4">
        <CheckCircle className="w-12 h-12 text-green-500" />
        <p className="text-lg font-medium">You&apos;re on the list!</p>
        <p className="text-muted-foreground text-sm">Check your email for confirmation.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 bg-white/5 border-white/10 text-lg h-12 rounded-full px-6"
        required
      />
      <Button type="submit" variant="gradient" size="lg" disabled={loading} className="rounded-full h-12 px-8 font-bold">
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          "Join Waitlist"
        )}
      </Button>
    </form>
  );
}

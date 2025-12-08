"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { useSupabase } from "@/components/providers/supabase-provider";
import { Loader2, Copy, Check, CreditCard, Sparkles } from "lucide-react";
import type { Profile } from "@/types";

const BRAND_COLORS = [
  "#9333ea", // Purple (default)
  "#ec4899", // Pink
  "#3b82f6", // Blue
  "#10b981", // Green
  "#f59e0b", // Amber
  "#ef4444", // Red
  "#8b5cf6", // Violet
  "#06b6d4", // Cyan
];

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fullName, setFullName] = useState("");
  const [brandColor, setBrandColor] = useState("#9333ea");
  const [copied, setCopied] = useState(false);
  const { supabase, user } = useSupabase();
  const { toast } = useToast();

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();
      
      if (data) {
        setProfile(data);
        setFullName(data.full_name || "");
        setBrandColor(data.brand_color || "#9333ea");
      }
      setLoading(false);
    };

    fetchProfile();
  }, [supabase, user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        brand_color: brandColor,
      })
      .eq("id", user.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to save settings",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Saved",
        description: "Your settings have been updated",
      });
    }
    
    setSaving(false);
  };

  const copyReferralLink = () => {
    if (!profile?.referral_code) return;
    const link = `${window.location.origin}/signup?ref=${profile.referral_code}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Your personal information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={user?.email || ""} disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
            />
          </div>
          <Button onClick={handleSave} disabled={saving}>
            {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Save Changes
          </Button>
        </CardContent>
      </Card>

      {/* Brand Color */}
      <Card>
        <CardHeader>
          <CardTitle>Brand Color</CardTitle>
          <CardDescription>
            Choose a color for your clip captions and branding
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3 flex-wrap">
            {BRAND_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => setBrandColor(color)}
                className={`w-10 h-10 rounded-full transition-transform ${
                  brandColor === color ? "ring-2 ring-offset-2 ring-offset-background ring-primary scale-110" : ""
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-lg"
              style={{ backgroundColor: brandColor }}
            />
            <Input
              value={brandColor}
              onChange={(e) => setBrandColor(e.target.value)}
              className="w-32"
            />
          </div>
        </CardContent>
      </Card>

      {/* Subscription */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                Subscription
                <Badge variant={profile?.subscription_tier === "pro" ? "default" : "secondary"}>
                  {profile?.subscription_tier || "free"}
                </Badge>
              </CardTitle>
              <CardDescription>Manage your subscription plan</CardDescription>
            </div>
            {profile?.subscription_tier !== "pro" && (
              <Button variant="gradient" asChild>
                <a href="/dashboard/settings/billing">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Upgrade
                </a>
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between py-2">
            <span className="text-muted-foreground">Clips Remaining</span>
            <span className="font-medium">
              {profile?.clips_remaining === -1 ? "Unlimited" : profile?.clips_remaining || 3}
            </span>
          </div>
          <Separator className="my-2" />
          <div className="flex items-center justify-between py-2">
            <span className="text-muted-foreground">Status</span>
            <Badge variant={profile?.subscription_status === "active" ? "success" : "secondary"}>
              {profile?.subscription_status || "Free Plan"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Referral */}
      <Card>
        <CardHeader>
          <CardTitle>Referral Program</CardTitle>
          <CardDescription>
            Earn 7 days free for each friend who signs up
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={`${typeof window !== "undefined" ? window.location.origin : ""}/signup?ref=${profile?.referral_code || ""}`}
              readOnly
            />
            <Button variant="outline" onClick={copyReferralLink}>
              {copied ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Share your unique link and earn 7 days of free Pro access for each referral
          </p>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible actions for your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive">Delete Account</Button>
        </CardContent>
      </Card>
    </div>
  );
}

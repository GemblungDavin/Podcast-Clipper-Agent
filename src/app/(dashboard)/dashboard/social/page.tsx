"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { useSupabase } from "@/components/providers/supabase-provider";
import { Check, ExternalLink, Loader2, Unlink } from "lucide-react";
import { FaTiktok, FaYoutube, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { SocialConnection } from "@/types";

const platforms = [
  {
    id: "tiktok",
    name: "TikTok",
    icon: FaTiktok,
    color: "bg-black",
    description: "Post clips directly to TikTok",
  },
  {
    id: "youtube",
    name: "YouTube Shorts",
    icon: FaYoutube,
    color: "bg-red-600",
    description: "Upload to YouTube Shorts",
  },
  {
    id: "instagram",
    name: "Instagram Reels",
    icon: FaInstagram,
    color: "bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500",
    description: "Share to Instagram Reels",
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    icon: FaXTwitter,
    color: "bg-black",
    description: "Post video clips to X",
  },
];

export default function SocialPage() {
  const [connections, setConnections] = useState<SocialConnection[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState<string | null>(null);
  const { supabase, user } = useSupabase();
  const { toast } = useToast();

  useEffect(() => {
    const fetchConnections = async () => {
      if (!user) return;
      
      const { data } = await supabase
        .from("social_connections")
        .select("*")
        .eq("user_id", user.id);
      
      if (data) {
        setConnections(data);
      }
      setLoading(false);
    };

    fetchConnections();
  }, [supabase, user]);

  const handleConnect = async (platformId: string) => {
    setConnecting(platformId);
    
    // In production, this would redirect to OAuth flow
    // For MVP, we'll simulate the connection
    toast({
      title: "OAuth Coming Soon",
      description: `${platformId} integration will be available in the full release.`,
    });
    
    setConnecting(null);
  };

  const handleDisconnect = async (connectionId: string) => {
    const { error } = await supabase
      .from("social_connections")
      .delete()
      .eq("id", connectionId);
    
    if (!error) {
      setConnections(connections.filter((c) => c.id !== connectionId));
      toast({
        title: "Disconnected",
        description: "Social account has been disconnected.",
      });
    }
  };

  const getConnection = (platformId: string) => {
    return connections.find((c) => c.platform === platformId);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Social Accounts</h1>
        <p className="text-muted-foreground">
          Connect your social media accounts to post clips with one click
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {platforms.map((platform) => {
          const connection = getConnection(platform.id);
          const isConnected = !!connection;
          const Icon = platform.icon;

          return (
            <Card key={platform.id} className={isConnected ? "border-green-500/50" : ""}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg ${platform.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      {platform.name}
                      {isConnected && (
                        <Badge variant="success" className="ml-2">
                          <Check className="w-3 h-3 mr-1" />
                          Connected
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription>{platform.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {isConnected ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{connection.account_name || "Connected Account"}</p>
                      <p className="text-sm text-muted-foreground">
                        Connected on {new Date(connection.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDisconnect(connection.id)}
                    >
                      <Unlink className="w-4 h-4 mr-2" />
                      Disconnect
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={() => handleConnect(platform.id)}
                    disabled={connecting === platform.id}
                    className="w-full"
                  >
                    {connecting === platform.id ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <ExternalLink className="w-4 h-4 mr-2" />
                    )}
                    Connect {platform.name}
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>About Social Integrations</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert">
          <p className="text-muted-foreground">
            Connect your social accounts to enable one-click posting of your generated clips.
            Each platform requires OAuth authorization to post on your behalf.
          </p>
          <ul className="text-muted-foreground mt-4 space-y-2">
            <li>TikTok: Requires TikTok for Developers app approval</li>
            <li>YouTube: Uses YouTube Data API v3</li>
            <li>Instagram: Requires Facebook Business account</li>
            <li>X (Twitter): Uses Twitter API v2</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

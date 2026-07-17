'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import { Loader2, Award, Crown, Star, Rocket, Heart, FileText, Bookmark, MessageCircle } from 'lucide-react';

interface BadgeData {
  id: string;
  name: string;
  display_name: string;
  description: string | null;
  icon: string;
  color: string;
  tier: string;
}

interface UserBadgeData {
  id: string;
  badge_id: string;
  earned_at: string;
  badges: BadgeData;
}

interface UserBadgesProps {
  profileId: string;
  limit?: number;
  showAll?: boolean;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  award: Award,
  crown: Crown,
  star: Star,
  rocket: Rocket,
  heart: Heart,
  'file-plus': FileText,
  'folder-open': Award,
  bookmark: Bookmark,
  'message-circle': MessageCircle,
  'badge-check': Award,
  'trending-up': Award,
  'library': Bookmark,
};

const tierColors: Record<string, string> = {
  bronze: 'from-amber-600 to-amber-700',
  silver: 'from-gray-400 to-gray-500',
  gold: 'from-yellow-400 to-yellow-500',
  platinum: 'from-cyan-400 to-cyan-500',
};

export function UserBadges({ profileId, limit = 6, showAll = false }: UserBadgesProps) {
  const [badges, setBadges] = useState<UserBadgeData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadBadges();
  }, [profileId]);

  const loadBadges = async () => {
    const { data } = await supabase
      .from('user_badges')
      .select(`
        id,
        badge_id,
        earned_at,
        badges (
          id,
          name,
          display_name,
          description,
          icon,
          color,
          tier
        )
      `)
      .eq('user_id', profileId)
      .order('earned_at', { ascending: false });

    if (data) {
      setBadges(data as unknown as UserBadgeData[]);
    }

    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-4">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (badges.length === 0) {
    return (
      <div className="text-center py-4 text-muted-foreground text-sm">
        No badges earned yet
      </div>
    );
  }

  const displayBadges = showAll ? badges : badges.slice(0, limit);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {displayBadges.map((userBadge) => {
        const badge = userBadge.badges;
        const IconComponent = iconMap[badge.icon] || Award;
        const tierGradient = tierColors[badge.tier] || tierColors.bronze;

        return (
          <div
            key={userBadge.id}
            className="group relative"
          >
            <div className={`p-3 rounded-lg bg-gradient-to-br ${tierGradient} text-white`}>
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded bg-white/20">
                  <IconComponent className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{badge.display_name}</p>
                  <p className="text-xs opacity-80 capitalize">{badge.tier}</p>
                </div>
              </div>
            </div>

            {/* Tooltip on hover */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              <div className="bg-popover text-popover-foreground rounded-lg shadow-lg px-3 py-2 text-sm max-w-xs">
                {badge.description && (
                  <p>{badge.description}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Earned {new Date(userBadge.earned_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function BadgeList() {
  const [allBadges, setAllBadges] = useState<BadgeData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAllBadges();
  }, []);

  const loadAllBadges = async () => {
    const { data } = await supabase
      .from('badges')
      .select('*')
      .order('tier', { ascending: true });

    if (data) {
      setAllBadges(data);
    }

    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const tierOrder = ['bronze', 'silver', 'gold', 'platinum'];
  const groupedBadges = allBadges.reduce((acc, badge) => {
    if (!acc[badge.tier]) acc[badge.tier] = [];
    acc[badge.tier].push(badge);
    return acc;
  }, {} as Record<string, BadgeData[]>);

  return (
    <div className="space-y-6">
      {tierOrder.map((tier) => {
        const badges = groupedBadges[tier];
        if (!badges || badges.length === 0) return null;

        return (
          <div key={tier}>
            <h4 className="font-semibold capitalize mb-3 flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${tierColors[tier]}`} />
              {tier} Badges
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {badges.map((badge) => {
                const IconComponent = iconMap[badge.icon] || Award;
                return (
                  <Card key={badge.id}>
                    <CardContent className="py-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${tierColors[tier]} text-white`}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{badge.display_name}</p>
                          {badge.description && (
                            <p className="text-sm text-muted-foreground">{badge.description}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

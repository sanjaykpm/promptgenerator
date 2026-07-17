'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/use-auth';
import { UserPlus, UserCheck, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface FollowButtonProps {
  targetUserId: string;
  targetProfileId: string;
  onFollowChange?: (following: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline' | 'ghost';
}

export function FollowButton({
  targetUserId,
  targetProfileId,
  onFollowChange,
  size = 'sm',
  variant = 'outline',
}: FollowButtonProps) {
  const { user } = useAuth();
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      checkFollowStatus();
    }
  }, [user, targetProfileId]);

  const checkFollowStatus = async () => {
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user!.id)
      .maybeSingle();

    if (!userProfile) return;

    const { data } = await supabase
      .from('follows')
      .select('follower_id')
      .eq('follower_id', userProfile.id)
      .eq('following_id', targetProfileId)
      .maybeSingle();

    setIsFollowing(!!data);
  };

  const handleFollow = async () => {
    if (!user) {
      toast.error('Please sign in to follow users');
      return;
    }

    setIsLoading(true);

    const { data: userProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!userProfile) {
      setIsLoading(false);
      return;
    }

    if (isFollowing) {
      const { error } = await supabase
        .from('follows')
        .delete()
        .eq('follower_id', userProfile.id)
        .eq('following_id', targetProfileId);

      if (!error) {
        setIsFollowing(false);
        onFollowChange?.(false);
        toast.success('Unfollowed');
      }
    } else {
      const { error } = await supabase
        .from('follows')
        .insert({
          follower_id: userProfile.id,
          following_id: targetProfileId,
        });

      if (!error) {
        setIsFollowing(true);
        onFollowChange?.(true);
        toast.success('Following');
      }
    }

    setIsLoading(false);
  };

  // Don't show follow button for own profile
  if (user?.id === targetUserId) return null;

  const sizeClasses = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-9 px-4 text-sm',
    lg: 'h-10 px-6 text-base',
  };

  return (
    <Button
      variant={isFollowing ? 'default' : variant}
      size="sm"
      className={sizeClasses[size]}
      onClick={handleFollow}
      disabled={isLoading}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isFollowing ? (
        <>
          <UserCheck className="h-4 w-4 mr-1" />
          Following
        </>
      ) : (
        <>
          <UserPlus className="h-4 w-4 mr-1" />
          Follow
        </>
      )}
    </Button>
  );
}

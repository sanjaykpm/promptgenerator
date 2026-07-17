'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/use-auth';
import { Heart, Bookmark, Star, Copy, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface PromptActionsProps {
  promptId: string;
  likeCount: number;
  saveCount: number;
  ratingAvg: number;
  showRating?: boolean;
  size?: 'sm' | 'md';
  onLikeChange?: (liked: boolean, count: number) => void;
  onSaveChange?: (saved: boolean, count: number) => void;
}

export function PromptActions({
  promptId,
  likeCount: initialLikeCount,
  saveCount: initialSaveCount,
  ratingAvg,
  showRating = true,
  size = 'sm',
  onLikeChange,
  onSaveChange,
}: PromptActionsProps) {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [saveCount, setSaveCount] = useState(initialSaveCount);
  const [userRating, setUserRating] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (user) {
      loadUserInteractions();
    }
  }, [user, promptId]);

  const loadUserInteractions = async () => {
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user!.id)
      .maybeSingle();

    if (!userProfile) return;

    // Check if liked
    const { data: likeData } = await supabase
      .from('prompt_likes')
      .select('user_id')
      .eq('prompt_id', promptId)
      .eq('user_id', userProfile.id)
      .maybeSingle();
    setIsLiked(!!likeData);

    // Check if saved
    const { data: saveData } = await supabase
      .from('saved_prompts')
      .select('id')
      .eq('prompt_id', promptId)
      .eq('user_id', userProfile.id)
      .maybeSingle();
    setIsSaved(!!saveData);

    // Get user rating
    const { data: ratingData } = await supabase
      .from('ratings')
      .select('rating')
      .eq('prompt_id', promptId)
      .eq('user_id', userProfile.id)
      .maybeSingle();
    setUserRating(ratingData?.rating || null);
  };

  const handleLike = async () => {
    if (!user) {
      toast.error('Please sign in to like prompts');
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

    if (isLiked) {
      const { error } = await supabase
        .from('prompt_likes')
        .delete()
        .eq('prompt_id', promptId)
        .eq('user_id', userProfile.id);

      if (!error) {
        const newCount = Math.max(0, likeCount - 1);
        setLikeCount(newCount);
        setIsLiked(false);
        onLikeChange?.(false, newCount);
        toast.success('Like removed');
      }
    } else {
      const { error } = await supabase
        .from('prompt_likes')
        .insert({ prompt_id: promptId, user_id: userProfile.id });

      if (!error) {
        const newCount = likeCount + 1;
        setLikeCount(newCount);
        setIsLiked(true);
        onLikeChange?.(true, newCount);
        toast.success('Liked');
      }
    }

    setIsLoading(false);
  };

  const handleSave = async () => {
    if (!user) {
      toast.error('Please sign in to save prompts');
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

    if (isSaved) {
      const { error } = await supabase
        .from('saved_prompts')
        .delete()
        .eq('prompt_id', promptId)
        .eq('user_id', userProfile.id);

      if (!error) {
        const newCount = Math.max(0, saveCount - 1);
        setSaveCount(newCount);
        setIsSaved(false);
        onSaveChange?.(false, newCount);
        toast.success('Removed from saved');
      }
    } else {
      const { error } = await supabase
        .from('saved_prompts')
        .insert({ prompt_id: promptId, user_id: userProfile.id });

      if (!error) {
        const newCount = saveCount + 1;
        setSaveCount(newCount);
        setIsSaved(true);
        onSaveChange?.(true, newCount);
        toast.success('Saved to collection');
      }
    }

    setIsLoading(false);
  };

  const handleRating = async (rating: number) => {
    if (!user) {
      toast.error('Please sign in to rate prompts');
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

    const { error } = await supabase
      .from('ratings')
      .upsert(
        { prompt_id: promptId, user_id: userProfile.id, rating },
        { onConflict: 'user_id,prompt_id' }
      );

    if (!error) {
      setUserRating(rating);
      toast.success('Rating submitted');
    }

    setIsLoading(false);
  };

  const handleCopy = async () => {
    const { data } = await supabase
      .from('prompts')
      .select('content')
      .eq('id', promptId)
      .maybeSingle();

    if (data?.content) {
      await navigator.clipboard.writeText(data.content);
      setCopied(true);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const buttonSize = size === 'sm' ? 'h-7 px-2 text-xs' : 'h-9 px-3 text-sm';
  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <div className="flex items-center gap-2">
      <Button
        variant={isLiked ? 'default' : 'ghost'}
        size="sm"
        className={buttonSize}
        onClick={handleLike}
        disabled={isLoading}
      >
        <Heart className={`${iconSize} ${isLiked ? 'fill-current' : ''}`} />
        <span className="ml-1">{likeCount}</span>
      </Button>

      <Button
        variant={isSaved ? 'default' : 'ghost'}
        size="sm"
        className={buttonSize}
        onClick={handleSave}
        disabled={isLoading}
      >
        <Bookmark className={`${iconSize} ${isSaved ? 'fill-current' : ''}`} />
        <span className="ml-1">{saveCount}</span>
      </Button>

      {showRating && (
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleRating(star)}
              disabled={isLoading}
              className={`${size === 'sm' ? 'p-0.5' : 'p-1'} rounded hover:bg-muted transition-colors`}
            >
              <Star
                className={`${iconSize} ${
                  (userRating || ratingAvg) >= star
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-muted-foreground'
                }`}
              />
            </button>
          ))}
        </div>
      )}

      <Button
        variant="ghost"
        size="sm"
        className={buttonSize}
        onClick={handleCopy}
      >
        {copied ? (
          <Check className={iconSize} />
        ) : (
          <Copy className={iconSize} />
        )}
      </Button>
    </div>
  );
}

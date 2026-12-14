"use client";

import { useCallback, useEffect, useState } from "react";

import type {
  CommunityFeedItem,
  MemberSummary,
} from "@/platform/data/contracts";
import { useM4FData } from "@/platform/data/provider-context";
import { useIdentityWorkflows, useCommunityWorkflows } from "@/platform/application/workflow-contexts";
import {
  canViewProfile,
  publicProfileFields,
} from "../domain/profile-privacy";

export function usePublicMemberProfile(memberId: string) {
  const { community, identity } = useM4FData();
  const { principal, memberProfiles } = useIdentityWorkflows();
  const { contentVisibility, communityInteractions, memberFollows } = useCommunityWorkflows();
  const [posts, setPosts] = useState<CommunityFeedItem[]>([]);
  const [member, setMember] = useState<MemberSummary | null>(null);
  const [profileDetails, setProfileDetails] = useState<{
    bio?: string;
    playerId?: string;
    rank?: string;
  }>({});
  const [following, setFollowing] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    let active = true;

    setLoadError(false);
    setMember(null);
    setProfileDetails({});
    setFollowing([]);
    setLoading(true);

    Promise.all([community.feed(), identity.directory()])
      .then(([feed, directory]) => {
        if (!active) return;

        const hidden = new Set(contentVisibility.hiddenContentIds());
        const allPosts = [...communityInteractions.ownPosts(), ...feed].filter(
          (post) => !hidden.has(post.id),
        );
        setPosts(allPosts.filter((post) => post.author.id === memberId));

        const author = allPosts.find((post) => post.author.id === memberId)?.author;
        const directoryMember = directory.find((item) => item.id === memberId);
        const publicData = memberProfiles.publicProfile(memberId);
        const privacy = memberProfiles.privacy(
          memberId,
          publicData?.privacy ?? null,
        );

        if (canViewProfile(privacy, principal.memberId, memberId)) {
          if (author || publicData?.displayName || directoryMember) {
            setMember({
              id: memberId,
              displayName:
                publicData?.displayName ||
                author?.displayName ||
                directoryMember?.displayName ||
                "لاعب M4F",
              handle: author?.handle || directoryMember?.handle || "@player",
              avatarInitials:
                author?.avatarInitials ||
                directoryMember?.avatarInitials ||
                (publicData?.displayName || "م").slice(0, 1),
              membershipLabel:
                author?.membershipLabel ||
                directoryMember?.membershipLabel ||
                "عضو في المجتمع",
            });
            setProfileDetails(publicProfileFields(publicData || {}, privacy));
          }
        }

        setFollowing(memberFollows.following(principal.memberId));
        setLoading(false);
      })
      .catch(() => {
        if (active) {
          setLoadError(true);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [community, identity, memberId, memberProfiles, contentVisibility, communityInteractions, memberFollows, principal.memberId, retry]);

  const toggleFollow = useCallback(() => {
    if (!principal.authenticated || principal.verified === false) return;

    try {
      const current = memberFollows.following(principal.memberId);
      const next = current.includes(memberId)
        ? current.filter((id) => id !== memberId)
        : [...current, memberId];
      memberFollows.saveFollowing(principal.memberId, next);
      setFollowing(next);
      setActionError("");
    } catch {
      setActionError("تعذر حفظ متابعة اللاعب على هذا المتصفح. حاول مرة أخرى.");
    }
  }, [memberId, memberFollows, principal.authenticated, principal.memberId, principal.verified]);

  return {
    member,
    posts,
    profileDetails,
    following,
    loading,
    loadError,
    retry: () => setRetry((value) => value + 1),
    actionError,
    principal,
    canFollow: principal.authenticated && principal.verified !== false,
    isOwnProfile: memberId === principal.memberId,
    toggleFollow,
  };
}

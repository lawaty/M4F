"use client";

import { useEffect, useState } from "react";
import type { TeamDataProvider, TeamPath } from "@/platform/data/contracts";

export function useTeamContributionPaths(team: TeamDataProvider) {
  const [items, setItems] = useState<TeamPath[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    setItems(null);
    setLoadError(false);

    team.contributionPaths()
      .then(paths => {
        if (active) setItems(paths);
      })
      .catch(() => {
        if (!active) return;
        setLoadError(true);
        setItems([]);
      });

    return () => {
      active = false;
    };
  }, [team, retry]);

  return { items, loadError, retry, setRetry };
}

import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import {
  getAllPublishedStories,
  getNewPublishedStories,
} from "@/lib/publishing/getPublishedStory";

export const getCachedPublishedStories = cache(
  unstable_cache(
    getAllPublishedStories,
    ["travel-all-published-v1"],
    {
      tags: ["travel-published"],
      revalidate: 86400,
    }
  )
);

export const getCachedNewPublishedStories = cache(
  unstable_cache(
    getNewPublishedStories,
    ["travel-new-published-v1"],
    {
      tags: ["travel-published"],
      revalidate: 86400,
    }
  )
);

export const getCachedPublishedStory = cache(
  async (slug: string) => {
    const stories = await getCachedPublishedStories();
    return stories.find((story) => story.slug === slug) ?? null;
  }
);

export interface ProfileLink {
  label: string;
  href: string;
}

export const profileLinks: ProfileLink[] = [
  { label: "Twitch", href: "https://www.twitch.tv/eldoorr" },
  { label: "YouTube", href: "https://www.youtube.com/@eldor-devs" },
  { label: "TikTok", href: "https://www.tiktok.com/@eldordevs" },
  { label: "Modrinth", href: "https://modrinth.com/user/eldor" },
  { label: "X", href: "https://twitter.com/eldor4747" },
  { label: "Discord", href: "https://discord.gg/TYfC9JJe5R" },
];

export interface FeaturedVideo {
  id: string;
  title: string;
  type: "Video" | "Short";
}

export interface FeaturedTikTok {
  id: string;
  title: string;
}

// Most recent long-form uploads, newest first.
export const featuredVideos: FeaturedVideo[] = [
  {
    id: "k8hZ-pNhgXQ",
    title: "3 of These 15 Speedrunners Are Secretly Impostors",
    type: "Video",
  },
  {
    id: "lAMgXs7CWUs",
    title: "14:17 RSG Abandoned Village",
    type: "Video",
  },
  {
    id: "9_hyLlkNvDU",
    title: "Minecraft Bingo, But Every Seed Is Random",
    type: "Video",
  },
  {
    id: "geoT1Gus6jo",
    title: "We Speedran Minecraft's Most Cursed Seed",
    type: "Video",
  },
];

// Most recent Shorts, newest first.
export const featuredShorts: FeaturedVideo[] = [
  {
    id: "0okzUuhJV6s",
    title: "Ranking My Friends Worst Betrayals",
    type: "Short",
  },
  {
    id: "WSEcxMBw-14",
    title: "15 Speedrunners, But 3 Are Secretly Impostors",
    type: "Short",
  },
  {
    id: "t3ow2QsjkaE",
    title: "New Helmet Minecraft Goggle WR",
    type: "Short",
  },
  {
    id: "uPciwCM9A50",
    title: "We Might Be the Worst Duo",
    type: "Short",
  },
];

// Most viewed TikToks, highest view count first.
export const featuredTikToks: FeaturedTikTok[] = [
  {
    id: "7692949260098161951",
    title: "TNT Speedrun Challenge",
  },
  {
    id: "7639787977496857887",
    title: "First Ranked Zero, Many More to Come",
  },
  {
    id: "7684051106640497951",
    title: "Minecraft, But I Am Chained to My Brother",
  },
  {
    id: "7621700818743332126",
    title: "How to Install MCSR Ranked with Prism Launcher",
  },
];

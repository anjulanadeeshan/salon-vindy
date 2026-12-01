import type { SVGProps } from "react";
import { FacebookIcon } from "@/components/icons/facebook-icon";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { TikTokIcon } from "@/components/icons/tiktok-icon";
import type { SocialPlatform } from "@/config/site";

type SocialProfileIconProps = SVGProps<SVGSVGElement> & {
  platform: SocialPlatform;
};

export function SocialProfileIcon({ platform, ...props }: SocialProfileIconProps) {
  if (platform === "facebook") return <FacebookIcon {...props} />;
  if (platform === "tiktok") return <TikTokIcon {...props} />;
  return <InstagramIcon {...props} />;
}

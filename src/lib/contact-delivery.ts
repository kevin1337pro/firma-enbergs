import { locations } from "@/data/site-content";

export function getContactDraftRecipient() {
  return process.env.VERCEL === "1" ? locations[0].email : undefined;
}

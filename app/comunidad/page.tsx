import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { getAllDoors, getDoor, getUpcomingEvents } from "@/lib/content";
import DoorPageTemplateComunidad from "@/components/DoorPageTemplateComunidad";

const DOOR_ID = "comunidad" as const;

export async function generateMetadata(): Promise<Metadata> {
  const door = await getDoor(DOOR_ID);
  if (!door) return {};
  return pageMetadata({ path: `/${DOOR_ID}`, title: door.seo.title, description: door.seo.description });
}

export default async function ComunidadPage() {
  const { isEnabled: preview } = draftMode();
  const [door, allDoors, upcomingFamilyDays] = await Promise.all([
    getDoor(DOOR_ID, preview),
    getAllDoors(preview),
    getUpcomingEvents("familyDay", preview),
  ]);
  if (!door) notFound();
  return <DoorPageTemplateComunidad door={door} allDoors={allDoors} upcomingFamilyDays={upcomingFamilyDays} />;
}

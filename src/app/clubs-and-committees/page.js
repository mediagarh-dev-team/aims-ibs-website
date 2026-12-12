import MainClubsAndCommittees from '@/components/ClubsAndCommittees/MainClubsAndCommittees';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
  return getSeoData('clubs-and-committees');
}

export default function ClubsAndCommittees() {
  return <MainClubsAndCommittees />;
}

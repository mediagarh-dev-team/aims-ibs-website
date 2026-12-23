import MainAIMSExperience from '@/components/AIMSExperience/MainAIMSExperience';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
    return getSeoData('aims-ibs-experience');
}

export default function AIMSExperience() {
    return (
        <MainAIMSExperience />
    );
}

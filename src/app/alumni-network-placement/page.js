import MainAlumniNetwork from '@/components/AlumniNetworkPlacement/MainAlumniNetwork';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
    return getSeoData('alumni-network-placement');
}

export default function AlumniNetworkPlacementPage() {
    return (
        <MainAlumniNetwork />
    );
}

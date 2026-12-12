import MainCentersOfExcellence from '@/components/CentersOfExcellence/MainCentersOfExcellence';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
    return getSeoData('centres-of-excellence');
}

export default function CentersOfExcellencePage() {
    return (
        <MainCentersOfExcellence />
    );
}

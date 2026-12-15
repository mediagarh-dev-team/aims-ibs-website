import MainApplyOnline from '@/components/ApplyOnline/MainApplyOnline';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
    return getSeoData('applyonline');
}

export default function ApplyOnline() {
    return (
        <MainApplyOnline />
    );
}

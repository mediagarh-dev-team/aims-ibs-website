
import MainPayOnline from '@/components/PayOnline/MainPayOnline';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
    return getSeoData('pay-online');
}

export default function PayOnline() {
    return (
        <MainPayOnline />
    );
}

import MainSparkProgram from '@/components/SparkProgram/MainSparkProgram';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
    return getSeoData('spark-program');
}

export default function SparkProgram() {
    return (
        <MainSparkProgram />
    );
}

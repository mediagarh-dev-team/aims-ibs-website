import MainStudentGrievance from '@/components/StudentGrievance/MainStudentGrievance';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
    return getSeoData('student-grievance');
}

export default function StudentGrievancePage() {
    return (
        <MainStudentGrievance />
    );
}

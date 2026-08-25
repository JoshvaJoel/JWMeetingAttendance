import MeetingForm from '@/components/meeting-form';
import { Suspense } from 'react';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-start p-4 sm:p-8 md:p-12">
      <Suspense fallback={
        <div className="flex flex-col items-center justify-center space-y-4 pt-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-muted-foreground animate-pulse">Loading Attendance Generator...</p>
        </div>
      }>
        <MeetingForm />
      </Suspense>
    </main>
  );
}

import { fetchAllLogs, fetchFileContent, parseLogFile } from '@/lib/github';
import LogDetail from '@/components/LogDetail';
import PasswordGate from '@/components/PasswordGate';
import { notFound } from 'next/navigation';

export const revalidate = 3600;

export async function generateStaticParams() {
  const logs = await fetchAllLogs();
  return logs.map((log) => ({ date: log.date }));
}

interface PageProps {
  params: Promise<{ date: string }>;
}

export default async function LogPage({ params }: PageProps) {
  const { date } = await params;
  
  let log;
  try {
    const content = await fetchFileContent(`memory/${date}.md`);
    if (!content) return notFound();
    log = parseLogFile(`${date}.md`, content);
  } catch {
    return notFound();
  }

  return (
    <PasswordGate>
      <LogDetail log={log} />
    </PasswordGate>
  );
}

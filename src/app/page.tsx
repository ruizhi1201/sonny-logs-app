import { fetchAllLogs } from '@/lib/github';
import PasswordGate from '@/components/PasswordGate';
import Dashboard from '@/components/Dashboard';

export const revalidate = 3600;

export default async function HomePage() {
  const logs = await fetchAllLogs();

  return (
    <PasswordGate>
      <Dashboard logs={logs} />
    </PasswordGate>
  );
}

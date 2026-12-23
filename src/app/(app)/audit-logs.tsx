import { ModulePlaceholder } from '@/components/navigation/ModulePlaceholder';

/** Audit Logs — placeholder screen. Implemented in Phase 11. */
export default function AuditLogsScreen() {
  return (
    <ModulePlaceholder
      title="Audit Logs"
      description="Audit trail of privileged actions. Requires the audit logs permission."
      icon="reader-outline"
      phase="Phase 11"
      variant="menu"
    />
  );
}

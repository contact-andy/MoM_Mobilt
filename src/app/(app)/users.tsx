import { ModulePlaceholder } from '@/components/navigation/ModulePlaceholder';

/** Users — placeholder screen. Implemented in Phase 11. */
export default function UsersScreen() {
  return (
    <ModulePlaceholder
      title="Users"
      description="User and role administration. Requires the users permission."
      icon="people-outline"
      phase="Phase 11"
      variant="menu"
    />
  );
}

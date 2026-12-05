import { PageHeader } from '@/components/layout/PageHeader';
import { copy } from '@/config/copy';
import { InviteMemberButton } from '@/features/members/components/InviteMemberButton';
import { MembersManager } from '@/features/members/components/MembersManager';

export default function MembersPage() {
  return (
    <>
      <PageHeader title={copy.members.title} subtitle={copy.members.subtitle} actions={<InviteMemberButton />} />
      <MembersManager />
    </>
  );
}

import React from 'react';
import { Page, PageHeader } from '@/components/ui';
import { PartnerManagement } from '@/features/partners';

export default function Drivers() {
  return (
    <Page>
      <PageHeader title="Driver Management" subtitle="Verify new registrations, manage approved drivers and review rejections." />
      <PartnerManagement kind="driver" />
    </Page>
  );
}

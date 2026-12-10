import React from 'react';
import { Page, PageHeader } from '@/components/ui';
import { PartnerManagement } from '@/features/partners';

export default function BikeRiders() {
  return (
    <Page>
      <PageHeader title="Rider Management" subtitle="Bike taxi riders: registrations, vehicle KYC, approvals and tracking." />
      <PartnerManagement kind="rider" />
    </Page>
  );
}

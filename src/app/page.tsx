import AppLayout from '@/components/app-layout';
import { PageHeader } from '@/components/page-header';
import QuotationCreator from '@/components/quotation-creator';

export default function Home() {
  return (
    <AppLayout>
      <PageHeader
        title="New Quotation"
        description="Fill in the details below to create a new quotation for your customer."
      />
      <QuotationCreator />
    </AppLayout>
  );
}

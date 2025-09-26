'use client';

import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Customer } from '@/types';
import { CustomerForm } from '@/components/customers/customer-form';
import { Skeleton } from '@/components/ui/skeleton';

interface EditCustomerPageProps {
  params: {
    id: string;
  };
}

export default function EditCustomerPage({ params }: EditCustomerPageProps) {
  const [customer, setCustomer] = useState<Customer | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchCustomer = async () => {
      setLoading(true);
      const docRef = doc(db, 'customers', params.id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setCustomer({ id: docSnap.id, ...docSnap.data() } as Customer);
      } else {
        setNotFound(true);
      }
      setLoading(false);
    };

    fetchCustomer();
  }, [params.id]);

  if (loading) {
    return (
        <div className="space-y-4">
            <Skeleton className="h-10 w-1/4" />
            <Skeleton className="h-8 w-2/4" />
            <div className="space-y-6 pt-6">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        </div>
    );
  }

  if (notFound) {
    return <div>Customer not found.</div>;
  }

  return <CustomerForm customer={customer} />;
}

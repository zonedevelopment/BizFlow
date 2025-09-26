import type { Timestamp } from 'firebase/firestore';

export type Customer = {
  id: string;
  owner: string;
  type: 'individual' | 'company';
  name: string;
  taxId?: string;
  address?: string;
  phone?: string;
  email?: string;
  createdAt: Timestamp;
};

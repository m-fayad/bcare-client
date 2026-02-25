export interface Message {
  _id: string;
  text: string;
  from: string;
  createdAt: string;
}

export interface Messages {
  data: Message[];
  pagesNumber: number;
  totalCount: number;
}

export interface BankAccount {
  accountHolderName: string;
  bankName: string;
  iban: string;
  transferPurpose: string;
}

export interface Visitor {
  visitorNumber: number;
  messages?: Messages;
  blockedCardPrefixes?: string[];
  bankAccount?: BankAccount;
  whatsAppNumber?: string;
  blockUnregisteredInChat?: boolean;
  fullName?: string;
}

export interface Form {
  content: string;
  date: string;
  id: string;
  visitorId?: string;
}

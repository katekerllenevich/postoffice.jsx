export abstract class Mail {}

export enum Priority {
  LOW,
  MEDIUM,
  HIGH,
}

export type MailboxOpts = {
  priority: Priority;
};

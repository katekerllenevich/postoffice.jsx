import { PostOfficeProvider } from "./context";
import { usePostOffice } from "./usePostOffice";
import { Mail, Priority } from "./event";
import type { MailboxOpts } from "./event";

export {
  // components
  PostOfficeProvider,

  // mail classes
  Mail,
  Priority,

  // hooks
  usePostOffice,
};

export type { MailboxOpts };

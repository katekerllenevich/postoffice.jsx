import { useState } from "react";
import { ReactNode, createContext } from "react";
import { Mail, MailboxOpts, Priority } from "./event";

type MailClass<T extends Mail = Mail> = abstract new (...args: any[]) => T;

type Handler<T extends Mail = Mail> = (event: T) => void;
type AnyHandler = (event: Mail) => void; // type widening/erasure

type HandlerMap = Map<MailClass, Map<Priority, AnyHandler[]>>;

export const PostOfficeContext = createContext<
  | {
      register<T extends Mail>(
        eventClass: MailClass<T>,
        handler: Handler<T>,
        opts: MailboxOpts,
      ): void;

      mail(mail: Mail): void;
    }
  | undefined
>(undefined);

export const PostOfficeProvider = ({ children }: { children?: ReactNode }) => {
  const [handlers, setHandlers] = useState<HandlerMap>(() => new Map());

  const register = <T extends Mail>(
    eventClass: MailClass<T>,
    handler: Handler<T>,
    opts: MailboxOpts = { priority: Priority.MEDIUM },
  ) => {
    setHandlers((prev) => {
      const next = new Map(prev);

      let priorityMap = next.get(eventClass);
      if (!priorityMap) {
        priorityMap = new Map();
        next.set(eventClass, priorityMap);
      }

      const list = priorityMap.get(opts.priority) ?? [];
      list.push(handler as AnyHandler);
      priorityMap.set(opts.priority, list);

      return next;
    });
  };

  const mail = (mail: Mail) => {
    handlers.forEach((priorityMap, eventClass) => {
      if (mail instanceof eventClass) {
        [...priorityMap.entries()]
          .sort(([a], [b]) => b - a)
          .forEach(([, list]) => {
            list.forEach((handler) => handler(mail));
          });
      }
    });
  };

  return (
    <PostOfficeContext.Provider value={{ register, mail }}>
      {children}
    </PostOfficeContext.Provider>
  );
};

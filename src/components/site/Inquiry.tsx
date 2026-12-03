import { createContext, useContext, useState, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { InquiryForm } from "./InquiryForm";

interface Target { product?: string; cas?: string }
const Ctx = createContext<(t?: Target) => void>(() => {});
export const useInquiry = () => useContext(Ctx);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<Target>({});
  const [sent, setSent] = useState(false);
  return (
    <Ctx.Provider value={(t) => { setTarget(t ?? {}); setSent(false); setOpen(true); }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">Request COA / Sample</DialogTitle>
            <DialogDescription>
              {target.product ? <>For <strong>{target.product}</strong>{target.cas && <> · CAS <span className="font-mono">{target.cas}</span></>}</> : "Tell us what you need and our team will respond."}
            </DialogDescription>
          </DialogHeader>
          {sent ? (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <CheckCircle2 className="h-10 w-10 text-primary" />
              <p className="font-semibold">Thank you — your request has been noted.</p>
              <p className="text-sm text-muted-foreground">Our commercial team will be in touch.</p>
            </div>
          ) : (
            <InquiryForm compact defaultProduct={target.product ? `${target.product}${target.cas ? ` (CAS ${target.cas})` : ""}` : ""} onSubmitted={() => setSent(true)} />
          )}
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}

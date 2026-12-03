import type { FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { inquiryTypes, type InquiryType } from "@/lib/inquiry";

export function InquiryForm({ defaultProduct = "", defaultType = "Sample", compact = false, onSubmitted }: { defaultProduct?: string; defaultType?: InquiryType; compact?: boolean; onSubmitted: () => void }) {
  const submit = (e: FormEvent) => { e.preventDefault(); onSubmitted(); };
  const field = "grid gap-1.5";
  return (
    <form onSubmit={submit} className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
      <div className={field}><Label htmlFor="iq-name">Full name</Label><Input id="iq-name" required /></div>
      <div className={field}><Label htmlFor="iq-email">Business email</Label><Input id="iq-email" type="email" required /></div>
      <div className={field}><Label htmlFor="iq-company">Company name</Label><Input id="iq-company" required /></div>
      <div className={field}><Label htmlFor="iq-role">Role / Department</Label><Input id="iq-role" placeholder="e.g. R&D, Procurement" /></div>
      <div className={field}><Label htmlFor="iq-product">Product / CAS of interest</Label><Input id="iq-product" defaultValue={defaultProduct} /></div>
      <div className={field}><Label htmlFor="iq-volume">Estimated volume</Label><Input id="iq-volume" placeholder="e.g. 500 kg / year" /></div>
      <fieldset className={`grid gap-2 ${compact ? "" : "sm:col-span-2"}`}>
        <legend className="mb-2 text-sm font-medium">Inquiry type</legend>
        <div className="flex flex-wrap gap-2">
          {inquiryTypes.map((t) => (
            <label key={t} className="flex cursor-pointer items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm has-checked:border-primary has-checked:bg-secondary">
              <input type="radio" name="type" value={t} defaultChecked={t === defaultType} className="accent-(--primary)" />{t}
            </label>
          ))}
        </div>
      </fieldset>
      <div className={`${field} ${compact ? "" : "sm:col-span-2"}`}><Label htmlFor="iq-msg">Message</Label><Textarea id="iq-msg" rows={4} /></div>
      <Button type="submit" variant="site" className={compact ? "" : "sm:col-span-2 sm:justify-self-start"}>Submit inquiry</Button>
    </form>
  );
}

"use client";

import { HOSPITAL_CONTACTS } from "@/data/hospital";
import { Phone, Clock, Building2 } from "lucide-react";

export function HospitalContacts() {
  return (
    <div className="rounded-xl border border-clinical-border bg-clinical-card/50">
      <div className="px-4 py-3 border-b border-clinical-border flex items-center gap-2">
        <Building2 className="h-4 w-4 text-brahmo-400" />
        <h3 className="text-xs font-semibold text-clinical-text uppercase tracking-wider">Apollo Chennai — Referral Contacts</h3>
      </div>
      <div className="divide-y divide-clinical-border/50">
        {HOSPITAL_CONTACTS.map((contact) => (
          <div key={contact.id} className="px-4 py-3 hover:bg-clinical-muted/20 transition-colors">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-clinical-text">{contact.specialist_title}</p>
                <p className="text-xs text-brahmo-400">{contact.department}</p>
                {contact.notes && (
                  <p className="text-xs text-clinical-dim mt-0.5 leading-relaxed">{contact.notes}</p>
                )}
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-emerald-400 flex items-center gap-1 justify-end">
                  <Phone className="h-3 w-3" />
                  {contact.phone.replace("+91-44-2829-3333 ", "")}
                </p>
                <p className="text-xs text-clinical-dim flex items-center gap-1 justify-end mt-0.5">
                  <Clock className="h-3 w-3" />
                  {contact.available_hours.split(";")[0]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

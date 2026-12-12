type Contact = {
  label: string;
  number: string;
  telHref: string;
  description: string;
  urgent?: boolean;
};

const CONTACTS: Contact[] = [
  {
    label: "Emergency",
    number: "111",
    telHref: "tel:111",
    description: "Police · Fire · Ambulance",
    urgent: true,
  },
  {
    label: "Police (non-urgent)",
    number: "105",
    telHref: "tel:105",
    description: "Report non-emergency crimes",
  },
  {
    label: "Healthline",
    number: "0800 611 116",
    telHref: "tel:0800611116",
    description: "24/7 free health advice",
  },
];

/**
 * Reusable emergency contact cards — tappable on mobile.
 */
export function EmergencyContacts() {
  return (
    <section className="w-full px-4 py-10">
      <h2 className="text-xl font-semibold text-center mb-6 text-zinc-900">
        Emergency Numbers
      </h2>
      <div className="flex flex-col gap-3 max-w-md mx-auto">
        {CONTACTS.map((c) => (
          <a
            key={c.number}
            href={c.telHref}
            className={`flex items-center justify-between rounded-xl border p-4 transition-colors active:scale-[0.98] ${
              c.urgent
                ? "border-red-200 bg-red-50 hover:bg-red-100"
                : "border-zinc-200 bg-white hover:bg-zinc-50"
            }`}
          >
            <div>
              <p className="text-xs text-zinc-500 mb-0.5">{c.label}</p>
              <p
                className={`text-2xl font-bold ${
                  c.urgent ? "text-red-600" : "text-zinc-900"
                }`}
              >
                {c.number}
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">{c.description}</p>
            </div>
            <span
              className={`text-xs font-medium px-3 py-1.5 rounded-full ${
                c.urgent ? "bg-red-600 text-white" : "bg-zinc-100 text-zinc-700"
              }`}
            >
              Call
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

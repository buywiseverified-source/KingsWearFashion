// Your shop's details, used by the footer and the contact, returns, privacy and terms pages.
// TODO: fill these in before launch. Anything left empty is simply not shown.
export const STORE = {
  name: "Kings Wear Fashion",
  email: "", // e.g. "hello@kingswearfashion.co.za"
  phone: "", // e.g. "+27 82 000 0000"
  whatsapp: "", // international format without + or spaces, e.g. "27820000000"
  address: "", // physical or postal address (ECTA s43 requires one for online stores)
  hours: "Mon–Fri 9:00–17:00, Sat 9:00–13:00",
  // POPIA: the person responsible for personal information (usually the owner)
  informationOfficer: "",
  // Legal name and registration number, if registered (e.g. "Kings Wear Fashion (Pty) Ltd, 2026/123456/07")
  legalEntity: "",
  policiesUpdated: "7 December 2026",
};

export const whatsappLink = (text = "") =>
  STORE.whatsapp ? `https://wa.me/${STORE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}` : "";

/** Short placeholder pages so every navigation and footer link leads somewhere honest. */
export const infoPages: Record<string, { title: string; summary: string; legal?: boolean }> = {
  guides: { title: "Guides", summary: "No guides are published here yet." },
  partners: { title: "Partners", summary: "Resellers, implementation partners and consultants who help businesses adopt Awo." },
  careers: { title: "Careers", summary: "No roles are listed here yet." },
  security: { title: "Security", summary: "Describe real access controls, backups and data handling here before launch." },
  privacy: { title: "Privacy", summary: "This is not a privacy policy. Add a reviewed policy before collecting personal data.", legal: true },
  terms: { title: "Terms", summary: "These are not terms of service. Add reviewed terms before offering the product.", legal: true },
  status: { title: "System status", summary: "No service monitoring is connected, so no status can be reported." },
};

import type { Metadata } from "next";
import { AffiliateCta } from "@/components/AffiliateCta";

export const metadata: Metadata = {
  title: "Family Password Manager Comparison: Zero-Knowledge Vaults & 5-Seat Sharing",
  description:
    "Compare household password managers by zero-knowledge encryption, passkey sync, guest Wi-Fi/streaming vault sharing, and annual 5-user family pricing.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/family-password-manager-comparison",
  },
};

export default function FamilyPasswordPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-slate-700 leading-relaxed">
      <p className="text-xs text-slate-500 bg-slate-100 px-3.5 py-2 rounded-lg">
        <strong>Disclosure:</strong> This buying guide includes partner links. GlowLifeFocus may earn a commission at no additional cost to you. Verify current family plan pricing on official provider websites.
      </p>

      <header className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Household Digital Safety</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Family Password Manager Comparison: Shared Vaults, Passkeys &amp; Emergency Access
        </h1>
        <p className="text-base text-slate-600">
          Modern households manage dozens of shared logins—from utility portals and tax documents to Wi-Fi routers and streaming accounts. Dedicated family vaults replace insecure text-message password sharing with end-to-end encrypted collections.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Key Security &amp; Family Usability Checkpoints</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Feature</th>
                <th className="p-3.5">1Password Families</th>
                <th className="p-3.5">NordPass Family</th>
                <th className="p-3.5">Bitwarden Families</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Encryption Model</td>
                <td className="p-3.5">AES-256-GCM + 128-bit Secret Key</td>
                <td className="p-3.5">XChaCha20 + Argon2id</td>
                <td className="p-3.5">AES-256-CBC + PBKDF2 / Argon2id</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Included Family Seats</td>
                <td className="p-3.5">Up to 5 members (+$1/mo extra seats)</td>
                <td className="p-3.5">Up to 6 user accounts</td>
                <td className="p-3.5">Up to 6 users, unlimited collections</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Account Recovery for Family</td>
                <td className="p-3.5">Family Organizer recovery + Emergency Kit</td>
                <td className="p-3.5">24-char Recovery Code + Emergency Access</td>
                <td className="p-3.5">Designated trusted emergency contacts</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Compare Official Family Vault Plans</h2>
        <p className="text-sm text-slate-600">
          Review live family seat allowances and free trial windows directly on official provider pages:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <AffiliateCta
            href="https://app.partnermatic.com/track/3f724VttQ4q0DnyQ7_agTsD8_awbbsH5f6m7FKE3tU6LOUMIEBVNjKe"
            label="Explore 1Password Family & Personal Plans"
          />
          <AffiliateCta
            href="https://bbux.me/P9xAzh5at"
            label="Compare 1Password Business & Team Tiers"
            variant="secondary"
          />
        </div>
      </section>
    </article>
  );
}

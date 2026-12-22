import ContactForm from "@/components/site/ContactForm";
import Reveal from "@/components/site/Reveal";
import { CONTACT } from "@/components/site/data";
import { getT, pageMeta } from "@/components/site/i18n-server";
import { PageHero, Rail, pad } from "@/components/site/ui";

export const generateMetadata = pageMeta("Contact");

export default async function ContactPage() {
  const { t } = await getT();
  return (
    <>
      <PageHero ghost="Contact" title={t("Nous contacter")}>
        {t("Nous aimerions être à votre écoute. Basés à Paris, nous réalisons des travaux en région parisienne mais aussi dans tout l'Hexagone.")}
      </PageHero>

      <section className={`${pad} bg-white`}>
        <Rail label="Contact" />
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-[7vw]">
          <Reveal>
            <dl className="space-y-8">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-rp-mute">{t("Téléphone")}</dt>
                <dd className="mt-2 space-y-1">
                  {[
                    [CONTACT.phoneFixedHref, CONTACT.phoneFixed],
                    [CONTACT.phoneMobileHref, CONTACT.phoneMobile],
                  ].map(([href, label]) => (
                    <a key={href} href={href} className="block text-3xl font-extrabold decoration-rp-clay decoration-4 underline-offset-8 hover:underline">
                      {label}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-rp-mute">E-mail</dt>
                <dd className="mt-2">
                  <a href={`mailto:${CONTACT.email}`} className="break-all text-lg font-bold underline decoration-rp-clay decoration-2 underline-offset-4">
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-rp-mute">Showroom</dt>
                <dd className="mt-2 text-lg">
                  <a href={CONTACT.mapsHref} target="_blank" rel="noopener noreferrer" className="font-bold underline decoration-rp-clay decoration-2 underline-offset-4">
                    {CONTACT.address}
                  </a>
                  {CONTACT.hours.map(([d, h]) => (
                    <p key={d} className="mt-1 text-base text-rp-mute">
                      {t(d)} : {t(h)}
                    </p>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-rp-mute">{t("Réseaux")}</dt>
                <dd className="mt-2 flex gap-6 font-bold">
                  {[
                    [CONTACT.instagram, "Instagram"],
                    [CONTACT.facebook, "Facebook"],
                  ].map(([href, label]) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-rp-clay decoration-2 underline-offset-4">
                      {label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={120} className="rp-dark p-6 sm:p-10">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

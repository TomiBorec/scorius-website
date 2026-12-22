'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SUPPORT_EMAIL } from '@/components/constants';
import { useI18n } from '@/i18n';

/* Help for Cyclius, in both of the site's languages. The answers match what the app does. */

type Item = { q: string; a: string };

const en = {
  kicker: 'Cyclius · Support',
  title: 'Help with Cyclius.',
  lead: 'Cyclius turns an iPhone into a bike computer: large tiles on the handlebar, maps, GPX routes and a history of your rides. The answers below cover the usual cases, and an email reaches the developer directly.',
  contactTitle: 'Still stuck?',
  contactBody: 'Write to the developer. Please add your iPhone model, the iOS version and what you were doing.',
  email: 'Email support',
  privacy: 'Privacy policy',
  items: [
    {
      q: 'How do I record a ride?',
      a: 'Tap Start on the Overview. The handlebar screen opens and recording continues with the phone locked. Tap Stop to save the ride and open its summary. While you are moving, hold Stop for a moment so that a bump does not end the ride.',
    },
    {
      q: 'Why was my ride not saved?',
      a: 'Rides shorter than 50 metres are not kept. If the ride was longer, look at the Overview: a ride that was interrupted waits there as an Unfinished ride, and you can continue or finish it.',
    },
    {
      q: 'Why does Cyclius need my location?',
      a: 'To measure speed and distance and to draw the route. While Using the App is enough, also with the phone locked. Precise Location has to be on. Cyclius does not follow you between rides.',
    },
    {
      q: 'How do I change the handlebar screen?',
      a: 'Hold a page during a ride, or open Settings → Edit ride screen. Hold a tile and drag it to move it, drag its lower right corner to resize it, and tap the minus to remove it. New tiles are in the gallery at the bottom.',
    },
    {
      q: 'How do I ride a GPX route?',
      a: 'In Routes, tap Import GPX, or open a GPX file from Files or AirDrop with Cyclius. Then open the route and tap Ride this route. Cyclius follows the line in the file and warns you when you leave it by more than 50 metres. It does not plan routes and does not know the junctions.',
    },
    {
      q: 'The map is empty or does not load.',
      a: 'Maps need an internet connection; Cyclius has no offline maps. The ride is recorded without the map too. You can switch between Mapy.com and Apple Maps in Settings → Maps.',
    },
    {
      q: 'Where does the heart rate come from?',
      a: 'From Apple Watch, during the ride. Without a watch there is no live heart rate. Rides imported from Health show the average and maximum when the workout has them.',
    },
    {
      q: 'Can I record with the watch alone?',
      a: 'Yes. Start the ride in Cyclius on the watch. It records with its own GPS and passes the ride to the iPhone when it can reach it.',
    },
    {
      q: 'My ride is not in Health or Fitness.',
      a: 'Check Settings → Save rides to Health and Fitness, and that Cyclius may write workouts in the Health app (your profile → Apps → Cyclius). When the watch records the ride, the watch saves it, so it can take a while to appear.',
    },
    {
      q: 'How do I bring in rides from other apps?',
      a: 'If the other app saves its cycling workouts to Apple Health, turn on Settings → Import rides from Health. Rides that overlap with one already in Cyclius are skipped. What is imported depends on what the other app has written to Health.',
    },
    {
      q: 'How can I save battery?',
      a: 'Use the dark handlebar theme, turn on GPS power saving, or lock the phone when you do not need the screen. Power saving makes speed and distance slightly less accurate.',
    },
    {
      q: 'I deleted a ride by mistake.',
      a: 'Tap Undo right away, or open Settings → Recently Deleted. Rides stay there for 30 days.',
    },
    {
      q: 'How do I back up my rides or move them to another iPhone?',
      a: 'Settings → Export all rides writes them to one file, and Import rides reads it on the other iPhone. Cyclius does not sync rides between devices. An iPhone backup includes them as well.',
    },
  ] as Item[],
};

const cs: typeof en = {
  kicker: 'Cyclius · Podpora',
  title: 'Pomoc s Cycliem.',
  lead: 'Cyclius udělá z iPhonu cyklopočítač: velké dlaždice na řídítkách, mapy, trasy z GPX a historie jízd. Odpovědi níže pokryjí běžné případy a e-mail se dostane přímo k vývojáři.',
  contactTitle: 'Pořád nevíš?',
  contactBody: 'Napiš vývojáři. Přidej prosím model iPhonu, verzi iOS a co se právě dělo.',
  email: 'Napsat e-mail',
  privacy: 'Ochrana soukromí',
  items: [
    {
      q: 'Jak nahraju jízdu?',
      a: 'Na Přehledu klepni na Start. Otevře se obrazovka na řídítka a nahrávání pokračuje i se zamčeným telefonem. Klepnutím na Stop jízdu uložíš a otevřeš její souhrn. Za pohybu Stop chvíli podrž, aby jízdu neukončil náhodný dotyk.',
    },
    {
      q: 'Proč se jízda neuložila?',
      a: 'Jízdy kratší než 50 metrů se neukládají. Pokud byla delší, podívej se na Přehled: přerušená jízda tam čeká jako Nedokončená jízda a můžeš v ní pokračovat nebo ji dokončit.',
    },
    {
      q: 'Proč Cyclius potřebuje polohu?',
      a: 'Aby změřil rychlost a vzdálenost a nakreslil trasu. Stačí přístup Při používání aplikace, a to i se zamčeným telefonem. Zapnutá musí být Přesná poloha. Mezi jízdami tě Cyclius nesleduje.',
    },
    {
      q: 'Jak změním obrazovku na řídítkách?',
      a: 'Za jízdy podrž stránku, nebo otevři Nastavení → Upravit obrazovku jízdy. Dlaždici podrž a přetáhni, tažením za pravý dolní roh změníš její velikost a mínusem ji odebereš. Nové dlaždice jsou v galerii dole.',
    },
    {
      q: 'Jak pojedu po trase z GPX?',
      a: 'V Trasách klepni na Importovat GPX, nebo soubor GPX otevři v Cycliu ze Souborů či AirDropu. Pak trasu otevři a spusť jízdu po ní. Cyclius sleduje čáru v souboru a upozorní tě, když z ní sjedeš o víc než 50 metrů. Trasy neplánuje a křižovatky nezná.',
    },
    {
      q: 'Mapa je prázdná nebo se nenačítá.',
      a: 'Mapy potřebují internet, offline mapy Cyclius nemá. Jízda se nahrává i bez mapy. Mezi Mapy.com a Apple Mapami přepneš v Nastavení → Mapy.',
    },
    {
      q: 'Odkud se bere tep?',
      a: 'Z Apple Watch během jízdy. Bez hodinek živý tep není. Jízdy importované ze Zdraví ukazují průměr a maximum, pokud je trénink obsahuje.',
    },
    {
      q: 'Můžu nahrávat jen s hodinkami?',
      a: 'Ano. Spusť jízdu v Cycliu na hodinkách. Nahrají ji vlastní GPS a předají ji iPhonu, až budou ve spojení.',
    },
    {
      q: 'Jízda není ve Zdraví nebo ve Fitness.',
      a: 'Zkontroluj Nastavení → Ukládat jízdy do Zdraví a Fitness a v aplikaci Zdraví povolení zapisovat tréninky (tvůj profil → Aplikace → Cyclius). Když jízdu nahrávají hodinky, ukládají ji ony, takže se může objevit později.',
    },
    {
      q: 'Jak dostanu do Cyclia jízdy z jiných aplikací?',
      a: 'Pokud druhá aplikace ukládá cyklistické tréninky do Zdraví, zapni Nastavení → Importovat jízdy ze Zdraví. Jízdy, které se kryjí s jízdou v Cycliu, se přeskočí. Co se importuje, záleží na tom, co druhá aplikace do Zdraví zapsala.',
    },
    {
      q: 'Jak ušetřím baterii?',
      a: 'Používej tmavý vzhled na řídítkách, zapni Úsporný režim GPS, nebo telefon zamkni, když obrazovku nepotřebuješ. Úsporný režim trochu zhorší přesnost rychlosti a vzdálenosti.',
    },
    {
      q: 'Jízda se smazala omylem.',
      a: 'Hned klepni na Zpět, nebo otevři Nastavení → Nedávno smazané. Jízdy tam zůstávají 30 dní.',
    },
    {
      q: 'Jak jízdy zálohuju nebo přenesu do jiného iPhonu?',
      a: 'Nastavení → Exportovat všechny jízdy je zapíše do jednoho souboru a Importovat jízdy ho v druhém iPhonu načte. Cyclius jízdy mezi zařízeními nesynchronizuje. Obsahuje je i záloha iPhonu.',
    },
  ],
};

export function CycliusSupportContent() {
  const { lang } = useI18n();
  const s = lang === 'cs' ? cs : en;
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <>
      <header className="page-hero">
        <span className="section-kicker">{s.kicker}</span>
        <h1>{s.title}</h1>
        <p className="lead">{s.lead}</p>
      </header>

      <section className="faq-list">
        {s.items.map((item, i) => {
          const isOpen = open.has(i);
          return (
            <div key={item.q} className={`faq-item${isOpen ? ' open' : ''}`}>
              <button className="faq-q" onClick={() => toggle(i)} aria-expanded={isOpen}>
                {item.q}
                <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              <div className="faq-a">
                <div className="inner">
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <div className="contact-band" id="contact">
        <div className="contact-card">
          <div>
            <h3>{s.contactTitle}</h3>
            <p>
              {s.contactBody} <strong>{SUPPORT_EMAIL}</strong>
            </p>
          </div>
          <div className="hero-cta" style={{ margin: 0 }}>
            <a className="btn btn-primary" href={`mailto:${SUPPORT_EMAIL}?subject=Cyclius`}>
              {s.email}
            </a>
            <Link className="btn btn-outline" href="/cyclius/privacy">
              {s.privacy}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

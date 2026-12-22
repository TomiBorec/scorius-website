'use client';

import Link from 'next/link';
import { OPERATOR_ID, OPERATOR_NAME, SUPPORT_EMAIL } from '@/components/constants';
import { useI18n } from '@/i18n';

/*
  The Cyclius privacy policy, in both of the site's languages (the site's language switch
  picks). Every statement here is checked against the app's code — what leaves the phone,
  to whom, and when. Update it in the same change as anything that alters that.
*/

const mail = (
  <a className="inline" href={`mailto:${SUPPORT_EMAIL}`}>
    {SUPPORT_EMAIL}
  </a>
);

function English() {
  return (
    <>
      <header className="page-hero">
        <span className="section-kicker">Cyclius · Privacy</span>
        <h1>Your rides are yours.</h1>
        <p className="lead">
          Cyclius records where you ride, so it is built to keep that to you. No account, no analytics, no
          advertising and no server of our own. Your ride history is stored on your iPhone.
        </p>
        <p className="meta">Last updated · December 2026 · Applies to Cyclius for iPhone and Apple Watch</p>
      </header>

      <article className="article">
        <h2 id="summary">The short version</h2>
        <p>
          Cyclius has <strong>no accounts, no analytics, no tracking, no advertising and no third-party SDKs</strong>,
          and the developer runs no server for it. The developer cannot see your rides. Two things go out over the
          network while you use the app: requests for map images, to Mapy.com or Apple, and the first and last point of
          a ride, to Apple, to find the names of the places. Both are described below.
        </p>

        <h2 id="controller">Who is responsible</h2>
        <p>
          Cyclius is made by <strong>{OPERATOR_NAME}</strong>, a sole trader registered in the Czech trade register,
          business ID (IČO) {OPERATOR_ID}, Petra Rezka 1114/8, Nusle, 140&nbsp;00 Prague 4, Czech Republic. The contact
          is {mail}. Full details are on the{' '}
          <Link className="inline" href="/imprint">
            Imprint
          </Link>{' '}
          page. The app sends the developer no data about you.
        </p>

        <h2 id="stored">What Cyclius stores, and where</h2>
        <ul>
          <li>
            <strong>Rides</strong>: the route with times, speeds and elevation, the figures worked out from them, laps,
            average and maximum heart rate when known, the name, and the names of the places where the ride began and
            ended.
          </li>
          <li>
            <strong>Routes</strong>: the GPX files you import and the routes you make from rides.
          </li>
          <li>
            <strong>Settings</strong>: your screens, map choices, weekly goal, maximum heart rate and the private places
            you want hidden from sharing.
          </li>
        </ul>
        <p>
          All of this is in the app&rsquo;s storage on your iPhone. A ride recorded by Apple Watch is kept on the watch
          until it is handed over to the iPhone. Cyclius does not sync your history through iCloud. If you back up your
          iPhone to iCloud or to a computer, the backup includes your rides, routes and settings, as it does for other
          apps. A ride in progress and the rides in Recently Deleted are left out of the backup.
        </p>

        <h2 id="location">Location</h2>
        <p>
          Cyclius uses your location <strong>during a ride</strong>, to measure speed and distance, draw the route and
          tell you when you leave a planned one. Recording continues with the phone locked, and iOS shows that location
          is in use. During a pause the phone keeps checking your speed so it can offer to resume, but it adds nothing to
          the ride. Location stops when you stop the ride. Outside a ride it is used only while you add your current
          place to the private places in Settings. On Apple Watch it is also used during the countdown before a ride.
          Cyclius asks only for <em>While Using the App</em>.
        </p>

        <h2 id="health">Health</h2>
        <p>With your permission, and never for advertising or marketing, Cyclius:</p>
        <ul>
          <li>
            <strong>saves rides</strong> to Apple Health as cycling workouts with distance and route. When the watch
            records the ride, the workout also has heart rate and active energy. You can turn this off in Settings.
          </li>
          <li>
            <strong>imports cycling workouts</strong> that are already in Health, with their route, distance and heart
            rate, only after you turn the import on or tap Import now.
          </li>
          <li>
            <strong>reads your date of birth</strong> to estimate your maximum heart rate for the heart rate zones. Only
            the estimate is stored, not the date. You can set the value by hand instead.
          </li>
          <li>
            <strong>shows heart rate</strong>, distance, speed and active energy measured by Apple Watch.
          </li>
        </ul>
        <p>
          Cyclius sends no Health data to the developer or to any other company. What you export or share yourself is
          described below. Data in the Health app is managed by Apple and by your own Health and iCloud settings.
          Deleting a ride in Cyclius does not delete the workout in Health.
        </p>

        <h2 id="network">What leaves your device</h2>
        <ul>
          <li>
            <strong>Mapy.com.</strong> When you use a Mapy.com map, the app downloads map images directly from the servers
            of the Czech company Seznam.cz, a.s. The requests show which area of the map is displayed and how closely, and,
            like any web request, your IP address. They also carry the app&rsquo;s name and access key. They do not
            contain your ride, your name or your Health data. During a ride the map usually shows where you are. Seznam.cz
            handles the requests under its own terms. You can choose Apple Maps in Settings instead.
          </li>
          <li>
            <strong>Apple Maps.</strong> Apple provides the Apple maps, including the small pictures in the list of rides,
            the pictures you share and the map on the watch, whichever map you choose elsewhere. Apple sees which area is
            requested.
          </li>
          <li>
            <strong>Place names.</strong> To name a ride (&ldquo;Nusle → Zbraslav&rdquo;), the{' '}
            <strong>coordinates of its first and last point</strong> are sent to Apple&rsquo;s geocoding service. This
            also applies to imported rides and to routes made from rides. The names are then stored on your iPhone.
          </li>
          <li>
            <strong>Links.</strong> When you tap a link to Mapy.com or to this page, it opens in your browser.
          </li>
        </ul>
        <p>
          Map images from Mapy.com are kept only in memory, not on disk. Pictures of rides made with Apple Maps are kept
          in the app&rsquo;s cache. Cyclius has no crash reporting of its own. If you share analytics with app developers
          in the iOS settings, Apple may pass on crash reports under its own rules.
        </p>

        <h2 id="sharing">What you share yourself</h2>
        <ul>
          <li>
            <strong>Pictures and GPX files</strong> of a ride go where you send them. If you set private places, the route
            around them is left out; for a picture you can turn that off before sharing. A picture also shows the average
            heart rate when the ride has one.
          </li>
          <li>
            <strong>Export all rides</strong> writes your whole history to one file, including heart rate, place names and
            the complete routes. It is your own backup, so private places are not left out. Keep it somewhere safe.
          </li>
          <li>
            <strong>Photos.</strong> A picture is saved to Photos only when you choose to. Cyclius never reads your photo
            library.
          </li>
        </ul>

        <h2 id="device">Things that stay on your devices</h2>
        <p>
          The Lock Screen, the weekly goal widget, Siri shortcuts and pause reminders work from data on the device. The
          iPhone and the watch exchange a ride directly through Apple&rsquo;s system services. The reminders do not come
          from a server.
        </p>

        <h2 id="control">Your control</h2>
        <ul>
          <li>
            Delete any ride in the app. It stays in Recently Deleted for 30 days, where you can restore it or delete it at
            once.
          </li>
          <li>Export a ride to GPX, or all rides to one file, at any time.</li>
          <li>
            Change access to location, notifications and Photos in the iOS Settings app, and access to Health in the
            Health app.
          </li>
          <li>
            Deleting the app removes its data from the device. Workouts saved to Health, device backups and files you
            exported stay until you delete them.
          </li>
        </ul>
        <p>If you write an email, it reaches the developer as an ordinary email and is used only to answer you.</p>

        <h2 id="children">Children</h2>
        <p>Cyclius is not directed at children, and the developer collects no data from anyone through the app.</p>

        <h2 id="changes">Changes and contact</h2>
        <p>
          If this policy changes, the new version will be published here with a new date. Send questions or requests to{' '}
          {mail}. You also have the right to lodge a complaint with the Czech data protection authority (Úřad pro ochranu
          osobních údajů, uoou.gov.cz).
        </p>
      </article>
    </>
  );
}

function Czech() {
  return (
    <>
      <header className="page-hero">
        <span className="section-kicker">Cyclius · Soukromí</span>
        <h1>Tvoje jízdy patří tobě.</h1>
        <p className="lead">
          Cyclius zaznamenává, kudy jezdíš, a proto je postavený tak, aby to zůstalo u tebe. Žádný účet, žádná analytika,
          žádná reklama ani vlastní server. Historie jízd je uložená v tvém iPhonu.
        </p>
        <p className="meta">Poslední úprava · prosinec 2026 · Platí pro Cyclius na iPhonu a Apple Watch</p>
      </header>

      <article className="article">
        <h2 id="summary">Ve zkratce</h2>
        <p>
          Cyclius nemá <strong>účty, analytiku, sledování, reklamu ani SDK třetích stran</strong> a vývojář pro něj
          neprovozuje žádný server. Vývojář tvoje jízdy nevidí. Při používání jdou po síti dvě věci: požadavky na mapové
          obrázky, a to na Mapy.com nebo k Applu, a první a poslední bod jízdy, který se posílá Applu kvůli názvům míst.
          Obojí je popsané níže.
        </p>

        <h2 id="controller">Kdo odpovídá</h2>
        <p>
          Cyclius vytváří <strong>{OPERATOR_NAME}</strong>, fyzická osoba podnikající podle živnostenského zákona, IČO{' '}
          {OPERATOR_ID}, Petra Rezka 1114/8, Nusle, 140&nbsp;00 Praha 4. Kontakt: {mail}. Úplné údaje jsou na stránce{' '}
          <Link className="inline" href="/imprint">
            Provozovatel
          </Link>
          . Aplikace vývojáři žádné údaje o tobě neposílá.
        </p>

        <h2 id="stored">Co Cyclius ukládá a kam</h2>
        <ul>
          <li>
            <strong>Jízdy</strong>: trasu s časy, rychlostmi a výškou, z nich spočítané údaje, úseky, průměrný a nejvyšší
            tep, pokud je známý, název a názvy míst, kde jízda začala a skončila.
          </li>
          <li>
            <strong>Trasy</strong>: soubory GPX, které importuješ, a trasy vytvořené z jízd.
          </li>
          <li>
            <strong>Nastavení</strong>: tvoje obrazovky, výběr map, týdenní cíl, maximální tep a soukromá místa, která
            chceš při sdílení skrýt.
          </li>
        </ul>
        <p>
          Všechno je v úložišti aplikace v tvém iPhonu. Jízda nahraná na Apple Watch zůstává v hodinkách, dokud ji
          nepředají iPhonu. Cyclius historii přes iCloud nesynchronizuje. Pokud si iPhone zálohuješ na iCloud nebo do
          počítače, záloha obsahuje i jízdy, trasy a nastavení, stejně jako u jiných aplikací. Rozjetá jízda a jízdy v
          Nedávno smazaných se do zálohy neukládají.
        </p>

        <h2 id="location">Poloha</h2>
        <p>
          Cyclius používá polohu <strong>během jízdy</strong>, aby změřil rychlost a vzdálenost, nakreslil trasu a
          upozornil tě, když z naplánované trasy sjedeš. Nahrávání pokračuje i se zamčeným telefonem a iOS ukazuje, že se
          poloha používá. Při pauze telefon dál sleduje rychlost, aby mohl nabídnout pokračování, ale do jízdy nic
          nepřidává. Po ukončení jízdy se poloha vypne. Mimo jízdu se používá, jen když v Nastavení přidáváš aktuální
          místo mezi soukromá. Na Apple Watch se používá i při odpočtu před jízdou. Cyclius žádá jen o přístup{' '}
          <em>Při používání aplikace</em>.
        </p>

        <h2 id="health">Zdraví</h2>
        <p>S tvým svolením, a nikdy kvůli reklamě nebo marketingu, Cyclius:</p>
        <ul>
          <li>
            <strong>ukládá jízdy</strong> do Zdraví jako cyklistické tréninky se vzdáleností a trasou. Když jízdu
            nahrávají hodinky, má trénink i tep a aktivní energii. Ukládání vypneš v Nastavení.
          </li>
          <li>
            <strong>importuje cyklistické tréninky</strong>, které už ve Zdraví jsou, s trasou, vzdáleností a tepem, až
            když import zapneš nebo klepneš na Importovat teď.
          </li>
          <li>
            <strong>čte datum narození</strong>, aby odhadl maximální tep pro tepové zóny. Ukládá se jen odhad, ne datum.
            Hodnotu můžeš místo toho zadat ručně.
          </li>
          <li>
            <strong>ukazuje tep</strong>, vzdálenost, rychlost a aktivní energii naměřené na Apple Watch.
          </li>
        </ul>
        <p>
          Cyclius neposílá žádná data ze Zdraví vývojáři ani jiné firmě. Co sám exportuješ nebo sdílíš, je popsané níže.
          Data v aplikaci Zdraví spravuje Apple a tvoje vlastní nastavení Zdraví a iCloudu. Smazání jízdy v Cycliu
          nesmaže trénink ve Zdraví.
        </p>

        <h2 id="network">Co opouští zařízení</h2>
        <ul>
          <li>
            <strong>Mapy.com.</strong> Když používáš mapu Mapy.com, aplikace stahuje mapové obrázky přímo ze serverů české
            firmy Seznam.cz, a.s. Z požadavků je vidět, která část mapy se zobrazuje a v jakém přiblížení, a jako u
            každého požadavku na web i tvoje IP adresa. Nesou také název aplikace a její přístupový klíč. Neobsahují tvoji
            jízdu, jméno ani data ze Zdraví. Při jízdě mapa obvykle ukazuje místo, kde jsi. Seznam.cz s požadavky nakládá
            podle svých podmínek. V Nastavení můžeš místo toho zvolit Apple Mapy.
          </li>
          <li>
            <strong>Apple Mapy.</strong> Apple dodává Apple Mapy včetně malých obrázků v seznamu jízd, obrázků ke sdílení
            a mapy na hodinkách, ať jinde zvolíš jakoukoli mapu. Apple vidí, o kterou oblast jde.
          </li>
          <li>
            <strong>Názvy míst.</strong> Aby jízda dostala název (&bdquo;Nusle → Zbraslav&ldquo;), pošlou se{' '}
            <strong>souřadnice jejího prvního a posledního bodu</strong> geokódovací službě Applu. Platí to i pro
            importované jízdy a trasy vytvořené z jízd. Názvy se pak uloží v iPhonu.
          </li>
          <li>
            <strong>Odkazy.</strong> Když klepneš na odkaz na Mapy.com nebo na tuto stránku, otevře se v prohlížeči.
          </li>
        </ul>
        <p>
          Mapové obrázky z Mapy.com se drží jen v paměti, ne na disku. Obrázky jízd z Apple Map se ukládají do mezipaměti
          aplikace. Cyclius nemá vlastní hlášení pádů. Pokud v nastavení iOS sdílíš analytiku s vývojáři aplikací, může
          Apple předávat hlášení o pádech podle svých pravidel.
        </p>

        <h2 id="sharing">Co sdílíš ty</h2>
        <ul>
          <li>
            <strong>Obrázky a soubory GPX</strong> jízdy jdou tam, kam je pošleš. Když máš nastavená soukromá místa, trasa
            v jejich okolí se vynechá; u obrázku to před sdílením můžeš vypnout. Obrázek ukazuje i průměrný tep, pokud ho
            jízda má.
          </li>
          <li>
            <strong>Exportovat všechny jízdy</strong> zapíše celou historii do jednoho souboru včetně tepu, názvů míst a
            úplných tras. Je to tvoje vlastní záloha, proto se v ní soukromá místa nevynechávají. Ulož ji na bezpečné
            místo.
          </li>
          <li>
            <strong>Fotky.</strong> Obrázek se uloží do Fotek, jen když to zvolíš. Cyclius tvoji knihovnu fotek nikdy
            nečte.
          </li>
        </ul>

        <h2 id="device">Co zůstává v tvých zařízeních</h2>
        <p>
          Zamčená obrazovka, widget s týdenním cílem, zkratky Siri a připomínky pauzy pracují s daty v zařízení. iPhone a
          hodinky si jízdu předávají přímo přes systémové služby Applu. Připomínky nechodí ze serveru.
        </p>

        <h2 id="control">Máš to ve své moci</h2>
        <ul>
          <li>
            Jakoukoli jízdu smažeš v aplikaci. Zůstane 30 dní v Nedávno smazaných, kde ji můžeš obnovit nebo hned smazat
            natrvalo.
          </li>
          <li>Jízdu kdykoli exportuješ do GPX a všechny jízdy do jednoho souboru.</li>
          <li>
            Přístup k poloze, oznámením a Fotkám změníš v Nastavení iOS a přístup ke Zdraví v aplikaci Zdraví.
          </li>
          <li>
            Smazáním aplikace zmizí její data ze zařízení. Tréninky uložené ve Zdraví, zálohy zařízení a exportované
            soubory zůstanou, dokud je nesmažeš.
          </li>
        </ul>
        <p>Když napíšeš e-mail, dorazí vývojáři jako obyčejný e-mail a použije se jen k odpovědi.</p>

        <h2 id="children">Děti</h2>
        <p>Cyclius není určený dětem a vývojář přes aplikaci nesbírá údaje od nikoho.</p>

        <h2 id="changes">Změny a kontakt</h2>
        <p>
          Když se tyto zásady změní, nová verze vyjde tady s novým datem. Dotazy a žádosti piš na {mail}. Máš také právo
          podat stížnost u Úřadu pro ochranu osobních údajů (uoou.gov.cz).
        </p>
      </article>
    </>
  );
}

export function CycliusPrivacyContent() {
  const { lang } = useI18n();
  return lang === 'cs' ? <Czech /> : <English />;
}

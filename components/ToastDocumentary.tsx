import { sitePath } from '@/lib/utils';
import { toastSatire } from '@/content/toast-satire';

const evidencePath = '/art/technically-bollocks/toast-002/';

function DocumentaryImage({ file, alt, width, height, children }: {
  file: string;
  alt: string;
  width: number;
  height: number;
  children: React.ReactNode;
}) {
  return (
    <figure>
      <a href={sitePath(evidencePath + file)} aria-label="Open the screenshot at full size">
        <img src={sitePath(evidencePath + file)} width={width} height={height} alt={alt} loading="lazy" />
      </a>
      <figcaption>{children}</figcaption>
    </figure>
  );
}

export default function ToastDocumentary() {
  const [revolution, revolutionSupport, tovalaOffline, tovalaGroceries, tovalaFaq] = toastSatire.sources;
  return (
    <section className="satire-coda toast-documentary" aria-labelledby="real-world-toast">
      <p className="eyebrow">DOCUMENTARY POSTSCRIPT</p>
      <h2 id="real-world-toast">Meanwhile, in the Real World…</h2>
      <p>The Toast™ Connected Breakfast Platform is fictional. Some of the technological innovations described above, however, are considerably less fictional than readers might reasonably expect.</p>

      <h3>Revolution R180 Connect Smart Toaster</h3>
      <p>Revolution lists a seven-inch colour touchscreen and a Wi-Fi weather forecast on the <a href={revolution.href}>R180 Connect</a>. Its model-specific FAQ says Wi-Fi is optional for toasting and explains how to install an available update from the toaster’s settings. We checked the documentation, not the appliance.</p>
      <DocumentaryImage file="rev-weather.webp" width={900} height={480} alt="Revolution Cooking’s R180 Connect product page describing the Wi-Fi weather forecast.">
        <a href={revolution.href}>Revolution Cooking product page</a>, weather display, captured 19 December 2026.
      </DocumentaryImage>
      <DocumentaryImage file="rev-update.webp" width={1082} height={147} alt="Revolution Cooking’s R180 Connect FAQ shows where to find software updates in Settings.">
        <a href={revolution.href}>Revolution Cooking’s R180 Connect FAQ</a>, software update instructions, captured 19 December 2026. See also <a href={revolutionSupport.href}>Revolution’s general support page</a>.
      </DocumentaryImage>

      <h3>Tovala Smart Oven</h3>
      <p>Tovala says the oven uses Wi-Fi to talk to the app and scan meal codes. Its support pages also document <a href={tovalaGroceries.href}>scanning barcodes on supported groceries</a>. Without Wi-Fi, the buttons on the oven still offer basic modes including Bake, Broil and Toast.</p>
      <DocumentaryImage file="tovala-offline.webp" width={734} height={378} alt="Tovala Support explains which cooking functions still work without Wi-Fi.">
        <a href={tovalaOffline.href}>Tovala Support</a>, offline cooking, captured 19 December 2026. See also <a href={tovalaFaq.href}>Tovala’s oven FAQ</a>.
      </DocumentaryImage>

      <p>Neither manufacturer is being accused of the fictional practices described in this article. Mandatory email verification before ordinary toasting, subscription-based browning levels, discontinued crumpet support and the other absurdities attributed to Toast™ are inventions.</p>
      <p>Reality supplied the ingredients. We merely applied heat.</p>
      <p className="satire-series-note"><em>Technically Bollocks</em> is Toolglass’s recurring examination of the extraordinary lengths to which human ingenuity can be employed to solve problems that did not previously exist.</p>
    </section>
  );
}

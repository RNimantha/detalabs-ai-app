import Image from "next/image";
import { clientLogos, home, type ClientLogo } from "@/content/site";

function Logo({ client }: { client: ClientLogo }) {
  return (
    <li className={`client-logo is-${client.treatment}`}>
      <Image
        unoptimized
        src={client.logo}
        alt={client.wordmark ? "" : client.name}
        width={client.width}
        height={client.height}
      />
      {client.wordmark && <span>{client.wordmark}</span>}
    </li>
  );
}

/** Logo strip under the hero; scrolls right to left and pauses on hover. */
export default function ClientLogos() {
  if (!clientLogos.length) return null;
  // Repeat the short list so one group is wider than the screen, then render the group
  // twice so the -50% animation loops seamlessly. Copies are hidden from assistive tech.
  const group = Array.from({ length: 4 }, () => clientLogos).flat();
  return (
    <section className="client-strip" aria-label={home.clientsLabel}>
      <p className="client-strip-label">{home.clientsLabel}</p>
      <div className="client-strip-viewport">
        <div className="client-strip-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="client-strip-group" aria-hidden={copy === 1 ? true : undefined}>
              {group.map((client, i) => (
                <Logo client={client} key={`${client.name}-${i}`} />
              ))}
            </ul>
          ))}
        </div>
      </div>
      {/* Screen readers get each client once. */}
      <ul className="sr-only">
        {clientLogos.map((client) => (
          <li key={client.name}>{client.name}</li>
        ))}
      </ul>
    </section>
  );
}

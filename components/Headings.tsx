import Image from "next/image";
import { Survey } from "./Brand";

export const kick = "mono mb-[18px] block text-accent";

/** Top of every inner page: navy, or a photo under a navy tint when `image` is given. */
export function PageHeader({ kicker, title, text, label, image }: { kicker: string; title: string; text: string; label: string; image?: string }) {
  return (
    <header className={`relative overflow-hidden ${image ? "flex min-h-[78svh] items-end" : ""}`}>
      {image && (
        <>
          <Image className="object-cover" src={image} alt="" fill preload sizes="100vw" />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,22,44,.72)_0%,rgba(8,22,44,.4)_35%,rgba(8,22,44,.9)_100%)]"
            aria-hidden="true"
          />
        </>
      )}
      <div className="wrap rv relative w-full pt-[clamp(130px,20vh,200px)] pb-[clamp(40px,7vh,72px)]">
        <span className={`${kick} part`}>{kicker}</span>
        <h1 className="display part max-w-[18ch] text-[clamp(2.2rem,5vw,4.2rem)] text-balance">{title}</h1>
        <p className={`part mt-6 max-w-[56ch] text-[1.1rem] ${image ? "text-ink" : "text-muted"}`}>{text}</p>
        <div className="part mt-10">
          <Survey label={label} />
        </div>
      </div>
    </header>
  );
}

/** Heading of a section, with an optional link on the right. */
export function SectionHead({ kicker, title, text, action }: { kicker: string; title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="rv mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
      <div className="part">
        <span className={kick}>{kicker}</span>
        <h2 className="display h2 max-w-[18ch] text-balance">{title}</h2>
        {text && <p className="mt-5 max-w-[52ch] text-muted">{text}</p>}
      </div>
      {action && <div className="part">{action}</div>}
    </div>
  );
}

import Image from "next/image";

type HeadingProps = { eyebrow?: string; title: string; body?: string };

export function SectionHeading({ eyebrow, title, body }: HeadingProps) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {body && <p className="section-copy">{body}</p>}
    </div>
  );
}

export function PageIntro({ eyebrow, title, body, photo }: HeadingProps & {
  photo?: { src: string; alt: string; position?: string };
}) {
  const heading = (
    <header className="hero-panel hero-panel--wide">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="page-title">{title}</h1>
      {body && <p className="page-copy">{body}</p>}
    </header>
  );

  if (!photo) return heading;
  return (
    <div className="interior-stage">
      {heading}
      <div className="interior-photo">
        <Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 760px) 100vw, 46vw" style={{ objectFit: "cover", objectPosition: photo.position }} />
      </div>
    </div>
  );
}

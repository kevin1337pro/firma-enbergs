import Image from "next/image";

import { fotos } from "@/data/gallery";
import styles from "./news.module.css";

export function findNewsPhoto(id: number) {
  const photo = fotos.find((item) => item.id === id);
  if (!photo) throw new Error(`Foto ${id} ist im Bildbestand nicht vorhanden.`);
  return photo;
}

export function NewsPhoto({ id, caption, priority = false, sizes }: {
  id: number;
  caption?: string;
  priority?: boolean;
  sizes: string;
}) {
  const photo = findNewsPhoto(id);
  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
          sizes={sizes} priority={priority} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import ModalImage from "react-modal-image";
import Link from "next/link";

import styles from "./gallery.module.css";

interface Props {
    img_object: any;
    link_path?: string;
    name?: string;
    date?: string;
    interior: boolean;
    count?: number;
}

export default function GalleryItem({
    name,
    date,
    link_path,
    img_object,
    interior,
    count,
}: Props) {
    let large_image,
        medium_image = "";

    if (interior === true) {
        const thumbnail = img_object.ThumbnailUrl;

        const mediumSize =
            img_object.OriginalHeight / img_object.OriginalWidth > 1
                ? "XL"
                : "S";

        medium_image = thumbnail
            .replace("/Th/", `/${mediumSize}/`)
            .replace(/-Th\.jpg$/i, `-${mediumSize}.jpg`);

        large_image = thumbnail
            .replace("/Th/", "/X5/")
            .replace(/-Th\.jpg$/i, "-X5.jpg");
    }

    const display_date = date ? new Date(date) : undefined;

    return (
        <div className={styles.gallery__item}>
            {interior === false ? (
                <>
                    <div className={styles.img__wrapper}>
                        <Link href={`/gallery/${link_path}?page=1`}>
                            <img src={img_object} alt={name} />
                        </Link>
                    </div>
                    <div className={styles.gallery__details}>
                        <div>
                            <h4 className={styles.gallery__name}>{name}</h4>
                            <h5>{count} images</h5>
                        </div>
                        <div className={styles.album__details}>
                            <h5 className={styles.gallery__date}>
                                {display_date?.toLocaleDateString()}
                            </h5>
                        </div>
                    </div>
                </>
            ) : (
                <div
                    className={`${styles.img__wrapper} ${styles.interior__img}`}
                >
                    <ModalImage
                        small={
                            medium_image
                                ? `/api/image?url=${encodeURIComponent(
                                      medium_image
                                  )}`
                                : ""
                        }
                        large={
                            large_image
                                ? `/api/image?url=${encodeURIComponent(
                                      large_image
                                  )}`
                                : undefined
                        }
                    />
                    {/*<a href={large_image} target="_blank">
                        <img src={medium_image} alt="" loading="lazy" />
                    </a>*/}
                </div>
            )}
        </div>
    );
}

import Image, { type ImageProps } from "next/image"

import { workAssets, type WorkAsset } from "@/lib/work-assets"

type Props = Omit<ImageProps, "src" | "width" | "height" | "fill"> & {
  src: WorkAsset
}

/** next/image with the intrinsic size of a pre-cropped design asset filled in. */
export function Img({ src, alt, ...rest }: Props) {
  const [width, height] = workAssets[src]
  return <Image src={src} width={width} height={height} alt={alt} {...rest} />
}

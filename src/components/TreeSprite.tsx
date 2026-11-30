import { Image } from "react-native"
import Tree, { TreeKind } from "@/components/Tree"
import Decor from "@/components/Decor"
import { treeImages } from "@/constants/treeImages"
import { DecorKind, isDecor } from "@/constants/shop"

export default function TreeSprite({
  kind,
  size
}: {
  kind: TreeKind | DecorKind
  size: number
}) {
  const src = treeImages[kind]
  if (src) {
    return (
      <Image
        source={src}
        style={{ width: size, height: size * 1.25 }}
        resizeMode="contain"
      />
    )
  }
  if (isDecor(kind)) return <Decor kind={kind} size={size} />
  return <Tree kind={kind} size={size} />
}
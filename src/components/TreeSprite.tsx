import { Image } from "react-native"
import Tree, { TreeKind } from "@/components/Tree"
import { treeImages } from "@/constants/treeImages"

export default function TreeSprite({
  kind,
  size
}: {
  kind: TreeKind
  size: number
}) {
  const src = treeImages[kind]
  if (!src) return <Tree kind={kind} size={size} />
  return (
    <Image
      source={src}
      style={{ width: size, height: size * 1.25 }}
      resizeMode="contain"
    />
  )
}
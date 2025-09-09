import { getFileTree } from '@/lib/markdown'
import HomeClient from './HomeClient'

export default function Home() {
  const fileTree = getFileTree()

  return <HomeClient fileTree={fileTree} />
}

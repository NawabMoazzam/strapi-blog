import Link from 'next/link'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
 
export default function NotFound() {
  return (
    <Empty className='h-screen w-screen absolute top-0'>
      <EmptyHeader>
        <EmptyTitle className='font-extrabold text-5xl'>404 - Not Found</EmptyTitle>
        <EmptyDescription>
          The page you&apos;re looking for doesn&apos;t exist. Try searching for
          something else.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <EmptyDescription>
          <Link href="/">Returned to Home Page</Link>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
  )
}
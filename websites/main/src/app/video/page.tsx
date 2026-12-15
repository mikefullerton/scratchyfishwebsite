import { VideoItem } from '@/components/Cards'
import { Page } from '@/components/Page'
import { videos } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({ title: 'Video', path: '/video/' })

export default function VideoPage() {
  return (
    <Page title="Video" subtitle="Watch">
      {videos.length > 0 ? (
        <div className="video-gallery">
          {videos.map((video) => (
            <VideoItem key={video.youtube_id} video={video} />
          ))}
        </div>
      ) : (
        <p className="no-content">Videos coming soon!</p>
      )}
    </Page>
  )
}

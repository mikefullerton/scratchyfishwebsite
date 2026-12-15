import type { Metadata } from 'next'
import Link from 'next/link'
import { VideoItem } from '@/components/Cards'
import { Page } from '@/components/Page'
import { CONTACT_EMAIL, videos, type Video } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

const DESCRIPTION =
  'Scratchy Fish is looking for a front person: a vocal showcase backed by an incredibly talented band with deep jazz roots. Campbell, CA.'

// Reached only by its shared link: nothing on the site links here, the sitemap leaves it
// out, and search engines are told not to list it. The link preview still works.
export const metadata: Metadata = {
  ...pageMetadata({ title: 'Vocalist Wanted', path: '/vocalist/', description: DESCRIPTION }),
  description: DESCRIPTION,
  robots: { index: false, follow: true },
}

const EXAMPLE: Video = {
  title: 'The Bad Plus: Lithium',
  youtube_id: '7nFS30KBFuc',
  description: 'The Nirvana song, from For All I Care, the album the trio made with singer Wendy Lewis.',
}

/** Our own recordings of songs that had a singer before we got to them. */
const OURS = ['uuJB8g0NWa4', 'CkuTUFnVBO4']

export default function VocalistPage() {
  return (
    <Page title="Vocalist Wanted" subtitle="Scratchy Fish is looking for a front person">
      <div className="post-single post-body">
        <p>
          We&rsquo;re looking for a front person. This is a vocal showcase: you out front, backed by an incredibly
          talented band with deep jazz roots.
        </p>
        <p>
          Scratchy Fish is a jazz rock band from San Jose: keys, guitar, bass, drums and saxophones. Until now
          we&rsquo;ve been an instrumental, groove-oriented band. We&rsquo;re keeping that core sound and building the
          show around a singer.
        </p>

        <h2>What we play</h2>
        <p>
          Jazz-influenced covers of popular songs by Radiohead, David Bowie, Echo &amp; the Bunnymen, Tears for Fears
          and others like them.
        </p>
        <p>
          We pick songs people recognize instantly, then play them in a way they haven&rsquo;t heard before. We want
          someone to hear a song they&rsquo;ve known for years, find something new in it, and be moved by it.
          That&rsquo;s the job, for the band and for you.
        </p>
        <p>We may keep a few instrumentals in the set, but most of it will be songs with you singing.</p>

        <h2>The closest example</h2>
        <p>
          This is The Bad Plus with singer Wendy Lewis, and it&rsquo;s the closest example we&rsquo;ve found of what we
          want to do: a jazz-influenced band and a vocalist performing their own version of a song everybody knows.
        </p>
        <p>
          It&rsquo;s only an example of the idea. We sound completely different, and we&rsquo;re not trying to sound
          like The Bad Plus. We want to make our own versions, with our sound and your voice.
        </p>
      </div>

      <div className="video-gallery">
        <VideoItem video={EXAMPLE} />
      </div>

      <div className="post-single post-body">
        <h2>The role</h2>
        <ul>
          <li>Front the band. You sing lead, you connect with the audience, and the show is built around you.</li>
          <li>Help choose the songs and shape the arrangements around your voice.</li>
          <li>Rehearse with us every Wednesday, 6&ndash;9pm, in Campbell, CA.</li>
        </ul>

        <h2>You might be a good fit if</h2>
        <ul>
          <li>You&rsquo;re at home in the spotlight and can hold a room.</li>
          <li>You can make a well-known song your own instead of copying the record.</li>
          <li>You like singing with players who listen, improvise and respond to what you do.</li>
          <li>You can be in Campbell on Wednesday nights.</li>
        </ul>
        <p>
          It would also help if you play an instrument, since we may still do the occasional instrumental. It&rsquo;s not
          a requirement.
        </p>

        <h2>What about gigs?</h2>
        <p>
          To be determined. We don&rsquo;t have a calendar to show you yet, and that&rsquo;s a big part of why
          we&rsquo;re making this change. You&rsquo;d be joining at the start of it.
        </p>

        <h2>Hear the band</h2>
        <p>
          We recorded both of these as instrumentals. Try singing over them. There&rsquo;s more on the{' '}
          <Link href="/video">video page</Link>.
        </p>
      </div>

      <div className="video-gallery">
        {videos
          .filter((video) => OURS.includes(video.youtube_id))
          .map((video) => (
            <VideoItem key={video.youtube_id} video={video} />
          ))}
      </div>

      <div className="post-single post-body">
        <h2>Get in touch</h2>
        <p>Send us an email with:</p>
        <ul>
          <li>A recording or video of you singing. A phone recording is fine.</li>
          <li>A little about you, including any instruments you play.</li>
          <li>Two or three popular songs you&rsquo;d love to sing with a band like this.</li>
        </ul>
        <a href={`mailto:${CONTACT_EMAIL}?subject=Vocalist`} className="btn">
          {CONTACT_EMAIL}
        </a>
      </div>
    </Page>
  )
}

import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { PageHeader, SoftCard, Note, Chip } from '@/components/ui-kit/Primitives';
import FavouriteButton from '@/components/FavouriteButton';
import { VIDEO_CATEGORIES, videoSearchUrl } from '@/data/videos';
import { IMAGES, IMAGE_ALTS } from '@/lib/images';

const CATEGORY_IMAGE = {
  'menstrual-education': { src: IMAGES.friends, alt: IMAGE_ALTS.friends },
  'beginner-yoga': { src: IMAGES.yoga, alt: IMAGE_ALTS.yoga },
  stretching: { src: IMAGES.yoga, alt: IMAGE_ALTS.yoga },
  fitness: { src: IMAGES.walking, alt: IMAGE_ALTS.walking },
  relaxation: { src: IMAGES.comfort, alt: IMAGE_ALTS.comfort },
  menopause: { src: IMAGES.lifeStage, alt: IMAGE_ALTS.lifeStage },
};

export default function Videos() {
  const [active, setActive] = useState(VIDEO_CATEGORIES[0].id);
  const category = VIDEO_CATEGORIES.find((c) => c.id === active) || VIDEO_CATEGORIES[0];
  const image = CATEGORY_IMAGE[category.id];

  return (
    <div>
      <PageHeader
        eyebrow="Video library"
        title="Watch, follow along, or just listen"
        description="BLOSSOM does not embed third-party players, because videos move and disappear. Each card opens a YouTube search for that exact topic instead, so nothing here can break."
        tone="lilac"
      />

      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Video categories">
        {VIDEO_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active === item.id}
            aria-controls="video-panel"
            onClick={() => setActive(item.id)}
            className={`min-h-[42px] rounded-full px-4 text-xs font-semibold transition ${
              active === item.id ? 'bg-plum text-cream' : 'bg-white text-plum ring-1 ring-border hover:ring-rose'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div id="video-panel" role="tabpanel" className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <div className="overflow-hidden rounded-[1.7rem] bg-white p-2 shadow-soft">
          <Image src={image.src} alt={image.alt} fittingType="fill" className="aspect-[4/3] w-full rounded-[1.4rem]" />
          <p className="px-3 py-3 text-[0.74rem] leading-relaxed text-ink">
            Illustration, not a video thumbnail. The links open YouTube in a new tab.
          </p>
        </div>

        <div className="space-y-3">
          {category.videos.map((video) => (
            <SoftCard key={video.id} className="!p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Chip tone="blossom">{category.label}</Chip>
                  <h2 className="mt-2 text-[1.05rem] font-semibold leading-snug">{video.title}</h2>
                  <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink">{video.note}</p>
                </div>
                <FavouriteButton id={`video-${video.id}`} label={video.title} />
              </div>
              <a
                href={videoSearchUrl(video.query)}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-secondary mt-3 w-full text-xs"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Open YouTube search
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </SoftCard>
          ))}
        </div>
      </div>

      <Note tone="peach">
        BLOSSOM has not reviewed or endorsed any individual video or creator. Check that a video comes from a qualified
        source before acting on health information, and stop any movement that causes pain.
      </Note>
    </div>
  );
}

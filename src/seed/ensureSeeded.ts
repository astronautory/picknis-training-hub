import { getPayload, type Payload } from 'payload'
import config from '@payload-config'

let seedPromise: Promise<void> | null = null

function mergeRowIds<T extends Record<string, unknown>>(
  existingRows: Array<{ id?: string | null }> | null | undefined,
  nextRows: T[],
): Array<T & { id?: string }> {
  return nextRows.map((row, idx) => {
    const id = existingRows?.[idx]?.id
    return id ? { ...row, id } : row
  })
}

async function updateLocalizedGlobal(
  payload: Payload,
  slug: 'site-settings' | 'home-content',
  enData: Record<string, unknown>,
  viData: Record<string, unknown>,
) {
  const enResult = await payload.updateGlobal({
    slug,
    locale: 'en',
    data: enData as never,
  })

  // Preserve Payload array row IDs so localized subfields don't overwrite EN rows
  const mergedVi: Record<string, unknown> = { ...viData }
  const enRecord = enResult as unknown as Record<string, unknown>

  for (const key of Object.keys(mergedVi)) {
    const viVal = mergedVi[key]
    const enVal = enRecord[key]
    if (Array.isArray(viVal) && Array.isArray(enVal)) {
      mergedVi[key] = viVal.map((item, idx) => {
        const existingItem = enVal[idx] as Record<string, unknown> | undefined
        if (!existingItem || typeof item !== 'object' || item === null) return item
        const nextItem: Record<string, unknown> = { ...item }
        if (typeof existingItem.id === 'string') {
          nextItem.id = existingItem.id
        }
        // Handle nested `bullets` array inside `systemPillars`
        for (const subKey of Object.keys(nextItem)) {
          if (Array.isArray(nextItem[subKey]) && Array.isArray(existingItem[subKey])) {
            nextItem[subKey] = mergeRowIds(
              existingItem[subKey] as Array<{ id?: string | null }>,
              nextItem[subKey] as Array<Record<string, unknown>>,
            )
          }
        }
        return nextItem
      })
    }
  }

  await payload.updateGlobal({
    slug,
    locale: 'vi',
    data: mergedVi as never,
  })
}

export async function runSeed(force = false): Promise<void> {
  const payload = await getPayload({ config })

  const existingCoaches = await payload.count({ collection: 'coaches' })
  if (!force && existingCoaches.totalDocs > 0) {
    return
  }

  // 1. Seed Site Settings (EN + VI)
  await updateLocalizedGlobal(
    payload,
    'site-settings',
    {
      siteName: 'Picknis Pickleball',
      email: 'picknis.pb@gmail.com',
      phoneDisplay: '+84 93 873 77 48',
      whatsappNumber: '84938737748',
      whatsappPrefill: "Hi Picknis! I'd like to book a pickleball session.",
      showFloatingWhatsapp: true,
      instagramHandle: '@picknis.pb',
      instagramUrl: 'https://www.instagram.com/picknis.pb',
      facebookUrl: 'https://www.facebook.com/profile.php?id=61565519251848',
      locationLabel: 'Vietnam',
      mainCourtName: 'MSC Sport Complex',
      mainCourtAddress: '80A Le Huu Kieu, Binh Trung Ward, Ho Chi Minh City',
      mainCourtMapEmbedUrl:
        'https://maps.google.com/maps?q=MSC+Sport+Complex+80A+Le+Huu+Kieu&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mainCourtGoogleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=MSC+Sport+Complex+80A+Le+Huu+Kieu',
      crmEmbedTitle: 'Booking Request',
      crmEmbedSubtitle:
        'Submit your training or court session request through our CRM form, or message us directly on WhatsApp for immediate scheduling.',
      crmEmbedMode: 'iframe_url',
      crmEmbedUrl: 'https://picknis-os-qa.b-n-s.workers.dev/?request=a44b05dead0a448dac515ac6d2bebb06',
      crmEmbedHeight: 780,
      seoTitle: 'Picknis Training Hub | Pickleball Vietnam',
      seoDescription:
        'Picknis Training Hub | Pickleball Vietnam — Structured coaching, fair tournaments, and social play for every level.',
    },
    {
      siteName: 'Picknis Pickleball',
      email: 'picknis.pb@gmail.com',
      phoneDisplay: '+84 93 873 77 48',
      whatsappNumber: '84938737748',
      whatsappPrefill: 'Chào Picknis! Mình muốn đặt lịch tập pickleball.',
      showFloatingWhatsapp: true,
      instagramHandle: '@picknis.pb',
      instagramUrl: 'https://www.instagram.com/picknis.pb',
      facebookUrl: 'https://www.facebook.com/profile.php?id=61565519251848',
      locationLabel: 'Việt Nam',
      mainCourtName: 'MSC Sport Complex',
      mainCourtAddress: '80A Le Huu Kieu, Binh Trung Ward, Ho Chi Minh City',
      mainCourtMapEmbedUrl:
        'https://maps.google.com/maps?q=MSC+Sport+Complex+80A+Le+Huu+Kieu&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mainCourtGoogleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=MSC+Sport+Complex+80A+Le+Huu+Kieu',
      crmEmbedTitle: 'Yêu cầu đặt lịch tập',
      crmEmbedSubtitle:
        'Gửi yêu cầu đặt sân hoặc lịch tập trực tiếp qua form CRM bên dưới, hoặc nhắn WhatsApp để được sắp lịch nhanh nhất.',
      crmEmbedMode: 'iframe_url',
      crmEmbedUrl: 'https://picknis-os-qa.b-n-s.workers.dev/?request=a44b05dead0a448dac515ac6d2bebb06',
      crmEmbedHeight: 780,
      seoTitle: 'Picknis Training Hub | Pickleball Vietnam',
      seoDescription:
        'Picknis Training Hub | Pickleball Vietnam — Đào tạo bài bản, giải đấu công bằng và sân chơi kết nối cho mọi trình độ.',
    },
  )

  // 2. Seed HomeContent (EN + VI)
  await updateLocalizedGlobal(
    payload,
    'home-content',
    {
      heroSubline1: 'Structured trainings.',
      heroSubline2: 'Clear competition pathways.',
      heroSubline3: 'A community built to grow with you.',
      heroVideoUrl: '/media/hero-bg.mp4',
      heroPosterUrl: '/images/hero-poster.png',
      stats: [
        { value: '2,500+', label: 'Players coached & active' },
        { value: '80+', label: 'Workshop players' },
        { value: '50+', label: 'International clients' },
        { value: '1,900+', label: 'Sessions delivered' },
        { value: '423K+', label: 'Content views' },
        { value: '25+', label: 'Podium finishes' },
      ],
      homeAboutTitle: 'Building players from day one',
      homeAboutBody:
        'Picknis Training Hub is a pickleball training and community platform in Vietnam. We help players develop real skills through structured coaching, organized training sessions, and competitive tournaments.',
      homeAboutFallbackImage: '/images/about-court.jpg',
      systemPillars: [
        {
          title: 'Player development',
          description:
            'Professional pickleball coaching designed to help players improve technique, strategy, and match performance.',
          bullets: [
            { text: '1-on-1 coaching' },
            { text: 'Group clinics & training sessions' },
          ],
          fallbackImage: '/images/system-development.jpg',
        },
        {
          title: 'Community & social play',
          description:
            'Picknis offers social play designed to create a welcoming and competitive environment.',
          bullets: [
            { text: 'Socials' },
            { text: 'Open play' },
            { text: 'Community events' },
          ],
          fallbackImage: '/images/system-community.jpg',
        },
        {
          title: 'Fair competitions',
          description:
            'Improve your game through structured competition designed for fair matches and meaningful improvement.',
          bullets: [
            { text: 'Picknis Showdown tournaments' },
            { text: 'Round robins' },
          ],
          fallbackImage: '/images/system-competition.jpg',
        },
        {
          title: 'Competitive team',
          description:
            'Picknis supports athletes training for higher-level competition.',
          bullets: [
            { text: 'High-performance training sessions' },
            { text: 'Tournament preparation programs' },
          ],
          fallbackImage: '/images/system-team.jpg',
        },
      ],
      methodPillars: [
        { title: 'Technical skills', description: '' },
        { title: 'Mental strength', description: '' },
        { title: 'Game strategy', description: '' },
        { title: 'Match performance', description: '' },
      ],
      journeyStages: [
        { stepNumber: '01', title: 'Beginner', description: '' },
        { stepNumber: '02', title: 'Intermediate', description: '' },
        { stepNumber: '03', title: 'Competitive', description: '' },
        { stepNumber: '04', title: 'Professional', description: '' },
      ],
      aboutHeroQuote:
        'Every player starts somewhere. We make sure they don’t stay there.',
      aboutSections: [
        {
          eyebrow: 'THE WHY',
          title: 'It started with a gap',
          body: 'Pickleball grew rapidly in Vietnam, yet many players got stuck hitting casually without structure, direction, or a clear development path. Picknis was created to bridge that gap.',
        },
        {
          eyebrow: 'THE SYSTEM',
          title: 'Built with purpose',
          body: 'Our coaching team aligns under one training standard—combining technical clarity, measurable DUPR progression, and fair competition formats so every hour on court counts.',
        },
        {
          eyebrow: 'THE EXPERIENCE',
          title: 'Where you grow',
          body: 'Whether you are picking up a paddle for the first time or preparing for a podium finish, Picknis brings together players across levels and backgrounds around genuine improvement.',
        },
      ],
    },
    {
      heroSubline1: 'Huấn luyện bài bản.',
      heroSubline2: 'Lộ trình thi đấu rõ ràng.',
      heroSubline3: 'Cộng đồng đồng hành phát triển cùng bạn.',
      heroVideoUrl: '/media/hero-bg.mp4',
      heroPosterUrl: '/images/hero-poster.png',
      stats: [
        { value: '2,500+', label: 'Học viên & người chơi' },
        { value: '80+', label: 'Học viên workshop' },
        { value: '50+', label: 'Khách quốc tế' },
        { value: '1,900+', label: 'Buổi tập đã tổ chức' },
        { value: '423K+', label: 'Lượt xem nội dung' },
        { value: '25+', label: 'Giải thưởng podium' },
      ],
      homeAboutTitle: 'Xây nền tảng vững chắc từ ngày đầu',
      homeAboutBody:
        'Picknis Training Hub là nền tảng huấn luyện và cộng đồng Pickleball tại Việt Nam. Chúng tôi giúp người chơi phát triển kỹ năng thực chất thông qua huấn luyện chuyên nghiệp, giáo án có hệ thống và các giải đấu công bằng.',
      homeAboutFallbackImage: '/images/about-court.jpg',
      systemPillars: [
        {
          title: 'Phát triển người chơi',
          description:
            'Huấn luyện Pickleball chuyên nghiệp giúp cải thiện kỹ thuật, chiến thuật và bản lĩnh thi đấu.',
          bullets: [
            { text: 'Huấn luyện 1 kèm 1' },
            { text: 'Lớp nhóm & giáo án theo trình độ' },
          ],
          fallbackImage: '/images/system-development.jpg',
        },
        {
          title: 'Cộng đồng & Giao lưu',
          description:
            'Sân chơi social cởi mở nhưng vẫn giữ tính cạnh tranh lành mạnh và kết nối.',
          bullets: [
            { text: 'Buổi giao lưu Socials' },
            { text: 'Open Play phân trình độ' },
            { text: 'Sự kiện cộng đồng' },
          ],
          fallbackImage: '/images/system-community.jpg',
        },
        {
          title: 'Giải đấu công bằng',
          description:
            'Nâng trình qua các giải đấu có phân hạng rõ ràng để mọi trận đấu đều chất lượng.',
          bullets: [
            { text: 'Giải Picknis Showdown' },
            { text: 'Round Robin hàng tuần' },
          ],
          fallbackImage: '/images/system-competition.jpg',
        },
        {
          title: 'Đội tuyển thi đấu',
          description:
            'Đồng hành cùng vận động viên hướng đến các giải đấu cấp độ cao.',
          bullets: [
            { text: 'Tập luyện cường độ cao' },
            { text: 'Chương trình chuẩn bị giải đấu' },
          ],
          fallbackImage: '/images/system-team.jpg',
        },
      ],
      methodPillars: [
        { title: 'Kỹ thuật chuẩn xác', description: '' },
        { title: 'Tâm lý vững vàng', description: '' },
        { title: 'Chiến thuật thi đấu', description: '' },
        { title: 'Hiệu suất thực chiến', description: '' },
      ],
      journeyStages: [
        { stepNumber: '01', title: 'Người mới (Beginner)', description: '' },
        { stepNumber: '02', title: 'Trung cấp (Intermediate)', description: '' },
        { stepNumber: '03', title: 'Thi đấu (Competitive)', description: '' },
        { stepNumber: '04', title: 'Chuyên nghiệp (Pro)', description: '' },
      ],
      aboutHeroQuote:
        'Mọi người chơi đều bắt đầu từ vạch xuất phát. Chúng tôi giúp bạn không dậm chân tại chỗ.',
      aboutSections: [
        {
          eyebrow: 'LÝ DO RA ĐỜI',
          title: 'Bắt đầu từ một khoảng trống',
          body: 'Pickleball phát triển rất nhanh tại Việt Nam, nhưng nhiều người chơi bị chững lại vì tập tự phát, thiếu định hướng và lộ trình rõ ràng. Picknis ra đời để giải quyết đúng khoảng trống đó.',
        },
        {
          eyebrow: 'HỆ THỐNG',
          title: 'Xây dựng có chủ đích',
          body: 'Đội ngũ HLV cùng vận hành theo một chuẩn huấn luyện thống nhất — kết hợp kỹ thuật rõ ràng, theo dõi tiến bộ qua DUPR và giải đấu minh bạch để mỗi giờ trên sân đều giá trị.',
        },
        {
          eyebrow: 'TRẢI NGHIỆM',
          title: 'Nơi bạn thật sự tiến bộ',
          body: 'Dù bạn mới cầm vợt lần đầu hay đang chuẩn bị tranh huy chương, Picknis kết nối người chơi ở mọi trình độ xoay quanh mục tiêu chung: chơi hay hơn mỗi ngày.',
        },
      ],
    },
  )

  // 3. Seed Coaches (All 7 coaches unified cleanly)
  const coachesSeed = [
    {
      slug: 'trong-picknis',
      name: 'Trọng Picknis',
      dupr: '4.88 (Peak: 5.2)',
      fallbackImage: '/images/coaches/trong-full.jpg',
      fallbackHoverImage: '/images/coaches/trong-half.jpg',
      isActive: true,
      activeNow: true,
      featuredOnHome: true,
      order: 1,
      en: {
        specialty: 'Game Strategy & Decision-Making',
        tagline: 'Train smarter and build match awareness.',
        languages: 'English, Vietnamese',
        highlights: [
          { text: 'Shot selection & decision-making under pressure' },
          { text: 'Reading opponents & anticipating plays' },
          { text: 'Identifying & fixing tactical weak spots' },
        ],
      },
      vi: {
        specialty: 'Chiến thuật & Ra quyết định',
        tagline: 'Tập thông minh hơn và nâng cao tư duy trận đấu.',
        languages: 'Tiếng Anh, Tiếng Việt',
        highlights: [
          { text: 'Lựa chọn cú đánh & ra quyết định dưới áp lực' },
          { text: 'Đọc vị đối thủ & phán đoán tình huống' },
          { text: 'Nhận diện và khắc phục điểm yếu chiến thuật' },
        ],
      },
    },
    {
      slug: 'coach-easton',
      name: 'Coach Easton',
      dupr: '5.587 (Peak: 5.62)',
      fallbackImage: '/images/coaches/easton-portrait.jpg',
      isActive: true,
      activeNow: false,
      featuredOnHome: true,
      order: 8,
      en: {
        specialty: 'Aggressive Play & Point Construction',
        tagline: 'Build an attacking game with smarter shot selection.',
        languages: 'English, Chinese',
        highlights: [
          { text: 'Flicks & fast-hands counters at the net' },
          { text: 'Two-handed backhand dinks, speedups & drives' },
          { text: 'Point construction for competitive doubles & singles' },
        ],
      },
      vi: {
        specialty: 'Lối chơi tấn công & Xây dựng điểm',
        tagline: 'Xây dựng lối đánh chủ động với lựa chọn cú đánh sắc bén.',
        languages: 'Tiếng Anh, Tiếng Trung',
        highlights: [
          { text: 'Kỹ thuật flick và phản xạ tay nhanh trên lưới' },
          { text: 'Dink trái hai tay, speed-up và drive uy lực' },
          { text: 'Tổ chức thế trận cho cả đánh đôi và đánh đơn' },
        ],
      },
    },
    {
      slug: 'coach-tim',
      name: 'Coach Tim',
      dupr: '5.2 (Peak: 5.5)',
      fallbackImage: '/images/coaches/tim-portrait.jpg',
      isActive: true,
      activeNow: false,
      featuredOnHome: true,
      order: 7,
      en: {
        specialty: 'Consistency & Control',
        tagline: 'Build a reliable game that holds under pressure.',
        languages: 'English, Chinese',
        highlights: [
          { text: 'Drives & drops to transition smoothly to the kitchen' },
          { text: 'Resets & control under high-pace pressure' },
          { text: 'Clean repeatable technique & efficient body mechanics' },
        ],
      },
      vi: {
        specialty: 'Sự ổn định & Kiểm soát bóng',
        tagline: 'Xây dựng lối chơi chắc chắn, vững vàng trước áp lực.',
        languages: 'Tiếng Anh, Tiếng Trung',
        highlights: [
          { text: 'Phối hợp drive & drop để lên lưới mượt mà' },
          { text: 'Kỹ năng reset và kiểm soát bóng tốc độ cao' },
          { text: 'Động tác gọn, lặp lại ổn định và tối ưu thể lực' },
        ],
      },
    },
    {
      slug: 'coach-max',
      name: 'Coach Max',
      dupr: '4.879 (Peak: 5.2)',
      fallbackImage: '/images/coaches/max-full.jpg',
      fallbackHoverImage: '/images/coaches/max-half.jpg',
      isActive: true,
      activeNow: true,
      featuredOnHome: true,
      order: 2,
      en: {
        specialty: 'Kitchen Control & Footwork',
        tagline: 'Build confidence and control at the net.',
        languages: 'English, Chinese',
        highlights: [
          { text: 'Technique refinement & efficient split-step footwork' },
          { text: 'Patient kitchen control & applying pressure with strengths' },
          { text: 'Focused skill progression for match confidence' },
        ],
      },
      vi: {
        specialty: 'Kiểm soát Kitchen & Di chuyển chân',
        tagline: 'Tạo sự tự tin và làm chủ khu vực trên lưới.',
        languages: 'Tiếng Anh, Tiếng Trung',
        highlights: [
          { text: 'Tinh chỉnh kỹ thuật & bộ chân split-step hiệu quả' },
          { text: 'Kiểm soát kitchen kiên nhẫn và tạo áp lực đúng lúc' },
          { text: 'Rèn kỹ năng trọng tâm để tự tin vào trận' },
        ],
      },
    },
    {
      slug: 'coach-joan',
      name: 'Coach Joan',
      dupr: '4.4',
      fallbackImage: '/images/coaches/joan-portrait.jpg',
      isActive: true,
      activeNow: false,
      featuredOnHome: true,
      order: 9,
      en: {
        specialty: 'Confidence & Aggressive Foundations',
        tagline: 'Develop consistency and learn when to attack.',
        languages: 'English, Indonesian',
        highlights: [
          { text: 'Consistency built through structured progressive drills' },
          { text: 'Recognizing green-light moments to attack' },
          { text: 'Turning solid fundamentals into match results' },
        ],
      },
      vi: {
        specialty: 'Nền tảng vững & Tấn công đúng thời điểm',
        tagline: 'Rèn sự ổn định và nhận biết thời cơ dứt điểm.',
        languages: 'Tiếng Anh, Tiếng Indonesia',
        highlights: [
          { text: 'Xây sự ổn định qua các bài drill có cấu trúc' },
          { text: 'Nhận diện đúng thời điểm để tăng tốc tấn công' },
          { text: 'Biến nền tảng cơ bản thành hiệu quả thực chiến' },
        ],
      },
    },
    {
      slug: 'coach-carlos',
      name: 'Coach Carlos',
      dupr: 'Peak: 5.2',
      fallbackImage: '/images/coaches/carlos-full.jpg',
      fallbackHoverImage: '/images/coaches/carlos-half.jpg',
      isActive: true,
      activeNow: true,
      featuredOnHome: true,
      order: 3,
      en: {
        specialty: 'Advance Strategy Coach · High-Speed Play & Match Adaptation',
        tagline: 'Train at a competitive pace with real-game scenarios.',
        languages: 'English, Spanish',
        highlights: [
          { text: 'Volleys' },
          { text: 'Counters' },
          { text: 'Resets' },
          { text: 'Mid court transition game' },
        ],
      },
      vi: {
        specialty: 'HLV Chiến thuật Nâng cao · Tốc độ cao & Thích ứng trận đấu',
        tagline: 'Tập luyện ở nhịp độ thi đấu với tình huống thực tế.',
        languages: 'Tiếng Anh, Tiếng Tây Ban Nha',
        highlights: [
          { text: 'Volley trên lưới' },
          { text: 'Phản công (Counters)' },
          { text: 'Kỹ năng Reset' },
          { text: 'Chuyển trạng thái giữa sân (Mid court transition)' },
        ],
      },
    },
    {
      slug: 'coach-van',
      name: 'Coach Van',
      dupr: '[TBU]',
      fallbackImage: '/images/coaches/van-full.jpg',
      fallbackHoverImage: '/images/coaches/van-half.jpg',
      isActive: true,
      activeNow: true,
      featuredOnHome: true,
      order: 4,
      en: {
        specialty: '[TBU] Fundamentals & Match Play Coaching',
        tagline: '[TBU] Building consistent rallies, footwork, and court confidence.',
        languages: '[TBU] Vietnamese, English',
        highlights: [
          { text: '[TBU] Groundstroke consistency & third-shot drop mechanics' },
          { text: '[TBU] Doubles positioning & kitchen-line transitions' },
          { text: '[TBU] Structured drill progression for developing players' },
        ],
      },
      vi: {
        specialty: '[TBU] Nền tảng kỹ thuật & Thực chiến',
        tagline: '[TBU] Xây dựng sự ổn định, bộ chân và sự tự tin trên sân.',
        languages: '[TBU] Tiếng Việt, Tiếng Anh',
        highlights: [
          { text: '[TBU] Ổn định cú đánh nền & kỹ thuật drop shot thứ 3' },
          { text: '[TBU] Di chuyển đánh đôi & chuyển trạng thái lên kitchen' },
          { text: '[TBU] Lộ trình bài tập drill cho người chơi đang lên trình' },
        ],
      },
    },
    {
      slug: 'coach-ngoc',
      name: 'Coach Ngoc',
      dupr: '[TBU]',
      fallbackImage: '/images/coaches/ngoc-full.jpg',
      fallbackHoverImage: '/images/coaches/ngoc-half.jpg',
      isActive: true,
      activeNow: true,
      featuredOnHome: true,
      order: 5,
      en: {
        specialty: '[TBU] Footwork, Control & Doubles Strategy',
        tagline: '[TBU] Focused coaching on smart shot selection and net control.',
        languages: '[TBU] Vietnamese, English',
        highlights: [
          { text: '[TBU] Soft-game dinking patterns & patience at the net' },
          { text: '[TBU] Anticipation, split-step timing & court coverage' },
          { text: '[TBU] Practical match-play feedback for competitive games' },
        ],
      },
      vi: {
        specialty: '[TBU] Bộ chân, Kiểm soát & Chiến thuật Đôi',
        tagline: '[TBU] Huấn luyện tập trung vào chọn cú đánh thông minh và làm chủ lưới.',
        languages: '[TBU] Tiếng Việt, Tiếng Anh',
        highlights: [
          { text: '[TBU] Bài đánh dink mềm & kiểm soát nhịp trên lưới' },
          { text: '[TBU] Phán đoán, nhịp split-step & bao sân hiệu quả' },
          { text: '[TBU] Phân tích tình huống thực tế cho các trận đấu' },
        ],
      },
    },
    {
      slug: 'coach-sang',
      name: 'Coach Sang',
      dupr: '[TBU]',
      fallbackImage: '/images/coaches/sang-full.jpg',
      fallbackHoverImage: '/images/coaches/sang-half.jpg',
      isActive: true,
      activeNow: true,
      featuredOnHome: true,
      order: 6,
      en: {
        specialty: '[TBU] Dynamic Drills & Competitive Conditioning',
        tagline: '[TBU] High-energy sessions designed for sharper pace and consistency.',
        languages: '[TBU] Vietnamese, English',
        highlights: [
          { text: '[TBU] Fast-hands volleys & reaction drills at the kitchen line' },
          { text: '[TBU] Attacking drives, speed-ups & counter-punching' },
          { text: '[TBU] Point-play intensity & endurance on court' },
        ],
      },
      vi: {
        specialty: '[TBU] Bài tập Tốc độ & Thể lực Thi đấu',
        tagline: '[TBU] Buổi tập giàu năng lượng giúp cải thiện tốc độ tay và độ ổn định.',
        languages: '[TBU] Tiếng Việt, Tiếng Anh',
        highlights: [
          { text: '[TBU] Phản xạ tay nhanh & volley áp sát vạch kitchen' },
          { text: '[TBU] Kỹ thuật drive tấn công, speed-up & phản công' },
          { text: '[TBU] Duy trì cường độ và sức bền trong trận đấu' },
        ],
      },
    },
    {
      slug: 'coach-huy',
      name: 'Coach Huy',
      dupr: '3.83',
      fallbackImage: '/images/coaches/huy-portrait.jpg',
      isActive: true,
      activeNow: false,
      featuredOnHome: false,
      order: 10,
      en: {
        specialty: 'Core Skills & Consistency',
        tagline: 'Strong fundamentals for beginners and advancing players.',
        languages: 'Vietnamese, English',
        highlights: [
          { text: 'Solid dinks, clears, and third-shot drops' },
          { text: 'Court positioning confidence & doubles spacing' },
          { text: 'Proper paddle mechanics, grip, and game rules' },
        ],
      },
      vi: {
        specialty: 'Kỹ năng cốt lõi & Độ ổn định',
        tagline: 'Nền tảng vững chắc cho người mới và người đang lên trình.',
        languages: 'Tiếng Việt, Tiếng Anh',
        highlights: [
          { text: 'Cú dink, lob và drop shot ổn định' },
          { text: 'Di chuyển vị trí sân & phối hợp đánh đôi' },
          { text: 'Chuẩn hóa cách cầm vợt, động tác và luật chơi' },
        ],
      },
    },
  ]

  for (const c of coachesSeed) {
    const created = await payload.create({
      collection: 'coaches',
      locale: 'en',
      data: {
        name: c.name,
        slug: c.slug,
        dupr: c.dupr,
        fallbackImage: c.fallbackImage,
        fallbackHoverImage: 'fallbackHoverImage' in c ? c.fallbackHoverImage : null,
        isActive: c.isActive,
        activeNow: c.activeNow,
        featuredOnHome: c.featuredOnHome,
        order: c.order,
        ...c.en,
      },
    })
    await payload.update({
      collection: 'coaches',
      id: created.id,
      locale: 'vi',
      data: {
        ...c.vi,
        highlights: mergeRowIds(created.highlights, c.vi.highlights),
      },
    })
  }

  // 4. Seed Programs (4 programs)
  const programsSeed = [
    {
      slug: 'premium-1-on-1-coaching',
      category: 'coaching' as const,
      fallbackImage: '/images/programs/1on1-hub.jpg',
      order: 1,
      en: {
        title: 'Premium 1-on-1 Coaching',
        badge: 'Personalized',
        summary:
          'Tailored private coaching built around your technique, tactical habits, and match goals.',
        priceLabel: 'Custom per coach tier',
        features: [
          { item: 'Stroke & footwork technique refinement' },
          { item: 'Game strategy & shot selection' },
          { item: 'Match play development & video/live feedback' },
          { item: 'Identifying and fixing recurring weaknesses' },
        ],
      },
      vi: {
        title: 'Huấn luyện Cá nhân 1-on-1',
        badge: 'Cá nhân hóa',
        summary:
          'Giáo án riêng biệt tập trung vào kỹ thuật, thói quen chiến thuật và mục tiêu thi đấu của riêng bạn.',
        priceLabel: 'Tùy theo cấp bậc HLV',
        features: [
          { item: 'Tinh chỉnh kỹ thuật đánh & bộ chân di chuyển' },
          { item: 'Chiến thuật và lựa chọn cú đánh thông minh' },
          { item: 'Phát triển tư duy thực chiến' },
          { item: 'Phát hiện và sửa triệt để các lỗi lặp lại' },
        ],
      },
    },
    {
      slug: 'group-coaching',
      category: 'group' as const,
      fallbackImage: '/images/programs/group-hub.jpg',
      order: 2,
      en: {
        title: 'Group Coaching',
        badge: 'Social & Structured',
        summary:
          'Structured small-group clinics combining technical drills with coached live gameplay.',
        priceLabel: 'Depends on group size and number of coaches',
        features: [
          { item: 'Led by a Head Coach with 1 Coach per court' },
          { item: 'Structured progressive drills + live gameplay' },
          { item: 'Level-matched partners for quality reps' },
        ],
      },
      vi: {
        title: 'Huấn luyện Nhóm (Group Clinics)',
        badge: 'Nhóm nhỏ bài bản',
        summary:
          'Các buổi tập nhóm nhỏ kết hợp bài tập drill có hệ thống và đấu tập có HLV hướng dẫn.',
        priceLabel: 'Tùy quy mô nhóm và số lượng HLV',
        features: [
          { item: 'HLV trưởng điều phối, đảm bảo 1 HLV mỗi sân' },
          { item: 'Bài drill theo lộ trình kết hợp đánh thực chiến' },
          { item: 'Ghép nhóm đúng trình độ để tối ưu hiệu quả' },
        ],
      },
    },
    {
      slug: 'high-performance-training-camp',
      category: 'camp' as const,
      fallbackImage: '/images/programs/camp-hub.jpg',
      order: 3,
      en: {
        title: 'High Performance Training Camp',
        badge: 'Best for Intermediate to Advanced',
        summary:
          'Intensive court rotation with Picknis senior coaches focused on modern attacking pickleball.',
        priceLabel: 'Depends on group size and number of coaches',
        features: [
          { item: 'Court rotation with top Picknis coaches' },
          { item: 'Backhand flicks, speed-ups & counter-attacks' },
          { item: 'Attacking patterns & high-pressure transition play' },
        ],
      },
      vi: {
        title: 'Trại huấn luyện Cường độ cao',
        badge: 'Tốt nhất cho Trung cấp - Nâng cao',
        summary:
          'Xoay vòng sân cường độ cao cùng các HLV hàng đầu của Picknis, tập trung lối đánh tấn công hiện đại.',
        priceLabel: 'Tùy quy mô nhóm và số lượng HLV',
        features: [
          { item: 'Xoay sân tập chuyên sâu với đội ngũ HLV chính' },
          { item: 'Kỹ thuật backhand flick, speed-up & phản công' },
          { item: 'Bài phối hợp tấn công và chuyển trạng thái áp lực cao' },
        ],
      },
    },
    {
      slug: 'training-support-drill-partner',
      category: 'support' as const,
      fallbackImage: '/images/programs/support-hub.jpg',
      order: 4,
      en: {
        title: 'Training Support (Drill Partner)',
        badge: 'High Repetition',
        summary:
          'Dedicated hitting partner for focused ball feeding, consistency rallying, and guided practice.',
        priceLabel: 'From 800,000 VND / hour',
        features: [
          { item: 'Multi-ball feeding & high-volume repetition' },
          { item: 'Targeted drill support (dinks, drops, drives)' },
          { item: 'Consistent rallying & guided practice pace' },
        ],
      },
      vi: {
        title: 'Hỗ trợ tập luyện (Drill Partner)',
        badge: 'Lặp lại cường độ cao',
        summary:
          'Bạn tập chuyên biệt giúp thả bóng, duy trì nhịp rally ổn định và luyện nhuần nhuyễn từng cú đánh.',
        priceLabel: 'Từ 800.000 VNĐ / giờ',
        features: [
          { item: 'Thả bóng nhiều bóng & tăng mật độ chạm bóng' },
          { item: 'Hỗ trợ tập chuyên sâu từng kỹ năng (dink, drop, drive)' },
          { item: 'Giữ nhịp rally ổn định theo mục tiêu buổi tập' },
        ],
      },
    },
  ]

  for (const p of programsSeed) {
    const created = await payload.create({
      collection: 'programs',
      locale: 'en',
      data: {
        slug: p.slug,
        category: p.category,
        fallbackImage: p.fallbackImage,
        order: p.order,
        ...p.en,
      },
    })
    await payload.update({
      collection: 'programs',
      id: created.id,
      locale: 'vi',
      data: {
        ...p.vi,
        features: mergeRowIds(created.features, p.vi.features),
      },
    })
  }

  // 5. Seed CMS Events & Stories (from original / and /community)
  const eventsSeed = [
    {
      slug: 'picknis-showdown-series',
      type: 'tournament' as const,
      status: 'ongoing' as const,
      eventDate: null,
      fallbackImage: '/images/events/showdown.png',
      featured: true,
      en: {
        title: 'Picknis Showdown tournaments',
        location: 'Vietnam',
        excerpt:
          'Improve your game through structured competition designed for fair matches and meaningful improvement.',
        bodyText:
          'Picknis Showdown tournament — in-house fair and transparent competition system organized by Picknis.',
      },
      vi: {
        title: 'Giải đấu Picknis Showdown',
        location: 'Việt Nam',
        excerpt:
          'Nâng trình qua các giải đấu có cấu trúc, đảm bảo trận đấu công bằng và tiến bộ thực chất.',
        bodyText:
          'Hệ thống giải đấu nội bộ Picknis Showdown với thể thức minh bạch và công bằng.',
      },
    },
    {
      slug: 'weekly-round-robins',
      type: 'round-robin' as const,
      status: 'ongoing' as const,
      eventDate: null,
      fallbackImage: '/images/events/round-robins.jpg',
      featured: true,
      en: {
        title: 'Round robins',
        location: 'Vietnam',
        excerpt:
          'Picknis regularly organizes round robins designed to help players improve and compete.',
        bodyText:
          'Structured round-robin matches organized to help players test their skills and compete.',
      },
      vi: {
        title: 'Round robins',
        location: 'Việt Nam',
        excerpt:
          'Picknis thường xuyên tổ chức các buổi round robin giúp người chơi cọ xát và thi đấu.',
        bodyText:
          'Các buổi đấu vòng tròn giúp người chơi cọ xát kỹ năng và tích lũy kinh nghiệm thực chiến.',
      },
    },
    {
      slug: 'community-social-play',
      type: 'social' as const,
      status: 'ongoing' as const,
      eventDate: null,
      fallbackImage: '/images/events/social-play.png',
      featured: true,
      en: {
        title: 'Community social play',
        location: 'Vietnam',
        excerpt:
          'Picknis offers social play designed to create a welcoming and competitive environment.',
        bodyText:
          'Socials, open play, and community events built around training, competition, and shared passion.',
      },
      vi: {
        title: 'Community social play',
        location: 'Việt Nam',
        excerpt:
          'Picknis tổ chức sân chơi giao lưu tạo môi trường cởi mở nhưng vẫn giàu tính cạnh tranh.',
        bodyText:
          'Các buổi Socials, Open Play và sự kiện cộng đồng gắn kết người chơi ở mọi trình độ.',
      },
    },
    {
      slug: 'international-coaching-workshops',
      type: 'workshop' as const,
      status: 'ongoing' as const,
      eventDate: null,
      fallbackImage: '/images/events/international-workshop.jpg',
      featured: false,
      en: {
        title: 'Train with international coaches',
        location: 'Vietnam',
        excerpt:
          'International guest coaching sessions and workshops for the Picknis community.',
        bodyText:
          'Train with international coaches — 80+ workshop players and 50+ international clients.',
      },
      vi: {
        title: 'Tập luyện cùng HLV quốc tế',
        location: 'Việt Nam',
        excerpt:
          'Các buổi tập luyện và workshop cùng đội ngũ HLV quốc tế tại Picknis.',
        bodyText:
          'Tập luyện cùng các HLV quốc tế — hơn 80+ học viên workshop và 50+ khách quốc tế.',
      },
    },
  ]

  for (const ev of eventsSeed) {
    const makeLexical = (paragraph: string) => ({
      root: {
        type: 'root',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        children: [
          {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,
            direction: 'ltr',
            textFormat: 0,
            textStyle: '',
            children: [
              {
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: paragraph,
                type: 'text',
                version: 1,
              },
            ],
          },
        ],
      },
    })

    const created = await payload.create({
      collection: 'events',
      locale: 'en',
      data: {
        slug: ev.slug,
        type: ev.type,
        status: ev.status,
        eventDate: ev.eventDate,
        fallbackImage: ev.fallbackImage,
        featured: ev.featured,
        title: ev.en.title,
        location: ev.en.location,
        excerpt: ev.en.excerpt,
        content: makeLexical(ev.en.bodyText) as never,
      },
    })

    await payload.update({
      collection: 'events',
      id: created.id,
      locale: 'vi',
      data: {
        title: ev.vi.title,
        location: ev.vi.location,
        excerpt: ev.vi.excerpt,
        content: makeLexical(ev.vi.bodyText) as never,
      },
    })
  }

  // 6. Seed Partners (12 partner brands with AirFly first + sliced local PNG logos)
  const partnerSeeds = [
    { name: 'AirFly', fallbackLogo: '/images/partners/airfly.png' },
    { name: 'CRBN', fallbackLogo: '/images/partners/crbn.png' },
    { name: 'Apple Watch', fallbackLogo: '/images/partners/apple-watch.png' },
    { name: 'Skechers', fallbackLogo: '/images/partners/skechers.png' },
    { name: 'RPM', fallbackLogo: '/images/partners/rpm.png' },
    { name: 'Gyu Shige', fallbackLogo: '/images/partners/gyu-shige.png' },
    { name: 'Franklin', fallbackLogo: '/images/partners/franklin.png' },
    { name: 'Coca-Cola', fallbackLogo: '/images/partners/coca-cola.png' },
    { name: 'Plusssz', fallbackLogo: '/images/partners/plusssz.png' },
    { name: 'Sushi Hokkaido Sachi', fallbackLogo: '/images/partners/sushi-hokkaido-sachi.png' },
    { name: 'Jogarbola', fallbackLogo: '/images/partners/jogarbola.png' },
    { name: 'Holbrook', fallbackLogo: '/images/partners/holbrook.png' },
  ]

  for (let i = 0; i < partnerSeeds.length; i++) {
    await payload.create({
      collection: 'partners',
      data: {
        name: partnerSeeds[i].name,
        fallbackLogo: partnerSeeds[i].fallbackLogo,
        order: i + 1,
      },
    })
  }
}

export async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed(false).catch((err) => {
      seedPromise = null
      throw err
    })
  }
  return seedPromise
}

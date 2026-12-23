import type { Locale } from '../lib/i18n'

export function getFallbackSiteData(locale: Locale) {
  const isVi = locale === 'vi'

  return {
    siteSettings: {
      siteName: 'Picknis Pickleball',
      email: 'picknis.pb@gmail.com',
      phoneDisplay: '+84 93 873 77 48',
      whatsappNumber: '84938737748',
      whatsappPrefill: isVi
        ? 'Chào Picknis! Mình muốn đặt lịch tập pickleball.'
        : "Hi Picknis! I'd like to book a pickleball session.",
      showFloatingWhatsapp: true,
      instagramHandle: '@picknis.pb',
      instagramUrl: 'https://www.instagram.com/picknis.pb',
      facebookUrl: 'https://www.facebook.com/profile.php?id=61565519251848',
      locationLabel: isVi ? 'Việt Nam' : 'Vietnam',
      mainCourtName: 'MSC Sport Complex',
      mainCourtAddress: '80A Le Huu Kieu, Binh Trung Ward, Ho Chi Minh City',
      mainCourtMapEmbedUrl:
        'https://maps.google.com/maps?q=MSC+Sport+Complex+80A+Le+Huu+Kieu&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mainCourtGoogleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=MSC+Sport+Complex+80A+Le+Huu+Kieu',
      crmEmbedTitle: isVi ? 'Yêu cầu đặt lịch tập' : 'Booking Request',
      crmEmbedSubtitle: isVi
        ? 'Gửi yêu cầu đặt sân hoặc lịch tập trực tiếp qua form CRM bên dưới, hoặc nhắn WhatsApp để được sắp lịch nhanh nhất.'
        : 'Submit your training or court session request through our CRM form, or message us directly on WhatsApp for immediate scheduling.',
      crmEmbedMode: 'iframe_url',
      crmEmbedUrl: 'https://picknis-os-qa.b-n-s.workers.dev/?request=a44b05dead0a448dac515ac6d2bebb06',
      crmEmbedHtml: null,
      crmEmbedHeight: 780,
      seoTitle: 'Picknis Training Hub | Pickleball Vietnam',
      seoDescription: isVi
        ? 'Picknis Training Hub | Pickleball Vietnam — Đào tạo bài bản, giải đấu công bằng và sân chơi kết nối cho mọi trình độ.'
        : 'Picknis Training Hub | Pickleball Vietnam — Structured coaching, fair tournaments, and social play for every level.',
    },
    homeContent: {
      heroSubline1: isVi ? 'Huấn luyện bài bản.' : 'Structured trainings.',
      heroSubline2: isVi ? 'Lộ trình thi đấu rõ ràng.' : 'Clear competition pathways.',
      heroSubline3: isVi
        ? 'Cộng đồng đồng hành phát triển cùng bạn.'
        : 'A community built to grow with you.',
      heroVideoUrl: '/media/hero-bg.mp4',
      heroPosterUrl: '/images/hero-poster.png',
      stats: [
        { id: 's1', value: '2,500+', label: isVi ? 'Học viên & người chơi' : 'Players coached & active' },
        { id: 's2', value: '80+', label: isVi ? 'Học viên workshop' : 'Workshop players' },
        { id: 's3', value: '50+', label: isVi ? 'Khách quốc tế' : 'International clients' },
        { id: 's4', value: '1,900+', label: isVi ? 'Buổi tập đã tổ chức' : 'Sessions delivered' },
        { id: 's5', value: '423K+', label: isVi ? 'Lượt xem nội dung' : 'Content views' },
        { id: 's6', value: '25+', label: isVi ? 'Giải thưởng podium' : 'Podium finishes' },
      ],
      homeAboutTitle: isVi
        ? 'Xây nền tảng vững chắc từ ngày đầu'
        : 'Building players from day one',
      homeAboutBody: isVi
        ? 'Picknis Training Hub là nền tảng huấn luyện và cộng đồng Pickleball tại Việt Nam. Chúng tôi giúp người chơi phát triển kỹ năng thực chất thông qua huấn luyện chuyên nghiệp, giáo án có hệ thống và các giải đấu công bằng.'
        : 'Picknis Training Hub is a pickleball training and community platform in Vietnam. We help players develop real skills through structured coaching, organized training sessions, and competitive tournaments.',
      homeAboutImage: null,
      homeAboutFallbackImage: '/images/about-court.jpg',
      systemPillars: [
        {
          id: 'sys1',
          title: isVi ? 'Phát triển người chơi' : 'Player development',
          description: isVi
            ? 'Huấn luyện Pickleball chuyên nghiệp giúp cải thiện kỹ thuật, chiến thuật và bản lĩnh thi đấu.'
            : 'Professional pickleball coaching designed to help players improve technique, strategy, and match performance.',
          bullets: [
            { id: 'b1', text: isVi ? 'Huấn luyện 1 kèm 1' : '1-on-1 coaching' },
            { id: 'b2', text: isVi ? 'Lớp nhóm & giáo án theo trình độ' : 'Group clinics & training sessions' },
          ],
          image: null,
          fallbackImage: '/images/system-development.jpg',
        },
        {
          id: 'sys2',
          title: isVi ? 'Cộng đồng & Giao lưu' : 'Community & social play',
          description: isVi
            ? 'Sân chơi social cởi mở nhưng vẫn giữ tính cạnh tranh lành mạnh và kết nối.'
            : 'Picknis offers social play designed to create a welcoming and competitive environment.',
          bullets: [
            { id: 'b3', text: isVi ? 'Buổi giao lưu Socials' : 'Socials' },
            { id: 'b4', text: isVi ? 'Open Play phân trình độ' : 'Open play' },
            { id: 'b5', text: isVi ? 'Sự kiện cộng đồng' : 'Community events' },
          ],
          image: null,
          fallbackImage: '/images/system-community.jpg',
        },
        {
          id: 'sys3',
          title: isVi ? 'Giải đấu công bằng' : 'Fair competitions',
          description: isVi
            ? 'Nâng trình qua các giải đấu có phân hạng rõ ràng để mọi trận đấu đều chất lượng.'
            : 'Improve your game through structured competition designed for fair matches and meaningful improvement.',
          bullets: [
            { id: 'b6', text: isVi ? 'Giải Picknis Showdown' : 'Picknis Showdown tournaments' },
            { id: 'b7', text: isVi ? 'Round Robin hàng tuần' : 'Round robins' },
          ],
          image: null,
          fallbackImage: '/images/system-competition.jpg',
        },
        {
          id: 'sys4',
          title: isVi ? 'Đội tuyển thi đấu' : 'Competitive team',
          description: isVi
            ? 'Đồng hành cùng vận động viên hướng đến các giải đấu cấp độ cao.'
            : 'Picknis supports athletes training for higher-level competition.',
          bullets: [
            { id: 'b8', text: isVi ? 'Tập luyện cường độ cao' : 'High-performance training sessions' },
            { id: 'b9', text: isVi ? 'Chương trình chuẩn bị giải đấu' : 'Tournament preparation programs' },
          ],
          image: null,
          fallbackImage: '/images/system-team.jpg',
        },
      ],
      methodPillars: [
        { id: 'm1', title: isVi ? 'Kỹ thuật chuẩn xác' : 'Technical skills', description: '' },
        { id: 'm2', title: isVi ? 'Tâm lý vững vàng' : 'Mental strength', description: '' },
        { id: 'm3', title: isVi ? 'Chiến thuật thi đấu' : 'Game strategy', description: '' },
        { id: 'm4', title: isVi ? 'Hiệu suất thực chiến' : 'Match performance', description: '' },
      ],
      journeyStages: [
        { id: 'j1', stepNumber: '01', title: isVi ? 'Người mới (Beginner)' : 'Beginner', description: '' },
        { id: 'j2', stepNumber: '02', title: isVi ? 'Trung cấp (Intermediate)' : 'Intermediate', description: '' },
        { id: 'j3', stepNumber: '03', title: isVi ? 'Thi đấu (Competitive)' : 'Competitive', description: '' },
        { id: 'j4', stepNumber: '04', title: isVi ? 'Chuyên nghiệp (Pro)' : 'Professional', description: '' },
      ],
      aboutHeroQuote: isVi
        ? 'Mọi người chơi đều bắt đầu từ vạch xuất phát. Chúng tôi giúp bạn không dậm chân tại chỗ.'
        : 'Every player starts somewhere. We make sure they don’t stay there.',
      aboutSections: [
        {
          id: 'a1',
          eyebrow: isVi ? 'LÝ DO RA ĐỜI' : 'THE WHY',
          title: isVi ? 'Bắt đầu từ một khoảng trống' : 'It started with a gap',
          body: isVi
            ? 'Pickleball phát triển rất nhanh tại Việt Nam, nhưng nhiều người chơi bị chững lại vì tập tự phát, thiếu định hướng và lộ trình rõ ràng. Picknis ra đời để giải quyết đúng khoảng trống đó.'
            : 'Pickleball grew rapidly in Vietnam, yet many players got stuck hitting casually without structure, direction, or a clear development path. Picknis was created to bridge that gap.',
        },
        {
          id: 'a2',
          eyebrow: isVi ? 'HỆ THỐNG' : 'THE SYSTEM',
          title: isVi ? 'Xây dựng có chủ đích' : 'Built with purpose',
          body: isVi
            ? 'Đội ngũ HLV cùng vận hành theo một chuẩn huấn luyện thống nhất — kết hợp kỹ thuật rõ ràng, theo dõi tiến bộ qua DUPR và giải đấu minh bạch để mỗi giờ trên sân đều giá trị.'
            : 'Our coaching team aligns under one training standard—combining technical clarity, measurable DUPR progression, and fair competition formats so every hour on court counts.',
        },
        {
          id: 'a3',
          eyebrow: isVi ? 'TRẢI NGHIỆM' : 'THE EXPERIENCE',
          title: isVi ? 'Nơi bạn thật sự tiến bộ' : 'Where you grow',
          body: isVi
            ? 'Dù bạn mới cầm vợt lần đầu hay đang chuẩn bị tranh huy chương, Picknis kết nối người chơi ở mọi trình độ xoay quanh mục tiêu chung: chơi hay hơn mỗi ngày.'
            : 'Whether you are picking up a paddle for the first time or preparing for a podium finish, Picknis brings together players across levels and backgrounds around genuine improvement.',
        },
      ],
    },
    coaches: [
      {
        id: 'c1',
        slug: 'trong-picknis',
        name: 'Trọng Picknis',
        dupr: '4.88 (Peak: 5.2)',
        photo: null,
        fallbackImage: '/images/coaches/trong-full.jpg',
        hoverPhoto: null,
        fallbackHoverImage: '/images/coaches/trong-half.jpg',
        isActive: true,
        activeNow: true,
        specialty: isVi ? 'Chiến thuật & Ra quyết định' : 'Game Strategy & Decision-Making',
        tagline: isVi
          ? 'Tập thông minh hơn và nâng cao tư duy trận đấu.'
          : 'Train smarter and build match awareness.',
        languages: isVi ? 'Tiếng Anh, Tiếng Việt' : 'English, Vietnamese',
        highlights: [
          { id: 'ch1', text: isVi ? 'Lựa chọn cú đánh & ra quyết định dưới áp lực' : 'Shot selection & decision-making under pressure' },
          { id: 'ch2', text: isVi ? 'Đọc vị đối thủ & phán đoán tình huống' : 'Reading opponents & anticipating plays' },
          { id: 'ch3', text: isVi ? 'Nhận diện và khắc phục điểm yếu chiến thuật' : 'Identifying & fixing tactical weak spots' },
        ],
      },
      {
        id: 'c2',
        slug: 'coach-max',
        name: 'Coach Max',
        dupr: '4.879 (Peak: 5.2)',
        photo: null,
        fallbackImage: '/images/coaches/max-full.jpg',
        hoverPhoto: null,
        fallbackHoverImage: '/images/coaches/max-half.jpg',
        isActive: true,
        activeNow: true,
        specialty: isVi ? 'Kiểm soát Kitchen & Di chuyển chân' : 'Kitchen Control & Footwork',
        tagline: isVi
          ? 'Tạo sự tự tin và làm chủ khu vực trên lưới.'
          : 'Build confidence and control at the net.',
        languages: isVi ? 'Tiếng Anh, Tiếng Trung' : 'English, Chinese',
        highlights: [
          { id: 'ch4', text: isVi ? 'Tinh chỉnh kỹ thuật & bộ chân split-step hiệu quả' : 'Technique refinement & efficient split-step footwork' },
          { id: 'ch5', text: isVi ? 'Kiểm soát kitchen kiên nhẫn và tạo áp lực đúng lúc' : 'Patient kitchen control & applying pressure with strengths' },
          { id: 'ch6', text: isVi ? 'Rèn kỹ năng trọng tâm để tự tin vào trận' : 'Focused skill progression for match confidence' },
        ],
      },
      {
        id: 'c3',
        slug: 'coach-carlos',
        name: 'Coach Carlos',
        dupr: 'Peak: 5.2',
        photo: null,
        fallbackImage: '/images/coaches/carlos-full.jpg',
        hoverPhoto: null,
        fallbackHoverImage: '/images/coaches/carlos-half.jpg',
        isActive: true,
        activeNow: true,
        specialty: isVi
          ? 'HLV Chiến thuật Nâng cao · Tốc độ cao & Thích ứng trận đấu'
          : 'Advance Strategy Coach · High-Speed Play & Match Adaptation',
        tagline: isVi
          ? 'Tập luyện ở nhịp độ thi đấu với tình huống thực tế.'
          : 'Train at a competitive pace with real-game scenarios.',
        languages: isVi ? 'Tiếng Anh, Tiếng Tây Ban Nha' : 'English, Spanish',
        highlights: [
          { id: 'ch7', text: isVi ? 'Volley trên lưới' : 'Volleys' },
          { id: 'ch8', text: isVi ? 'Phản công (Counters)' : 'Counters' },
          { id: 'ch9', text: isVi ? 'Kỹ năng Reset' : 'Resets' },
          { id: 'ch10', text: isVi ? 'Chuyển trạng thái giữa sân (Mid court transition)' : 'Mid court transition game' },
        ],
      },
      {
        id: 'c-van',
        slug: 'coach-van',
        name: 'Coach Van',
        dupr: '[TBU]',
        photo: null,
        fallbackImage: '/images/coaches/van-full.jpg',
        hoverPhoto: null,
        fallbackHoverImage: '/images/coaches/van-half.jpg',
        isActive: true,
        activeNow: true,
        specialty: isVi
          ? '[TBU] Nền tảng kỹ thuật & Thực chiến'
          : '[TBU] Fundamentals & Match Play Coaching',
        tagline: isVi
          ? '[TBU] Xây dựng sự ổn định, bộ chân và sự tự tin trên sân.'
          : '[TBU] Building consistent rallies, footwork, and court confidence.',
        languages: isVi ? '[TBU] Tiếng Việt, Tiếng Anh' : '[TBU] Vietnamese, English',
        highlights: [
          {
            id: 'ch-van-1',
            text: isVi
              ? '[TBU] Ổn định cú đánh nền & kỹ thuật drop shot thứ 3'
              : '[TBU] Groundstroke consistency & third-shot drop mechanics',
          },
          {
            id: 'ch-van-2',
            text: isVi
              ? '[TBU] Di chuyển đánh đôi & chuyển trạng thái lên kitchen'
              : '[TBU] Doubles positioning & kitchen-line transitions',
          },
          {
            id: 'ch-van-3',
            text: isVi
              ? '[TBU] Lộ trình bài tập drill cho người chơi đang lên trình'
              : '[TBU] Structured drill progression for developing players',
          },
        ],
      },
      {
        id: 'c-ngoc',
        slug: 'coach-ngoc',
        name: 'Coach Ngoc',
        dupr: '[TBU]',
        photo: null,
        fallbackImage: '/images/coaches/ngoc-full.jpg',
        hoverPhoto: null,
        fallbackHoverImage: '/images/coaches/ngoc-half.jpg',
        isActive: true,
        activeNow: true,
        specialty: isVi
          ? '[TBU] Bộ chân, Kiểm soát & Chiến thuật Đôi'
          : '[TBU] Footwork, Control & Doubles Strategy',
        tagline: isVi
          ? '[TBU] Huấn luyện tập trung vào chọn cú đánh thông minh và làm chủ lưới.'
          : '[TBU] Focused coaching on smart shot selection and net control.',
        languages: isVi ? '[TBU] Tiếng Việt, Tiếng Anh' : '[TBU] Vietnamese, English',
        highlights: [
          {
            id: 'ch-ngoc-1',
            text: isVi
              ? '[TBU] Bài đánh dink mềm & kiểm soát nhịp trên lưới'
              : '[TBU] Soft-game dinking patterns & patience at the net',
          },
          {
            id: 'ch-ngoc-2',
            text: isVi
              ? '[TBU] Phán đoán, nhịp split-step & bao sân hiệu quả'
              : '[TBU] Anticipation, split-step timing & court coverage',
          },
          {
            id: 'ch-ngoc-3',
            text: isVi
              ? '[TBU] Phân tích tình huống thực tế cho các trận đấu'
              : '[TBU] Practical match-play feedback for competitive games',
          },
        ],
      },
      {
        id: 'c-sang',
        slug: 'coach-sang',
        name: 'Coach Sang',
        dupr: '[TBU]',
        photo: null,
        fallbackImage: '/images/coaches/sang-full.jpg',
        hoverPhoto: null,
        fallbackHoverImage: '/images/coaches/sang-half.jpg',
        isActive: true,
        activeNow: true,
        specialty: isVi
          ? '[TBU] Bài tập Tốc độ & Thể lực Thi đấu'
          : '[TBU] Dynamic Drills & Competitive Conditioning',
        tagline: isVi
          ? '[TBU] Buổi tập giàu năng lượng giúp cải thiện tốc độ tay và độ ổn định.'
          : '[TBU] High-energy sessions designed for sharper pace and consistency.',
        languages: isVi ? '[TBU] Tiếng Việt, Tiếng Anh' : '[TBU] Vietnamese, English',
        highlights: [
          {
            id: 'ch-sang-1',
            text: isVi
              ? '[TBU] Phản xạ tay nhanh & volley áp sát vạch kitchen'
              : '[TBU] Fast-hands volleys & reaction drills at the kitchen line',
          },
          {
            id: 'ch-sang-2',
            text: isVi
              ? '[TBU] Kỹ thuật drive tấn công, speed-up & phản công'
              : '[TBU] Attacking drives, speed-ups & counter-punching',
          },
          {
            id: 'ch-sang-3',
            text: isVi
              ? '[TBU] Duy trì cường độ và sức bền trong trận đấu'
              : '[TBU] Point-play intensity & endurance on court',
          },
        ],
      },
      {
        id: 'c4',
        slug: 'coach-tim',
        name: 'Coach Tim',
        dupr: '5.2 (Peak: 5.5)',
        photo: null,
        fallbackImage: '/images/coaches/tim-portrait.jpg',
        isActive: true,
        activeNow: false,
        specialty: isVi ? 'Sự ổn định & Kiểm soát bóng' : 'Consistency & Control',
        tagline: isVi
          ? 'Xây dựng lối chơi chắc chắn, vững vàng trước áp lực.'
          : 'Build a reliable game that holds under pressure.',
        languages: isVi ? 'Tiếng Anh, Tiếng Trung' : 'English, Chinese',
        highlights: [
          { id: 'ch11', text: isVi ? 'Phối hợp drive & drop để lên lưới mượt mà' : 'Drives & drops to transition smoothly to the kitchen' },
          { id: 'ch12', text: isVi ? 'Kỹ năng reset và kiểm soát bóng tốc độ cao' : 'Resets & control under high-pace pressure' },
          { id: 'ch13', text: isVi ? 'Động tác gọn, lặp lại ổn định và tối ưu thể lực' : 'Clean repeatable technique & efficient body mechanics' },
        ],
      },
      {
        id: 'c5',
        slug: 'coach-easton',
        name: 'Coach Easton',
        dupr: '5.587 (Peak: 5.62)',
        photo: null,
        fallbackImage: '/images/coaches/easton-portrait.jpg',
        isActive: true,
        activeNow: false,
        specialty: isVi ? 'Lối chơi tấn công & Xây dựng điểm' : 'Aggressive Play & Point Construction',
        tagline: isVi
          ? 'Xây dựng lối đánh chủ động với lựa chọn cú đánh sắc bén.'
          : 'Build an attacking game with smarter shot selection.',
        languages: isVi ? 'Tiếng Anh' : 'English',
        highlights: [
          { id: 'ch14', text: isVi ? 'Kỹ thuật flick và phản xạ tay nhanh trên lưới' : 'Flicks & fast-hands counters at the net' },
          { id: 'ch15', text: isVi ? 'Dink trái hai tay, speed-up và drive uy lực' : 'Two-handed backhand dinks, speedups & drives' },
          { id: 'ch16', text: isVi ? 'Tổ chức thế trận cho cả đánh đôi và đánh đơn' : 'Point construction for competitive doubles & singles' },
        ],
      },
      {
        id: 'c6',
        slug: 'coach-joan',
        name: 'Coach Joan',
        dupr: '4.4',
        photo: null,
        fallbackImage: '/images/coaches/joan-portrait.jpg',
        isActive: true,
        activeNow: false,
        specialty: isVi ? 'Nền tảng vững & Tấn công đúng thời điểm' : 'Confidence & Aggressive Foundations',
        tagline: isVi
          ? 'Rèn sự ổn định và nhận biết thời cơ dứt điểm.'
          : 'Develop consistency and learn when to attack.',
        languages: isVi ? 'Tiếng Anh, Tiếng Indonesia' : 'English, Indonesian',
        highlights: [
          { id: 'ch17', text: isVi ? 'Xây sự ổn định qua các bài drill có cấu trúc' : 'Consistency built through structured progressive drills' },
          { id: 'ch18', text: isVi ? 'Nhận diện đúng thời điểm để tăng tốc tấn công' : 'Recognizing green-light moments to attack' },
          { id: 'ch19', text: isVi ? 'Biến nền tảng cơ bản thành hiệu quả thực chiến' : 'Turning solid fundamentals into match results' },
        ],
      },
      {
        id: 'c7',
        slug: 'coach-huy',
        name: 'Coach Huy',
        dupr: '3.83',
        photo: null,
        fallbackImage: '/images/coaches/huy-portrait.jpg',
        isActive: true,
        activeNow: false,
        specialty: isVi ? 'Kỹ năng cốt lõi & Độ ổn định' : 'Core Skills & Consistency',
        tagline: isVi
          ? 'Nền tảng vững chắc cho người mới và người đang lên trình.'
          : 'Strong fundamentals for beginners and advancing players.',
        languages: isVi ? 'Tiếng Việt, Tiếng Anh' : 'Vietnamese, English',
        highlights: [
          { id: 'ch20', text: isVi ? 'Cú dink, lob và drop shot ổn định' : 'Solid dinks, clears, and third-shot drops' },
          { id: 'ch21', text: isVi ? 'Di chuyển vị trí sân & phối hợp đánh đôi' : 'Court positioning confidence & doubles spacing' },
          { id: 'ch22', text: isVi ? 'Chuẩn hóa cách cầm vợt, động tác và luật chơi' : 'Proper paddle mechanics, grip, and game rules' },
        ],
      },
    ],
    programs: [
      {
        id: 'p1',
        slug: 'premium-1-on-1-coaching',
        title: isVi ? 'Huấn luyện Cá nhân 1-on-1' : 'Premium 1-on-1 Coaching',
        badge: isVi ? 'Cá nhân hóa' : 'Personalized',
        summary: isVi
          ? 'Giáo án riêng biệt tập trung vào kỹ thuật, thói quen chiến thuật và mục tiêu thi đấu của riêng bạn.'
          : 'Tailored private coaching built around your technique, tactical habits, and match goals.',
        priceLabel: isVi ? 'Tùy theo cấp bậc HLV' : 'Custom per coach tier',
        features: [
          { item: isVi ? 'Tinh chỉnh kỹ thuật đánh & bộ chân di chuyển' : 'Stroke & footwork technique refinement' },
          { item: isVi ? 'Chiến thuật và lựa chọn cú đánh thông minh' : 'Game strategy & shot selection' },
          { item: isVi ? 'Phát triển tư duy thực chiến' : 'Match play development & video/live feedback' },
          { item: isVi ? 'Phát hiện và sửa triệt để các lỗi lặp lại' : 'Identifying and fixing recurring weaknesses' },
        ],
        image: null,
        fallbackImage: '/images/programs/1on1-hub.jpg',
      },
      {
        id: 'p2',
        slug: 'group-coaching',
        title: isVi ? 'Huấn luyện Nhóm (Group Clinics)' : 'Group Coaching',
        badge: isVi ? 'Nhóm nhỏ bài bản' : 'Social & Structured',
        summary: isVi
          ? 'Các buổi tập nhóm nhỏ kết hợp bài tập drill có hệ thống và đấu tập có HLV hướng dẫn.'
          : 'Structured small-group clinics combining technical drills with coached live gameplay.',
        priceLabel: isVi ? 'Tùy quy mô nhóm và số lượng HLV' : 'Depends on group size and number of coaches',
        features: [
          { item: isVi ? 'HLV trưởng điều phối, đảm bảo 1 HLV mỗi sân' : 'Led by a Head Coach with 1 Coach per court' },
          { item: isVi ? 'Bài drill theo lộ trình kết hợp đánh thực chiến' : 'Structured progressive drills + live gameplay' },
          { item: isVi ? 'Ghép nhóm đúng trình độ để tối ưu hiệu quả' : 'Level-matched partners for quality reps' },
        ],
        image: null,
        fallbackImage: '/images/programs/group-hub.jpg',
      },
      {
        id: 'p3',
        slug: 'high-performance-training-camp',
        title: isVi ? 'Trại huấn luyện Cường độ cao' : 'High Performance Training Camp',
        badge: isVi ? 'Tốt nhất cho Trung cấp - Nâng cao' : 'Best for Intermediate to Advanced',
        summary: isVi
          ? 'Xoay vòng sân cường độ cao cùng các HLV hàng đầu của Picknis, tập trung lối đánh tấn công hiện đại.'
          : 'Intensive court rotation with Picknis senior coaches focused on modern attacking pickleball.',
        priceLabel: isVi ? 'Tùy quy mô nhóm và số lượng HLV' : 'Depends on group size and number of coaches',
        features: [
          { item: isVi ? 'Xoay sân tập chuyên sâu với đội ngũ HLV chính' : 'Court rotation with top Picknis coaches' },
          { item: isVi ? 'Kỹ thuật backhand flick, speed-up & phản công' : 'Backhand flicks, speed-ups & counter-attacks' },
          { item: isVi ? 'Bài phối hợp tấn công và chuyển trạng thái áp lực cao' : 'Attacking patterns & high-pressure transition play' },
        ],
        image: null,
        fallbackImage: '/images/programs/camp-hub.jpg',
      },
      {
        id: 'p4',
        slug: 'training-support-drill-partner',
        title: isVi ? 'Hỗ trợ tập luyện (Drill Partner)' : 'Training Support (Drill Partner)',
        badge: isVi ? 'Lặp lại cường độ cao' : 'High Repetition',
        summary: isVi
          ? 'Bạn tập chuyên biệt giúp thả bóng, duy trì nhịp rally ổn định và luyện nhuần nhuyễn từng cú đánh.'
          : 'Dedicated hitting partner for focused ball feeding, consistency rallying, and guided practice.',
        priceLabel: isVi ? 'Từ 800.000 VNĐ / giờ' : 'From 800,000 VND / hour',
        features: [
          { item: isVi ? 'Thả bóng nhiều bóng & tăng mật độ chạm bóng' : 'Multi-ball feeding & high-volume repetition' },
          { item: isVi ? 'Hỗ trợ tập chuyên sâu từng kỹ năng (dink, drop, drive)' : 'Targeted drill support (dinks, drops, drives)' },
          { item: isVi ? 'Giữ nhịp rally ổn định theo mục tiêu buổi tập' : 'Consistent rallying & guided practice pace' },
        ],
        image: null,
        fallbackImage: '/images/programs/support-hub.jpg',
      },
    ],
    events: [
      {
        id: 'e1',
        slug: 'picknis-showdown-series',
        title: isVi ? 'Giải đấu Picknis Showdown' : 'Picknis Showdown tournaments',
        type: 'tournament' as const,
        status: 'ongoing' as const,
        eventDate: null,
        location: isVi ? 'Việt Nam' : 'Vietnam',
        excerpt: isVi
          ? 'Nâng trình qua các giải đấu có cấu trúc, đảm bảo trận đấu công bằng và tiến bộ thực chất.'
          : 'Improve your game through structured competition designed for fair matches and meaningful improvement.',
        content: null,
        coverImage: null,
        fallbackImage: '/images/events/showdown.png',
        registrationLink: null,
      },
      {
        id: 'e2',
        slug: 'weekly-round-robins',
        title: 'Round robins',
        type: 'round-robin' as const,
        status: 'ongoing' as const,
        eventDate: null,
        location: isVi ? 'Việt Nam' : 'Vietnam',
        excerpt: isVi
          ? 'Picknis thường xuyên tổ chức các buổi round robin giúp người chơi cọ xát và thi đấu.'
          : 'Picknis regularly organizes round robins designed to help players improve and compete.',
        content: null,
        coverImage: null,
        fallbackImage: '/images/events/round-robins.jpg',
        registrationLink: null,
      },
      {
        id: 'e3',
        slug: 'community-social-play',
        title: 'Community social play',
        type: 'social' as const,
        status: 'ongoing' as const,
        eventDate: null,
        location: isVi ? 'Việt Nam' : 'Vietnam',
        excerpt: isVi
          ? 'Picknis tổ chức sân chơi giao lưu tạo môi trường cởi mở nhưng vẫn giàu tính cạnh tranh.'
          : 'Picknis offers social play designed to create a welcoming and competitive environment.',
        content: null,
        coverImage: null,
        fallbackImage: '/images/events/social-play.png',
        registrationLink: null,
      },
      {
        id: 'e4',
        slug: 'international-coaching-workshops',
        title: isVi ? 'Tập luyện cùng HLV quốc tế' : 'Train with international coaches',
        type: 'workshop' as const,
        status: 'ongoing' as const,
        eventDate: null,
        location: isVi ? 'Việt Nam' : 'Vietnam',
        excerpt: isVi
          ? 'Các buổi tập luyện và workshop cùng đội ngũ HLV quốc tế tại Picknis.'
          : 'International guest coaching sessions and workshops for the Picknis community.',
        content: null,
        coverImage: null,
        fallbackImage: '/images/events/international-workshop.jpg',
        registrationLink: null,
      },
    ],
    partners: [
      { id: 'pt1', name: 'AirFly', logo: null, fallbackLogo: '/images/partners/airfly.png' },
      { id: 'pt2', name: 'CRBN', logo: null, fallbackLogo: '/images/partners/crbn.png' },
      { id: 'pt3', name: 'Apple Watch', logo: null, fallbackLogo: '/images/partners/apple-watch.png' },
      { id: 'pt4', name: 'Skechers', logo: null, fallbackLogo: '/images/partners/skechers.png' },
      { id: 'pt5', name: 'RPM', logo: null, fallbackLogo: '/images/partners/rpm.png' },
      { id: 'pt6', name: 'Gyu Shige', logo: null, fallbackLogo: '/images/partners/gyu-shige.png' },
      { id: 'pt7', name: 'Franklin', logo: null, fallbackLogo: '/images/partners/franklin.png' },
      { id: 'pt8', name: 'Coca-Cola', logo: null, fallbackLogo: '/images/partners/coca-cola.png' },
      { id: 'pt9', name: 'Plusssz', logo: null, fallbackLogo: '/images/partners/plusssz.png' },
      { id: 'pt10', name: 'Sushi Hokkaido Sachi', logo: null, fallbackLogo: '/images/partners/sushi-hokkaido-sachi.png' },
      { id: 'pt11', name: 'Jogarbola', logo: null, fallbackLogo: '/images/partners/jogarbola.png' },
      { id: 'pt12', name: 'Holbrook', logo: null, fallbackLogo: '/images/partners/holbrook.png' },
    ],
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackUseSystemTlsCerts: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/news/ieee-sscs-distinguished-lecture-at-kaist-rethinking-chip-design-in-the-age-of-ai-thanks-to-prof-wanyeong-jung-and-his-students-for-hosting-and-for-the-wonderful-discussions-on-ai-for-chip-design",
        destination: "/news/kaist-ieee-sscs-distinguished-lecture-2026",
        permanent: true,
      },
      {
        source: "/news/tutorial-on-ai-assisted-ams-design-at-mwscas-2026-thanks-to-prof-vishal-saxena-for-hosting-the-session",
        destination: "/news/mwscas-2026-ai-assisted-ams-design-tutorial",
        permanent: true,
      },
      {
        source: "/news/congratulations-to-xinting-jiang-who-is-joining-google-research-as-a-student-researcher",
        destination: "/news/xinting-jiang-google-research-summer-2026",
        permanent: true,
      },
      {
        source: "/news/congratulations-to-mingxin-chu-who-has-landed-a-summer-internship-at-analog-devices-where-he-will-work-on-ai-for-analog-design",
        destination: "/news/mingxin-chu-analog-devices-internship-2026",
        permanent: true,
      },
      {
        source: "/news/check-out-our-work-at-iscas-2026-toward-generative-silicon-the-next-frontier-in-open-source-and-ai-driven-analog-design",
        destination: "/news/toward-generative-silicon-at-iscas-2026",
        permanent: true,
      },
    ]
  },
}

export default nextConfig

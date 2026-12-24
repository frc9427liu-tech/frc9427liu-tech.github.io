// cannot use path alias here because unocss can not resolve it
import { defineConfig } from "./toolkit/themeConfig";

export default defineConfig({
  siteName: "AI 實作社群",
  locale: "zh-TW",
  nav: [
    { href: "/", text: "首頁", icon: "i-ri-home-line" },
    { href: "/about/", text: "關於我們", icon: "i-ri-user-3-line" },
    { href: "/topics/", text: "找題目", icon: "i-ri-search-line" },
    { href: "/roadmap/", text: "未來規劃", icon: "i-ri-route-line" },
    { href: "/posts/first-event/", text: "活動", icon: "i-ri-book-shelf-fill" },
    { href: "/works/", text: "成果", icon: "i-ri-star-line" },
    { href: "/faq/", text: "常見問題", icon: "i-ri-question-line" },
    { href: "/join/", text: "填意願表單", icon: "i-ri-edit-line" },
    { href: "/archives/", text: "所有文章", icon: "i-ri-archive-line" },
  ],
  brand: { title: "AI 實作社群", subtitle: "從自己的問題出發,做出一件完成的專案", logo: "🛠" },
  sidebar: { author: "社群籌備中", description: "不限年齡,動手做就能參加", social: {} },
  footer: { since: 2026, count: false, icp: { enable: false } },
  widgets: { randomPosts: false, recentComments: false },
  home: { title: { behavior: "custom", customTitle: "AI 實作社群｜從自己的問題做出一件作品" }, selectedCategories: [{ name: "活動" }], pageSize: 5 },
  layout: {
    mode: "two-column",
    rightSidebar: { announcement: true, search: true, calendar: false, recentMoments: false, randomPosts: false, tagCloud: false },
  },
  friends: { links: [] },
  copyright: { show: false },
});

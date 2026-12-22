export const SITE = {
  title: "66号记事本",
  shortTitle: "66号",
  description:
    "cyx 的个人博客与数字花园，记录技术、生活和那些值得被写下来的小发现。",
  url: "https://cyx66.cc.cd",
  author: "cyx",
  email: "hello@example.com",
  since: "2026",
  locale: "zh-CN",
} as const;

export const NAV = [
  { href: "/", label: "首页" },
  { href: "/blog/", label: "文章" },
  { href: "/about/", label: "关于" },
] as const;

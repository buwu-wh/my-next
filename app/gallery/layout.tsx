// app/test/gallery/layout.tsx
import type { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: {
    // 定义标题模板，%s 会被子页面的标题替换
    template: '%s | 我的技术博客template',
    default: '相册列表 | 我的技术博客default',
  },
  description: '分享前端开发和技术成长的点滴。',
  keywords:'莫文蔚,莫文蔚图片',
};
export default function GalleryLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      {children}
      {modal}  {/* ⚠️ 必须渲染 modal，否则拦截路由不会显示 */}
    </>
  );
}
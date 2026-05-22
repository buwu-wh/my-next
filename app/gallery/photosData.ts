interface Photo {
  id: string;
  src: string;
  title: string;
  author: string;
  description: string;
}
// 模拟照片数据

export const photos:Photo[] = [
  { id: '0', src: '/gallery/Snipaste_2026-05-05_00-44-14.jpg', title: '海边日落', author: '莫文蔚',description: '美丽的海边日落景色...'  },
  { id: '1', src: '/gallery/莫文蔚.jpg', title: '城市夜景', author: '李四' , description: '繁华都市的夜晚...'},
  { id: '2', src: '/gallery/Snipaste_2026-05-05_00-15-42.jpg', title: '山间小溪', author: '王五', description: '清澈的山间溪流...' },
];
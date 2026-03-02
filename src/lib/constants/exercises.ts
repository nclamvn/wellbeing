import type { Exercise } from "@/types/exercise";

export const EXERCISES: Exercise[] = [
  {
    id: "breathing-478",
    type: "breathing",
    title: "Thở 4-7-8",
    description: "Bài tập thở giúp bạn bình tĩnh và thư giãn nhanh chóng",
    duration: "3 phút",
    icon: "Wind",
    steps: [
      { instruction: "Hít vào bằng mũi", duration: 4, type: "inhale" },
      { instruction: "Giữ hơi thở", duration: 7, type: "hold" },
      { instruction: "Thở ra bằng miệng", duration: 8, type: "exhale" },
      { instruction: "Nghỉ", duration: 2, type: "pause" },
    ],
  },
  {
    id: "grounding-54321",
    type: "grounding",
    title: "Nối đất 5-4-3-2-1",
    description: "Quay về hiện tại bằng 5 giác quan",
    duration: "5 phút",
    icon: "Footprints",
    steps: [
      { instruction: "Nhìn 5 thứ xung quanh bạn", type: "text" },
      { instruction: "Chạm 4 thứ quanh bạn", type: "text" },
      { instruction: "Lắng nghe 3 âm thanh", type: "text" },
      { instruction: "Ngửi 2 mùi hương", type: "text" },
      { instruction: "Nếm 1 vị", type: "text" },
    ],
  },
  {
    id: "emotion-naming",
    type: "emotion-naming",
    title: "Gọi tên cảm xúc",
    description: "Đặt tên chính xác cho cảm xúc giúp giảm cường độ",
    duration: "3 phút",
    icon: "Heart",
    steps: [
      { instruction: "Nhắm mắt, hít thở sâu 3 lần", duration: 10, type: "text" },
      { instruction: "Quan sát cơ thể — cảm giác ở đâu mạnh nhất?", type: "text" },
      { instruction: "Thử gọi tên cảm xúc đó: buồn, lo, giận, sợ...?", type: "text" },
      { instruction: "Nói thầm: 'Mình đang cảm thấy [tên cảm xúc], và điều đó OK.'", type: "text" },
    ],
  },
  {
    id: "self-compassion",
    type: "self-compassion",
    title: "Tự trắc ẩn",
    description: "Đối xử với bản thân như cách bạn đối xử với bạn thân",
    duration: "5 phút",
    icon: "HandHeart",
    steps: [
      { instruction: "Đặt tay lên ngực, cảm nhận hơi ấm", duration: 10, type: "text" },
      { instruction: "Nói: 'Mình đang trải qua một lúc khó khăn'", type: "text" },
      { instruction: "Nói: 'Ai cũng có lúc như vậy, mình không đơn độc'", type: "text" },
      { instruction: "Nói: 'Mình xứng đáng được dịu dàng với chính mình'", type: "text" },
    ],
  },
  {
    id: "three-things",
    type: "three-things",
    title: "3 điều tốt đẹp",
    description: "Ghi lại 3 điều tốt đẹp dù nhỏ bé trong ngày",
    duration: "3 phút",
    icon: "Sparkles",
    steps: [
      { instruction: "Nghĩ về ngày hôm nay — có điều gì khiến bạn mỉm cười?", type: "text" },
      { instruction: "Ghi lại điều tốt đẹp thứ nhất", type: "text" },
      { instruction: "Ghi lại điều tốt đẹp thứ hai", type: "text" },
      { instruction: "Ghi lại điều tốt đẹp thứ ba", type: "text" },
    ],
  },
];

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES.find((e) => e.id === id);
}

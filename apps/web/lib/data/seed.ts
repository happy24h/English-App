// Dữ liệu mẫu cục bộ. Sẽ được thay bằng API NestJS khi module vocabulary/topic sẵn sàng.
// Đây chỉ là tập con (16 từ), KHÔNG phải bộ 1.500 từ đầy đủ.
import type { CefrLevel } from '@english-app/shared';

export interface TopicSeed {
  slug: string;
  name: string;
  description: string;
}

export interface VocabularySeed {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  example: string;
  exampleTranslation: string;
  level: CefrLevel;
  topicSlug: string;
}

export const TOPICS: TopicSeed[] = [
  { slug: 'daily-life', name: 'Đời sống hằng ngày', description: 'Thói quen và việc vặt trong ngày.' },
  { slug: 'travel', name: 'Du lịch', description: 'Sân bay, lịch trình và mua sắm khi đi du lịch.' },
  { slug: 'work', name: 'Công việc', description: 'Hạn chót, đồng nghiệp và đàm phán.' },
  { slug: 'food', name: 'Ẩm thực', description: 'Món ăn, công thức và cảm nhận về vị.' },
];

export const VOCABULARIES: VocabularySeed[] = [
  { id: 'dl-habit', word: 'habit', phonetic: '/ˈhæbɪt/', meaning: 'thói quen', example: 'I have a habit of reading before bed.', exampleTranslation: 'Tôi có thói quen đọc sách trước khi ngủ.', level: 'A2', topicSlug: 'daily-life' },
  { id: 'dl-routine', word: 'routine', phonetic: '/ruːˈtiːn/', meaning: 'lịch sinh hoạt, thói quen hằng ngày', example: 'My morning routine starts at six.', exampleTranslation: 'Lịch sinh hoạt buổi sáng của tôi bắt đầu lúc sáu giờ.', level: 'B1', topicSlug: 'daily-life' },
  { id: 'dl-commute', word: 'commute', phonetic: '/kəˈmjuːt/', meaning: 'đi lại hằng ngày (đi làm, đi học)', example: 'I commute to work by bike.', exampleTranslation: 'Tôi đi làm bằng xe đạp.', level: 'B1', topicSlug: 'daily-life' },
  { id: 'dl-chore', word: 'chore', phonetic: '/tʃɔːr/', meaning: 'việc vặt trong nhà', example: 'Washing dishes is my least favorite chore.', exampleTranslation: 'Rửa bát là việc vặt tôi ghét nhất.', level: 'A2', topicSlug: 'daily-life' },
  { id: 'tr-itinerary', word: 'itinerary', phonetic: '/aɪˈtɪnərəri/', meaning: 'lịch trình chuyến đi', example: 'Please check the itinerary before we leave.', exampleTranslation: 'Vui lòng kiểm tra lịch trình trước khi chúng ta đi.', level: 'B2', topicSlug: 'travel' },
  { id: 'tr-luggage', word: 'luggage', phonetic: '/ˈlʌɡɪdʒ/', meaning: 'hành lý', example: 'Our luggage was lost at the airport.', exampleTranslation: 'Hành lý của chúng tôi bị thất lạc ở sân bay.', level: 'A2', topicSlug: 'travel' },
  { id: 'tr-departure', word: 'departure', phonetic: '/dɪˈpɑːrtʃər/', meaning: 'sự khởi hành', example: 'The departure time is 8 a.m.', exampleTranslation: 'Giờ khởi hành là 8 giờ sáng.', level: 'B1', topicSlug: 'travel' },
  { id: 'tr-souvenir', word: 'souvenir', phonetic: '/ˌsuːvəˈnɪr/', meaning: 'quà lưu niệm', example: 'I bought a souvenir for my mother.', exampleTranslation: 'Tôi đã mua một món quà lưu niệm cho mẹ.', level: 'B1', topicSlug: 'travel' },
  { id: 'wk-deadline', word: 'deadline', phonetic: '/ˈdedlaɪn/', meaning: 'hạn chót', example: 'The deadline is next Friday.', exampleTranslation: 'Hạn chót là thứ Sáu tuần sau.', level: 'B1', topicSlug: 'work' },
  { id: 'wk-colleague', word: 'colleague', phonetic: '/ˈkɑːliːɡ/', meaning: 'đồng nghiệp', example: 'My colleague helped me finish the report.', exampleTranslation: 'Đồng nghiệp đã giúp tôi hoàn thành báo cáo.', level: 'B1', topicSlug: 'work' },
  { id: 'wk-negotiate', word: 'negotiate', phonetic: '/nɪˈɡoʊʃieɪt/', meaning: 'đàm phán, thương lượng', example: 'We need to negotiate the price.', exampleTranslation: 'Chúng ta cần thương lượng về giá.', level: 'B2', topicSlug: 'work' },
  { id: 'wk-promote', word: 'promote', phonetic: '/prəˈmoʊt/', meaning: 'thăng chức, thúc đẩy', example: 'She was promoted to manager last year.', exampleTranslation: 'Cô ấy được thăng chức lên quản lý năm ngoái.', level: 'B2', topicSlug: 'work' },
  { id: 'fd-delicious', word: 'delicious', phonetic: '/dɪˈlɪʃəs/', meaning: 'ngon', example: 'This soup is delicious!', exampleTranslation: 'Món súp này ngon quá!', level: 'A1', topicSlug: 'food' },
  { id: 'fd-recipe', word: 'recipe', phonetic: '/ˈresəpi/', meaning: 'công thức nấu ăn', example: 'Can you send me the recipe?', exampleTranslation: 'Bạn có thể gửi cho tôi công thức được không?', level: 'A2', topicSlug: 'food' },
  { id: 'fd-spicy', word: 'spicy', phonetic: '/ˈspaɪsi/', meaning: 'cay', example: 'The curry is very spicy.', exampleTranslation: 'Món cà ri này rất cay.', level: 'A2', topicSlug: 'food' },
  { id: 'fd-appetite', word: 'appetite', phonetic: '/ˈæpɪtaɪt/', meaning: 'cảm giác thèm ăn', example: 'I have a good appetite today.', exampleTranslation: 'Hôm nay tôi rất thèm ăn.', level: 'B1', topicSlug: 'food' },
];

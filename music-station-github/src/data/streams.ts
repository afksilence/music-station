import type { StreamStation } from '../types';

export const STREAMS: StreamStation[] = [
  // Российские станции
  { id: 'rusradio', name: 'Русское Радио', description: 'Популярные песни на русском языке', genre: 'Русский поп', url: 'https://rusradio.hostingradio.ru/rusradio128.mp3' },
  { id: 'europaplus', name: 'Европа Плюс', description: 'Главные радиохиты и новые треки', genre: 'Русский поп', url: 'https://ep128server.streamr.ru:8030/ep128' },
  { id: 'nashe', name: 'Наше Радио', description: 'Русский рок и альтернатива', genre: 'Русский рок', url: 'https://nashe1.hostingradio.ru/nashe-128.mp3' },
  { id: 'record', name: 'Радио Рекорд', description: 'Танцевальные хиты и клубные миксы', genre: 'Данс / Клуб', url: 'https://air.unmixed.ru/record320' },
  { id: 'dfm', name: 'DFM', description: 'Русский dance и электронная музыка', genre: 'Данс / Электроника', url: 'https://dfm.hostingradio.ru/dfm96.aacp' },
  { id: 'shanson', name: 'Радио Шансон', description: 'Шансон, городские романсы и авторская песня', genre: 'Шансон', url: 'https://chanson.hostingradio.ru:8041/chanson128.mp3' },
  { id: 'dorognoe', name: 'Дорожное Радио', description: 'Музыка для дороги и долгих поездок', genre: 'Русский поп', url: 'https://dorognoe.hostingradio.ru/dorognoe' },
  { id: 'retrofm', name: 'Ретро FM', description: 'Хиты прошлых десятилетий', genre: 'Ретро / Хиты', url: 'https://retroserver.streamr.ru:8043/retro128' },
  { id: 'radio7', name: 'Радио 7 на семи холмах', description: 'Музыка разных лет без резких перепадов', genre: 'Ретро / Поп', url: 'https://radio7.hostingradio.ru:8040/radio7256.mp3' },
  { id: 'mayak', name: 'Радио Маяк', description: 'Разговорная программа и музыка', genre: 'Общественное радио', url: 'https://icecast-vgtrk.cdnvideo.ru/mayakfm' },
  { id: 'radio-rus', name: 'Радио России', description: 'Общественный эфир и музыкальная классика', genre: 'Общественное радио', url: 'https://icecast-vgtrk.cdnvideo.ru/rrzonam_mp3_128kbps' },
  { id: 'vesti', name: 'Вести FM', description: 'Новости и спокойный музыкальный фон', genre: 'Новости / Фон', url: 'https://icecast-vgtrk.cdnvideo.ru/vestifm' },
  { id: 'zvezda', name: 'Радио Звезда', description: 'Музыка и программы о культуре', genre: 'Культура', url: 'https://icecast-zvezda.mediacdn.ru/radio/zvezda/zvezda_128' },
  { id: 'kommersant', name: 'Коммерсантъ FM', description: 'Деловые новости и музыка', genre: 'Новости / Бизнес', url: 'https://kommersant77.hostingradio.ru:8085/kommersant128.mp3' },
  { id: 'bfm', name: 'Бизнес FM', description: 'Экономика, интервью и музыка', genre: 'Новости / Бизнес', url: 'https://bfm.hostingradio.ru:9075/fm' },
  { id: 'silver', name: 'Серебряный дождь', description: 'Культурный эфир и спокойная музыка', genre: 'Культура / Музыка', url: 'https://silverrain.hostingradio.ru/silver128.mp3' },
  { id: 'dacha', name: 'Радио Дача', description: 'Дачные хиты и лёгкая музыка', genre: 'Русский поп', url: 'https://listen2.vdfm.ru:8000/dacha' },
  { id: 'pifm', name: 'Пи FM', description: 'Неформатная музыка и авторский эфир', genre: 'Инди / Авторское', url: 'https://cdn.pifm.ru/mp3' },
  { id: 'jazz-ru', name: 'Радио Джаз 89,1', description: 'Джазовая музыка без перерыва', genre: 'Джаз', url: 'https://jazz.streamr.ru/jazz-128.mp3' },
  { id: 'russian-wave', name: 'Русская Волна', description: 'Русский рок и песни близкие по духу', genre: 'Русский рок', url: 'https://ru2.volna.top/RuWave48' },
  { id: 'rodnye-dorogi', name: 'Радио Родных дорог', description: 'Песни про дорогу, любовь и дом', genre: 'Русский поп', url: 'https://stream1.radiord.ru:8000/live128.mp3' },
  { id: 'radonezh', name: 'Радонеж', description: 'Духовная музыка и спокойный эфир', genre: 'Духовное / Классика', url: 'https://icecast-radonezh.cdnvideo.ru/rad' },

  // SomaFM
  { id: 'groovesalad', name: 'Groove Salad', description: 'Мягкий даунтемпо и инструментальный грув', genre: 'Chill / Downtempo', url: 'https://ice1.somafm.com/groovesalad-128-mp3' },
  { id: 'secretagent', name: 'Secret Agent', description: 'Джазовые тени и шпионские темы', genre: 'Jazz / Lounge', url: 'https://ice1.somafm.com/secretagent-128-mp3' },
  { id: 'dronezone', name: 'Drone Zone', description: 'Эмбиент для глубокой концентрации', genre: 'Ambient', url: 'https://ice1.somafm.com/dronezone-128-mp3' },
  { id: 'indiepop', name: 'Indie Pop Rocks!', description: 'Инди-поп и гитарные мелодии', genre: 'Indie', url: 'https://ice1.somafm.com/indiepop-128-mp3' },
  { id: 'beatblender', name: 'Beat Blender', description: 'Электроника с живым битом', genre: 'Electronic', url: 'https://ice1.somafm.com/beatblender-128-mp3' },
  { id: 'fluid', name: 'Fluid', description: 'Прогрессив и управляемый ритм', genre: 'Progressive', url: 'https://ice1.somafm.com/fluid-128-mp3' },
  { id: 'bootliquor', name: 'Bootliquor', description: 'Американа, кантри и фолк', genre: 'Country / Folk', url: 'https://ice1.somafm.com/bootliquor-128-mp3' },
  { id: 'lush', name: 'Lush', description: 'Тёплый вокал и мягкий поп', genre: 'Vocal / Chill', url: 'https://ice1.somafm.com/lush-128-mp3' },
  { id: 'sonicuniverse', name: 'Sonic Universe', description: 'Психоделия и космический джаз', genre: 'Psychedelic / Jazz', url: 'https://ice1.somafm.com/sonicuniverse-128-mp3' },
  { id: 'illstreet', name: 'Illinois Street Lounge', description: 'Лаунж, свинг и винтажные ритмы', genre: 'Lounge / Swing', url: 'https://ice1.somafm.com/illstreet-128-mp3' },
  { id: 'poptron', name: 'PopTron', description: 'Синти-поп и электроклэш', genre: 'Synthpop', url: 'https://ice1.somafm.com/poptron-128-mp3' },
  { id: 'digitalis', name: 'Digitalis', description: 'Медленная электроника и звуковые ландшафты', genre: 'Ambient / Electronic', url: 'https://ice1.somafm.com/digitalis-128-mp3' },
  { id: 'covers', name: 'Covers', description: 'Кавер-версии знакомых песен', genre: 'Covers', url: 'https://ice1.somafm.com/covers-128-mp3' },
  { id: 'u80s', name: 'underground80s', description: 'Восьмидесятые без радиоформата', genre: '80s / New Wave', url: 'https://ice1.somafm.com/u80s-128-mp3' },
  { id: 'dubstep', name: 'Dubstep', description: 'Бас, дабстеп и тяжёлые биты', genre: 'Dubstep / Bass', url: 'https://ice1.somafm.com/dubstep-128-mp3' },
  { id: '7soul', name: 'Seven Inch Soul', description: 'Классический соул и фанк на виниле', genre: 'Soul / Funk', url: 'https://ice1.somafm.com/7soul-128-mp3' },
  { id: 'seventies', name: 'Left Coast 70s', description: 'Классический рок и психоделия семидесятых', genre: 'Classic Rock', url: 'https://ice1.somafm.com/seventies-128-mp3' },
  { id: 'defcon', name: 'DEF CON Radio', description: 'Техно и электронный драйв', genre: 'Techno', url: 'https://ice1.somafm.com/defcon-128-mp3' },
  { id: 'metal', name: 'Metal Detector', description: 'Метал разных направлений', genre: 'Metal', url: 'https://ice1.somafm.com/metal-128-mp3' },

  // Radio Paradise
  { id: 'rp-rock', name: 'Radio Paradise · Rock', description: 'Подборка гитарной музыки без джаза и электроники', genre: 'Rock', url: 'https://stream.radioparadise.com/rock-128' },
  { id: 'rp-mellow', name: 'Radio Paradise · Mellow', description: 'Спокойная музыка для отдыха и вечера', genre: 'Mellow / Chill', url: 'https://stream.radioparadise.com/mellow-128' },
  { id: 'rp-eclectic', name: 'Radio Paradise · Eclectic', description: 'Смесь жанров и редких находок', genre: 'Eclectic', url: 'https://stream.radioparadise.com/eclectic-128' },
  { id: 'rp-global', name: 'Radio Paradise · Global', description: 'Музыка со всего мира', genre: 'World', url: 'https://stream.radioparadise.com/global-128' },

  // Другие
  { id: 'kexp', name: 'KEXP 90.3', description: 'Инди, альтернатива и новые имена из Сиэтла', genre: 'Indie / Alternative', url: 'https://kexp-mp3-128.streamguys1.com/kexp128.mp3' },
];

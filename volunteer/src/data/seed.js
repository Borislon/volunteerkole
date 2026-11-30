// Примерни данни. Датите са спрямо днешния ден, за да изглеждат кампаниите винаги актуални.
const DAY = 86400000;
const iso = (offset) => new Date(Date.now() + offset * DAY).toISOString().slice(0, 10);

export function createSeed() {
  const users = [
    { id: 'u-admin', role: 'admin', name: 'Администратор', email: 'admin@volunteer.bg', password: 'admin123', city: 'София', bio: 'Следя за качеството на съдържанието и подпомагам общността.', blocked: false, createdAt: iso(-200) },
    { id: 'u-org1', role: 'organization', name: 'Зелен Пловдив', email: 'zelen@volunteer.bg', password: 'org123', city: 'Пловдив', bio: 'Сдружение, което организира почиствания, залесявания и еко обучения в Пловдив и региона.', blocked: false, createdAt: iso(-150) },
    { id: 'u-org2', role: 'organization', name: 'Дом на надеждата', email: 'nadezhda@volunteer.bg', password: 'org123', city: 'София', bio: 'Подкрепяме деца и възрастни хора в нужда с храна, уроци и компания.', blocked: false, createdAt: iso(-140) },
    { id: 'u-org3', role: 'organization', name: 'Приятели на животните', email: 'priyateli@volunteer.bg', password: 'org123', city: 'Варна', bio: 'Грижим се за бездомни кучета и котки и търсим семейства за тях.', blocked: false, createdAt: iso(-120) },
    { id: 'u-vol1', role: 'volunteer', name: 'Мария Георгиева', email: 'maria@volunteer.bg', password: 'vol123', city: 'Пловдив', bio: 'Студентка по педагогика. Обичам да работя с деца и да съм сред природата.', blocked: false, createdAt: iso(-90) },
    { id: 'u-vol2', role: 'volunteer', name: 'Иван Петров', email: 'ivan@volunteer.bg', password: 'vol123', city: 'Варна', bio: 'Програмист, който отделя съботите си за добри каузи.', blocked: false, createdAt: iso(-60) },
    { id: 'u-vol3', role: 'volunteer', name: 'Елена Димитрова', email: 'elena@volunteer.bg', password: 'vol123', city: 'София', bio: 'Учителка по литература и доброволец от 5 години.', blocked: false, createdAt: iso(-45) },
    { id: 'u-vol4', role: 'volunteer', name: 'Георги Стоянов', email: 'georgi@volunteer.bg', password: 'vol123', city: 'Пловдив', bio: 'Нов в доброволчеството и нетърпелив да помага.', blocked: false, createdAt: iso(-8) },
  ];

  const campaigns = [
    {
      id: 'c1', orgId: 'u-org1', category: 'environment', city: 'Пловдив', date: iso(6), hours: 4, spots: 40, joined: 27, status: 'active',
      title: 'Почистване на Бунарджика',
      description: 'Заедно ще почистим пътеките и поляните на един от символите на Пловдив. Осигуряваме ръкавици, чували и чай за всички участници.',
      tasks: ['Събиране на отпадъци по пътеките', 'Сортиране на събраното', 'Засаждане на цветя при входа'],
      createdAt: iso(-12),
    },
    {
      id: 'c2', orgId: 'u-org3', category: 'animals', city: 'Варна', date: iso(2), hours: 3, spots: 15, joined: 9, status: 'active',
      title: 'Разходка с кучетата от приюта',
      description: 'Кучетата в приюта имат нужда от движение и внимание. Ще разходите по двойки любимците ни и ще им помогнете да свикнат с хората.',
      tasks: ['Разходка на кучета по двойки', 'Почистване на боксовете', 'Снимки за обяви за осиновяване'],
      createdAt: iso(-9),
    },
    {
      id: 'c3', orgId: 'u-org2', category: 'education', city: 'Пловдив', date: iso(3), hours: 2, spots: 12, joined: 8, status: 'active',
      title: 'Помощ с уроците за деца от начален курс',
      description: 'Всеки четвъртък помагаме на деца от 1. до 4. клас с домашните и четенето. Не са нужни педагогически умения – само търпение.',
      tasks: ['Помощ с домашните', 'Четене на глас', 'Образователни игри'],
      createdAt: iso(-20),
    },
    {
      id: 'c4', orgId: 'u-org2', category: 'social', city: 'София', date: iso(14), hours: 5, spots: 25, joined: 11, status: 'active',
      title: 'Празнична трапеза за възрастни хора',
      description: 'Организираме топъл обяд и концерт за самотни възрастни хора. Търсим помощници за сервиране, украса и разговор с гостите.',
      tasks: ['Подредба и украса на залата', 'Сервиране на храна', 'Придружаване на гостите'],
      createdAt: iso(-7),
    },
    {
      id: 'c5', orgId: 'u-org2', category: 'health', city: 'Бургас', date: iso(10), hours: 3, spots: 60, joined: 34, status: 'active',
      title: 'Кръводарителска кампания',
      description: 'Заедно с местния център по трансфузионна хематология организираме ден за кръводаряване. Нуждаем се от хора за регистрация и ориентиране.',
      tasks: ['Регистрация на донорите', 'Раздаване на информационни материали', 'Подкрепа след даряването'],
      createdAt: iso(-6),
    },
    {
      id: 'c6', orgId: 'u-org2', category: 'culture', city: 'Русе', date: iso(20), hours: 3, spots: 10, joined: 4, status: 'active',
      title: 'Работилница по рисуване с деца',
      description: 'Творческа среща с деца от социален дом. Нужни са хора, които обичат да рисуват, лепят и се смеят заедно.',
      tasks: ['Подготовка на материалите', 'Водене на малка група деца', 'Подреждане на изложба'],
      createdAt: iso(-5),
    },
    {
      id: 'c7', orgId: 'u-org3', category: 'animals', city: 'Пловдив', date: iso(9), hours: 6, spots: 18, joined: 6, status: 'active',
      title: 'Освежаване на приют за животни',
      description: 'Боядисваме, ремонтираме и подреждаме приюта преди зимата, за да са топли и сухи около 80 животни.',
      tasks: ['Боядисване на помещения', 'Поправка на колибки', 'Пренасяне на дарения'],
      createdAt: iso(-4),
    },
    {
      id: 'c8', orgId: 'u-org2', category: 'social', city: 'Пловдив', date: iso(5), hours: 4, spots: 30, joined: 15, status: 'active',
      title: 'Зимна кампания: дрехи и храна',
      description: 'Събираме, сортираме и раздаваме топли дрехи и хранителни пакети на семейства в нужда.',
      tasks: ['Приемане и сортиране на дарения', 'Опаковане на пакети', 'Раздаване на семействата'],
      createdAt: iso(-3),
    },
    {
      id: 'c9', orgId: 'u-org1', category: 'environment', city: 'Стара Загора', date: iso(18), hours: 4, spots: 25, joined: 0, status: 'pending',
      title: 'Еко ден в училище',
      description: 'Интерактивен ден за ученици с игри за рециклиране и засаждане на училищна градина.',
      tasks: ['Водене на игри за рециклиране', 'Засаждане на растения', 'Помощ при организацията'],
      createdAt: iso(-1),
    },
    {
      id: 'c10', orgId: 'u-org1', category: 'environment', city: 'Пловдив', date: iso(-20), hours: 8, spots: 50, joined: 38, status: 'completed',
      title: 'Есенно почистване на парка',
      description: 'Голямо есенно почистване на градския парк с над 40 доброволци.',
      tasks: ['Събиране на листа и отпадъци'],
      createdAt: iso(-45),
    },
    {
      id: 'c11', orgId: 'u-org2', category: 'social', city: 'София', date: iso(-35), hours: 10, spots: 30, joined: 22, status: 'completed',
      title: 'Благотворителен базар',
      description: 'Двудневен базар в полза на деца без родителски грижи.',
      tasks: ['Подредба на щандове', 'Продажби', 'Касa и отчет'],
      createdAt: iso(-60),
    },
    {
      id: 'c12', orgId: 'u-org2', category: 'education', city: 'Пловдив', date: iso(-60), hours: 12, spots: 20, joined: 14, status: 'completed',
      title: 'Лятна академия „Учим заедно“',
      description: 'Седмица с занимания по четене, математика и изкуства за деца от малки населени места.',
      tasks: ['Водене на занимания', 'Организиране на игри'],
      createdAt: iso(-85),
    },
  ];

  const app = (id, campaignId, userId, status, message = '') => ({ id, campaignId, userId, status, message, createdAt: iso(-2) });

  const applications = [
    app('a1', 'c10', 'u-vol1', 'completed'),
    app('a2', 'c11', 'u-vol1', 'completed'),
    app('a3', 'c12', 'u-vol1', 'completed'),
    app('a4', 'c1', 'u-vol1', 'approved', 'Ще дойда с две приятелки!'),
    app('a5', 'c3', 'u-vol1', 'pending', 'Уча педагогика и с радост ще помагам.'),
    app('a6', 'c4', 'u-vol1', 'rejected'),
    app('a7', 'c1', 'u-vol2', 'pending', 'Имам собствена количка за отпадъци.'),
    app('a8', 'c2', 'u-vol2', 'approved'),
    app('a9', 'c10', 'u-vol2', 'completed'),
    app('a10', 'c1', 'u-vol3', 'pending'),
    app('a11', 'c3', 'u-vol3', 'approved'),
    app('a12', 'c11', 'u-vol3', 'completed'),
    app('a13', 'c12', 'u-vol3', 'completed'),
    app('a14', 'c1', 'u-vol4', 'pending', 'Това ми е първа кампания, но съм много мотивиран.'),
    app('a15', 'c8', 'u-vol4', 'pending'),
  ];

  const ago = (minutes) => new Date(Date.now() - minutes * 60000).toISOString();
  const msg = (id, campaignId, volunteerId, from, text, minutesAgo) => ({
    id, campaignId, volunteerId, from, text, createdAt: ago(minutesAgo),
  });

  const messages = [
    msg('m1', 'c1', 'u-vol1', 'u-vol1', 'Здравейте! Трябва ли да нося собствени ръкавици?', 190),
    msg('m2', 'c1', 'u-vol1', 'u-org1', 'Здравей, Мария! Осигуряваме ръкавици и чували, но носете удобни обувки и бутилка вода.', 150),
    msg('m3', 'c1', 'u-vol1', 'u-vol1', 'Супер, благодаря! Ще дойда с две приятелки.', 140),
    msg('m4', 'c1', 'u-vol1', 'u-org1', 'Чудесно, ще ви чакаме в 9:30 при входа на парка.', 20),
    msg('m5', 'c2', 'u-vol2', 'u-vol2', 'Добър ден! Може ли да доведа и моето куче за социализация?', 300),
    msg('m6', 'c2', 'u-vol2', 'u-org3', 'Здравей, Иване! Заради карантината не приемаме външни животни, но ще ти намерим другар в приюта.', 60),
    msg('m7', 'c3', 'u-vol3', 'u-vol3', 'Здравейте, има ли възрастови ограничения за доброволците?', 45),
  ];

  // Кой докъде е прочел: в началните разговори чака отговор само по едно съобщение.
  const readTo = (id) => messages.find((m) => m.id === id).createdAt;
  const reads = {
    'c1|u-vol1|u-vol1': readTo('m3'),
    'c1|u-vol1|u-org1': readTo('m3'),
    'c2|u-vol2|u-vol2': readTo('m5'),
    'c2|u-vol2|u-org3': readTo('m5'),
  };

  return { users, campaigns, applications, messages, reads, pins: {}, cleared: {} };
}

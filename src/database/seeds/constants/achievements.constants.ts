/* eslint-disable max-len */

import { TeamType } from '@/constants/team-type';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';

import { BonusImpact } from '@/constants/bonus-impact';
import { AchievementId } from '@/constants/achievement-id';
import { AchievementGrade } from '@/constants/achievement-grade';
import {
  AchievingDayType,
  AchievingType,
  PossibleAchievingDaysIntervals,
} from '@/constants/achievement-conditions';

type AchievementSeed = Omit<AchievementEntity, ExcludedEntityKeys | BaseEntityKeys>;
type ExcludedEntityKeys = 'users';
type BaseEntityKeys =
  | 'createdAt'
  | 'updatedAt'
  | 'hasId'
  | 'save'
  | 'remove'
  | 'softRemove'
  | 'recover'
  | 'reload';

export const StepsPerDayAchievements: AchievementSeed[][] = [
  [
    {
      id: AchievementId.MASKA_DIKARYA_IZ_DZHUNGLEJ,
      grade: AchievementGrade.LOW,
      team: TeamType.druids,
      name: 'Маска дикаря из джунглей',
      description:
        'Ты в самом рассвете сил! Знак солнца умножит твое количество шагов, а знак луны будет прибавлять 300 шагов.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 5000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Знак утреннего солнца',
      secondChoiceLabel: 'Знак полной луны',
      externalId: '002',
    },
    {
      id: AchievementId.MASKA_1_0_BETA,
      grade: AchievementGrade.LOW,
      team: TeamType.cyborgs,
      name: 'Маска 1.0 beta',
      description:
        'Покажи, что ты умеешь! Настрой распаковку для умножения шагов или выучи навык плавления проводов для прибавления 300 шагов в конце каждого дня.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 5000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Навык быстрой распаковки',
      secondChoiceLabel: 'Навык плавления проводов',
      externalId: '102',
    },
  ],
  [
    {
      id: AchievementId.MASKA_VYSOKOGORNOGO_SLEDOPYTA,
      grade: AchievementGrade.LOW,
      team: TeamType.druids,
      name: 'Маска высокогорного следопыта',
      description:
        'Да здравствует хранитель троп! Зачарование земли умножит твое количество шагов, а зачарование огня будет прибавлять 300 шагов.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 7000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Зачарование родной земли',
      secondChoiceLabel: 'Закалка огня костра',
      externalId: '003',
    },
    {
      id: AchievementId.MASKA_NEXTGEN,
      grade: AchievementGrade.LOW,
      team: TeamType.cyborgs,
      name: 'Маска "NEXTGEN"',
      description:
        'Твое время продвижения не иссякнет! Сделай хромированные вставки для умножения шагов или улучши вентиляцию для прибавления шагов в конце каждого дня.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 7000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Хромированные вставки',
      secondChoiceLabel: 'Мощная вентиляция',
      externalId: '103',
    },
  ],
  [
    {
      id: AchievementId.MASKA_EKZOTICHESKOGO_HISHNIKA,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.druids,
      name: 'Маска экзотического хищника',
      description:
        'Все тебе по зубам! Укрытие в кустах умножит шаги, а маскировка в траве прибавит тебе шагов в конце каждого дня.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 10000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Притаившийся в кустах',
      secondChoiceLabel: 'Затаившийся в высокой траве',
      externalId: '006',
    },
    {
      id: AchievementId.MASKA_BIG_ID,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.cyborgs,
      name: 'Маска "Big ID"',
      description:
        'Достойный может разобраться с данными! Обнови серверы для умножения шагов или пропатчи обоняние для прибавления шагов в конце каждого дня.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 10000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Обновление серверной комнаты',
      secondChoiceLabel: 'Нейропатч на обоняние',
      externalId: '106',
    },
  ],
  [
    {
      id: AchievementId.MASKA_MORCKOGO_HISHNIKA,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.druids,
      name: 'Маска морcкого хищника',
      description:
        'Ты погрузился в гонку с головой! Вишневый чарм для умножения шагов или малиновый для прибавления в конце каждого дня.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 16000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Вишневый чарм',
      secondChoiceLabel: 'Малиновый чарм',
      externalId: '007',
    },
    {
      id: AchievementId.MASKA_INTERFEJS_2_0,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.cyborgs,
      name: 'Маска "Интерфейс 2.0"',
      description:
        'Ты обновил интерфейс! Повысь разрешение для умножения шагов или проработай UI для прибавления шагов в конце каждого дня.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 16000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Повышенное разрешение',
      secondChoiceLabel: 'Проработанный UI',
      externalId: '107',
    },
  ],
  [
    {
      id: AchievementId.MASKA_VOZHAKA_PUSTYNNOJ_STAI,
      grade: AchievementGrade.HIGH,
      team: TeamType.druids,
      name: 'Маска вожака пустынной стаи',
      description:
        'Все идут за тобой! Легкая поступь для умножения шагов или ускоренный марш для прибавления в конце каждого дня.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 18000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Легкая поступь по песку',
      secondChoiceLabel: 'Ускоренный марш по тропам',
      externalId: '012',
    },
    {
      id: AchievementId.MASKA_NEJROSETEVAYA_AIXL,
      grade: AchievementGrade.HIGH,
      team: TeamType.cyborgs,
      name: 'Нейросетевая маска "AXEChat"',
      description:
        'Недоступное доступно! Пoлучи генератор ключей для умножения шагов или электронную отмычку для прибавления шагов в конце каждого дня.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 18000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Генератор ключей',
      secondChoiceLabel: 'Электронная отмычка',
      externalId: '112',
    },
  ],
  [
    {
      id: AchievementId.MASKA_LESNOGO_PREDVODITELYA,
      grade: AchievementGrade.HIGH,
      team: TeamType.druids,
      name: 'Маска лесного предводителя',
      description:
        'Никто с тобой больше не поспорит! Заряд ночной молнии для умножения шагов или жаркий рассвет для прибавления шагов.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 20000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Заряд ночной молнии',
      secondChoiceLabel: 'Заряд жаркого рассвета',
      externalId: '013',
    },
    {
      id: AchievementId.MASKA_SKAJNET_3_0,
      grade: AchievementGrade.HIGH,
      team: TeamType.cyborgs,
      name: 'Маска "Скайнет 3.0"',
      description:
        'Ты един с электронным помощником! Изучи обаяние для умножения шагов или юмор для прибавления шагов в конце каждого дня.',
      condition: { type: AchievingType.STEPS_PER_DAY, steps: 20000 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Digital-обаяние',
      secondChoiceLabel: 'Технический юмор',
      externalId: '113',
    },
  ],
];

export const ForDailyStepGoalsAchievements: AchievementSeed[][] = [
  [
    {
      id: AchievementId.MASKA_12_ZHRIC,
      grade: AchievementGrade.LOW,
      team: TeamType.druids,
      name: 'Маска 12 магов',
      description:
        'Духи следуют за тобой шаг в шаг! Выпей зелье из хищного винограда для умножения шагов или зелье из трав для прибавления шагов.',
      condition: { type: AchievingType.DAILY_STEP_GOALS_IN_ROW, days: 1 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Зелье из хищного винограда',
      secondChoiceLabel: 'Зелье из лечебных трав',
      externalId: '004',
    },
    {
      id: AchievementId.MASKA_SINTEZIROVANNOJ_AMBRY,
      grade: AchievementGrade.LOW,
      team: TeamType.cyborgs,
      name: 'Маска синтезированной амбры',
      description:
        'На твоей карте открылись новые горизонты! Благоухающие пиксели для умножения шагов или стойкий аромат для прибавления шагов в конце каждого дня.',
      condition: { type: AchievingType.DAILY_STEP_GOALS_IN_ROW, days: 1 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Благоухающие пиксели',
      secondChoiceLabel: 'Стойкий аромат',
      externalId: '104',
    },
  ],
  [
    {
      id: AchievementId.MASKA_SOVET_LESNYH_DRIAD,
      grade: AchievementGrade.LOW,
      team: TeamType.druids,
      name: 'Маска "Совет лесных дриад"',
      description:
        'Совет избрал тебя председателем! Выбирай напиток 5 ягод для умножения шагов или грибной пирог для прибавления шагов.',
      condition: { type: AchievingType.DAILY_STEP_GOALS_IN_ROW, days: 7 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Напиток 5 ягод',
      secondChoiceLabel: 'Пирог из грибов кашатри',
      externalId: '005',
    },
    {
      id: AchievementId.MASKA_32_BIT,
      grade: AchievementGrade.LOW,
      team: TeamType.cyborgs,
      name: 'Маска "32bit"',
      description:
        'Твое быстродействие на высоте! Установи твики для умножения шагов или оптимизируй код для прибавления шагов в конце каждого дня.',
      condition: { type: AchievingType.DAILY_STEP_GOALS_IN_ROW, days: 7 },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Программные твики',
      secondChoiceLabel: 'Оптимизированный код',
      externalId: '105',
    },
  ],
];

export const StepsPerDayTypeAchievements: AchievementSeed[][] = [
  [
    {
      id: AchievementId.MASKA_CVETOCHNYJ_LUG,
      grade: AchievementGrade.HIGH,
      team: TeamType.druids,
      name: 'Маска "Цветочный луг"',
      description:
        'Все цветы оборачиваются в твою сторону! Сделай венок для умножения шагов или собери букет для прибавления шагов.',
      condition: {
        type: AchievingType.STEPS_PER_DAY_TYPE,
        dayType: AchievingDayType.WEEKEND,
        steps: 15000,
      },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Венок из одуванчиков',
      secondChoiceLabel: 'Букет луговых цветов',
      externalId: '014',
    },
    {
      id: AchievementId.MASKA_BRUTE_FORCE,
      grade: AchievementGrade.HIGH,
      team: TeamType.cyborgs,
      name: 'Маска "AXEFY"',
      description:
        'Тебе доступны новые базы данных! Получи полный доступ для умножения шагов или проведи сканирование для прибавления шагов в конце каждого дня.',
      condition: {
        type: AchievingType.STEPS_PER_DAY_TYPE,
        dayType: AchievingDayType.WEEKEND,
        steps: 15000,
      },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Полный доступ',
      secondChoiceLabel: 'Глубокое сканирование',
      externalId: '114',
    },
  ],
  [
    {
      id: AchievementId.MASKA_TEMNOGO_SANDALA,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.druids,
      name: 'Маска темного сандала',
      description:
        'Каждая пчела теперь тебя уважает! Выбирай цветочный аромат для умножения шагов или запах темной коры для прибавления в конце каждого дня.',
      condition: {
        type: AchievingType.STEPS_PER_DAY_TYPE,
        dayType: AchievingDayType.WEEKDAY,
        steps: 12000,
      },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Цветочный аромат',
      secondChoiceLabel: 'Запах темной коры',
      externalId: '008',
    },
    {
      id: AchievementId.MASKA_CHERNOGO_BAZILI,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.cyborgs,
      name: 'Маска черного базили-k/A',
      description:
        'Ты погрузился в матрицу! Красная таблетка для умножения шагов или Синяя для прибавления шагов в конце каждого дня.',
      condition: {
        type: AchievingType.STEPS_PER_DAY_TYPE,
        dayType: AchievingDayType.WEEKDAY,
        steps: 12000,
      },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Красная таблетка',
      secondChoiceLabel: 'Синяя таблетка',
      externalId: '108',
    },
  ],
];

export const ForScanningReceiptAchievements: AchievementSeed[][] = [
  [
    {
      id: AchievementId.MASKA_VODNYJ_MIR,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.druids,
      name: 'Маска "Водный мир"',
      description:
        'Ты получил священный артефакт! Тебе доступны заговор морского ветра для умножения шагов или заговор знойной жары для прибавления шагов.',
      condition: { type: AchievingType.SCANNING_RECEIPT },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Заговор морского ветра',
      secondChoiceLabel: 'Заговор знойной жары',
      externalId: '011',
    },
    {
      id: AchievementId.MASKA_C_VISION,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.cyborgs,
      name: 'Маска "C-vision"',
      description:
        'Ты достиг высот в поисках! Устрани баги для умножения шагов или найди баги для прибавления шагов в конце каждого дня.',
      condition: { type: AchievingType.SCANNING_RECEIPT },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Устранение багов',
      secondChoiceLabel: 'Поиск пасхалок',
      externalId: '111',
    },
  ],
];

export const ForStepsPerIntervalDaysAchievements: AchievementSeed[][] = [
  [
    {
      id: AchievementId.MASKA_DIKOGO_VETIVERA,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.druids,
      name: 'Маска дикого ветивера',
      description:
        'Твоя связь с лесом крепнет! Наложи заговор закаленного металла на прочность для умножения или зачарование на стойкость ивы для прибавления шагов.',
      condition: {
        type: AchievingType.STEPS_PER_INTERVAL_OF_DAYS,
        days: PossibleAchievingDaysIntervals.SEVEN,
        steps: 100000,
      },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Заговор на прочность',
      secondChoiceLabel: 'Зачарование на стойкость',
      externalId: '009',
    },
    {
      id: AchievementId.MASKA_7_DIMENSIONAL,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.cyborgs,
      name: 'Маска "7 измерение"',
      description:
        'Ты в сети как рыба в воде! Распутай измерения для умножения шагов или раздели сознание для прибавления шагов в конце каждого дня.',
      condition: {
        type: AchievingType.STEPS_PER_INTERVAL_OF_DAYS,
        days: PossibleAchievingDaysIntervals.SEVEN,
        steps: 100000,
      },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Распутанные измерения',
      secondChoiceLabel: 'Засплитанное сознание',
      externalId: '109',
    },
  ],
  [
    {
      id: AchievementId.MASKA_MOLODOGO_DUBA,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.druids,
      name: 'Маска молодого дуба',
      description:
        'Духи леса на твоей стороне! Получи оберег из желудей для умножения шагов или оберег из смолы для прибавления шагов в конце дня.',
      condition: {
        type: AchievingType.STEPS_PER_INTERVAL_OF_DAYS,
        days: PossibleAchievingDaysIntervals.FIVE,
        steps: 70000,
      },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Оберег из желудей',
      secondChoiceLabel: 'Оберег из смолы',
      externalId: '010',
    },
    {
      id: AchievementId.MASKA_5_DIMENSIONAL,
      grade: AchievementGrade.MIDDLE,
      team: TeamType.cyborgs,
      name: 'Маска "5 измерение"',
      description:
        'Двигайся в том же темпе! Генератор ответов для умножения шагов или пространственное ориентирование для прибавления шагов в конце каждого дня.',
      condition: {
        type: AchievingType.STEPS_PER_INTERVAL_OF_DAYS,
        days: PossibleAchievingDaysIntervals.FIVE,
        steps: 70000,
      },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Генерация ответов',
      secondChoiceLabel: 'Пространственное ориентирование',
      externalId: '110',
    },
  ],
];

export const ForChoosingSideAchievements: AchievementSeed[][] = [
  [
    {
      id: AchievementId.MASKA_POSVYASHENIYA,
      grade: AchievementGrade.LOW,
      team: TeamType.druids,
      name: 'Маска посвящения',
      description:
        'Теперь ты с нами! Выбирай свою магию. Магия лесного дождя умножит твое количество шагов, а магия туманного рассвета будет прибавлять 300 шагов.',
      condition: { type: AchievingType.CHOOSING_SIDE },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Магия лесного дождя',
      secondChoiceLabel: 'Магия туманного рассвета',
      externalId: '001',
    },
    {
      id: AchievementId.MASKA_INICIACII,
      grade: AchievementGrade.LOW,
      team: TeamType.cyborgs,
      name: 'Маска инициации',
      description:
        'Теперь ты среди нас! Смажь шестеренки для умножения шагов или включи защиту от перегрева для прибавления 300 шагов в конце каждого дня.',
      condition: { type: AchievingType.CHOOSING_SIDE },
      firstChoiceBonus: 0.05,
      secondChoiceBonus: 300,
      firstChoiceBonusImpact: BonusImpact.multiplication,
      secondChoiceBonusImpact: BonusImpact.addition,
      firstChoiceLabel: 'Смазанные шестерни',
      secondChoiceLabel: 'Защита от перегрева',
      externalId: '101',
    },
  ],
];

export const ForVictoryAchievements: AchievementSeed[][] = [
  [
    {
      id: AchievementId.MASKA_TYSYACHA_AROMATOV,
      grade: AchievementGrade.HIGH,
      team: TeamType.druids,
      name: 'Маска Тысячи ароматов',
      description:
        // eslint-disable-next-line quotes
        "GG's! Твой поход окончен, возвращайся в город победителем с легендарной маской. Лайки, подписки, деньги и тачки жду тебя в мегаполисе AXE!",
      condition: { type: AchievingType.VICTORY },
      externalId: '015',
    },
    {
      id: AchievementId.MASKA_DOSTIGATORA,
      grade: AchievementGrade.HIGH,
      team: TeamType.cyborgs,
      name: 'Маска Достигатора',
      description:
        'Вот и всё… Неплохая получилась история. Интересная, весёлая, порой немного грустная. Она подарила тебе бесценный опыт и маску, а мегаполису вернула единство. Теперь только релAXE.',
      condition: { type: AchievingType.VICTORY },
      externalId: '115',
    },
  ],
];

const achievementsConfig: AchievementSeed[][] = [
  ...ForChoosingSideAchievements,
  ...StepsPerDayAchievements,
  ...ForDailyStepGoalsAchievements,
  ...StepsPerDayTypeAchievements,
  ...ForScanningReceiptAchievements,
  ...ForStepsPerIntervalDaysAchievements,
  ...ForVictoryAchievements,
];

export default achievementsConfig;

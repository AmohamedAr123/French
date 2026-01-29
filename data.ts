import { VocabularyWord, Category } from './types';

export const vocabList: VocabularyWord[] = [
  // Noms Masculins
  { id: 'm1', french: 'un équipement', arabic: 'آلة / معدة', category: Category.MascNoun },
  { id: 'm2', french: 'un entraînement', arabic: 'تدريب', category: Category.MascNoun },
  { id: 'm3', french: 'un but', arabic: 'هدف', category: Category.MascNoun },
  { id: 'm4', french: 'un tournoi', arabic: 'دورة / دوري', category: Category.MascNoun },
  { id: 'm5', french: 'un résultat', arabic: 'نتيجة', category: Category.MascNoun },
  { id: 'm6', french: 'un sifflet', arabic: 'صفارة', category: Category.MascNoun },
  { id: 'm7', french: 'un concours', arabic: 'مسابقة', category: Category.MascNoun },
  { id: 'm8', french: 'un champion', arabic: 'بطل', category: Category.MascNoun },
  { id: 'm9', french: 'un moniteur', arabic: 'مدرب خاص (للألعاب الفردية)', category: Category.MascNoun },
  { id: 'm10', french: 'un spectateur', arabic: 'مشاهد', category: Category.MascNoun },
  { id: 'm11', french: 'un gardien de but', arabic: 'حارس مرمى', category: Category.MascNoun },
  { id: 'm12', french: 'un joueur', arabic: 'لاعب', category: Category.MascNoun },
  { id: 'm13', french: 'un arbitre', arabic: 'حكم', category: Category.MascNoun },
  { id: 'm14', french: 'un entraîneur', arabic: 'مدرب (للألعاب الجماعية)', category: Category.MascNoun },

  // Noms Féminins
  { id: 'f1', french: 'une équipe', arabic: 'فريق', category: Category.FemNoun },
  { id: 'f2', french: 'une activité', arabic: 'نشاط', category: Category.FemNoun },
  { id: 'f3', french: 'une stratégie', arabic: 'خطة', category: Category.FemNoun },
  { id: 'f4', french: 'une tenue', arabic: 'زي / ملبس', category: Category.FemNoun },
  { id: 'f5', french: 'une course', arabic: 'سباق', category: Category.FemNoun },
  { id: 'f6', french: 'une patinoire', arabic: 'ساحة التزلج', category: Category.FemNoun },
  { id: 'f7', french: 'la montagne', arabic: 'الجبل', category: Category.FemNoun },
  { id: 'f8', french: 'la campagne', arabic: 'الريف', category: Category.FemNoun },
  { id: 'f9', french: 'une compétition', arabic: 'مسابقة / منافسة', category: Category.FemNoun },

  // Sports
  { id: 's1', french: 'le football', arabic: 'كرة القدم', category: Category.Sport },
  { id: 's2', french: 'le cyclisme', arabic: 'ركوب الدراجات', category: Category.Sport },
  { id: 's3', french: 'la natation', arabic: 'السباحة', category: Category.Sport },
  { id: 's4', french: 'le patinage', arabic: 'التزلج (في ساحة مخصصة)', category: Category.Sport },
  { id: 's5', french: 'le tir à l\'arc', arabic: 'الرماية (بالقوس)', category: Category.Sport },
  { id: 's6', french: 'l\'équitation', arabic: 'الفروسية', category: Category.Sport },
  { id: 's7', french: 'l\'escalade', arabic: 'تسلق الجبال', category: Category.Sport },
  { id: 's8', french: 'la randonnée', arabic: 'التنزه على الأقدام', category: Category.Sport },
  { id: 's9', french: 'le VTT (vélo tout terrain)', arabic: 'روب الدراجات في المناطق الوعرة', category: Category.Sport },
  { id: 's10', french: 'la lutte', arabic: 'المصارعة', category: Category.Sport },
  { id: 's11', french: 'la voile', arabic: 'ركوب المراكب الشراعية', category: Category.Sport },

  // Équipements
  { id: 'e1', french: 'un maillot', arabic: 'زي رياضي', category: Category.Equipment },
  { id: 'e2', french: 'un casque', arabic: 'خوذة', category: Category.Equipment },
  { id: 'e3', french: 'des gants', arabic: 'قفازات', category: Category.Equipment },
  { id: 'e4', french: 'un ballon', arabic: 'كرة كبيرة', category: Category.Equipment },
  { id: 'e5', french: 'une balle', arabic: 'كرة صغيرة', category: Category.Equipment },
  { id: 'e6', french: 'un volant', arabic: 'كرة الريشة', category: Category.Equipment },
  { id: 'e7', french: 'une raquette', arabic: 'مضرب', category: Category.Equipment },
  { id: 'e8', french: 'un filet', arabic: 'شبكة', category: Category.Equipment },
  { id: 'e9', french: 'un panier', arabic: 'سلة', category: Category.Equipment },
  { id: 'e10', french: 'une corde', arabic: 'حبل', category: Category.Equipment },
  { id: 'e11', french: 'des baskets', arabic: 'حذاء رياضي', category: Category.Equipment },

  // Lieux
  { id: 'l1', french: 'un stade', arabic: 'استاد', category: Category.Place },
  { id: 'l2', french: 'un gymnase', arabic: 'صالة ألعاب رياضية', category: Category.Place },
  { id: 'l3', french: 'un court de tennis', arabic: 'ملعب تنس', category: Category.Place },
  { id: 'l4', french: 'une piscine', arabic: 'حمام سباحة', category: Category.Place },
  { id: 'l5', french: 'une piste', arabic: 'تراك (حلبة سباق)', category: Category.Place },

  // Verbes
  { id: 'v1', french: 'marcher', arabic: 'يمشي', category: Category.Verb },
  { id: 'v2', french: 'courir', arabic: 'يجري', category: Category.Verb },
  { id: 'v3', french: 'sauter', arabic: 'يقفز', category: Category.Verb },
  { id: 'v4', french: 'nager', arabic: 'يسبح', category: Category.Verb },
  { id: 'v5', french: 'gagner', arabic: 'يفوز', category: Category.Verb },
  { id: 'v6', french: 'perdre', arabic: 'يخسر', category: Category.Verb },
  { id: 'v7', french: 's\'entraîner', arabic: 'يتدرب', category: Category.Verb },
  { id: 'v8', french: 'arbitrer', arabic: 'يحكم (مباراة)', category: Category.Verb },
  { id: 'v9', french: 'lancer', arabic: 'يرمي', category: Category.Verb },
  { id: 'v10', french: 'frapper', arabic: 'يضرب', category: Category.Verb },

  // Adjectifs / Expressions
  { id: 'a1', french: 'rapide', arabic: 'سريع', category: Category.Adjective },
  { id: 'a2', french: 'lent', arabic: 'بطيء', category: Category.Adjective },
  { id: 'a3', french: 'collectif', arabic: 'جماعي', category: Category.Adjective },
  { id: 'a4', french: 'individuel', arabic: 'فردي', category: Category.Adjective },
  { id: 'a5', french: 'nécessaire', arabic: 'ضروري', category: Category.Adjective },
  { id: 'a6', french: 'violent', arabic: 'عنيف', category: Category.Adjective },
  { id: 'a7', french: 'l\'esprit d\'équipe', arabic: 'روح الجماعة', category: Category.Adjective },
];
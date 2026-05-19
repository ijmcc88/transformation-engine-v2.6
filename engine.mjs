export const VERSION = '2.6.0';

export const MEAL_KEYS = ['breakfast', 'lunch', 'snack', 'dinner'];
export const MEAL_LABELS = { breakfast: 'Breakfast', lunch: 'Lunch', snack: 'Snack', dinner: 'Dinner' };
export const SHIFTS = ['', 'Day', 'Mid', 'Paeds Mid', 'Late', 'On-call', 'SPA', 'CADRE', 'AL', 'Off'];
export const EQUIPMENT = ['', 'Full gym', 'Home dumbbells + bench', 'Hotel gym', 'Cardio/swim only', 'No gym'];
export const CONSTRAINTS = ['', 'Must train early', 'No training', 'Cardio/swim only', 'Travel/social', 'Home/hotel only'];
export const IMPACTS = ['Helpful', 'Neutral', 'Minor issue', 'Moderate issue', 'Major issue'];
export const WORKOUT_STATUSES = ['unconfirmed', 'completed', 'missed', 'moved'];
export const MEAL_STATUSES = ['unconfirmed', 'done_on_plan', 'off_plan', 'skipped'];
export const ALCOHOL_STATUSES = ['', 'None', 'Within plan', 'Above plan', 'Significantly above plan'];
export const LIFTS = ['Upper Push', 'Lower + Core', 'Upper Pull', 'Super Arms'];
const ARM_HEAVY = new Set(['Upper Push', 'Upper Pull', 'Super Arms']);

function pad2(n) { return String(n).padStart(2, '0'); }
function toIsoDate(date) { return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`; }
function addDays(date, days) { const copy = new Date(date); copy.setDate(copy.getDate() + days); return copy; }

export const PROGRAMME_MODES = {
  standard: { label: 'Standard Physique + Fitness', workoutTemplate: 'standardAestheticCut', dietTemplate: 'strictLidlCut' },
  recovery: { label: 'Low Energy / Recovery', workoutTemplate: 'recoveryBaseline', dietTemplate: 'recoveryCut' },
  beast: { label: 'Beast Mode / Progression', workoutTemplate: 'beastProgression', dietTemplate: 'performanceCut' },
  hardShred: { label: 'Hard Shred', workoutTemplate: 'standardAestheticCut', dietTemplate: 'hardShred' },
  flexible: { label: 'Flexible Travel / Social', workoutTemplate: 'flexibleTravel', dietTemplate: 'flexibleProteinProtection' },
};
export const WORKOUT_TEMPLATES = {
  standardAestheticCut: 'Standard Aesthetic Cut',
  recoveryBaseline: 'Recovery Baseline',
  beastProgression: 'Beast Mode Progression',
  flexibleTravel: 'Flexible Travel / Social',
};
export const DIET_TEMPLATES = {
  strictLidlCut: 'Strict Lidl Cut',
  recoveryCut: 'Recovery / Low Energy Diet',
  performanceCut: 'Performance / Higher-Carb Training Diet',
  hardShred: 'Hard Shred Diet',
  flexibleProteinProtection: 'Flexible Protein-Protection Diet',
};

const ingredientDb = {
  yoghurt: { label: 'Milbona High Protein Greek Style Yoghurt', kcalPer: 0.65, proteinPer: 0.11, unit: 'g', guidance: 'Natural/high-protein pot. Check label; current assumption 65 kcal and 11g protein per 100g.' },
  raspberries: { label: 'Frozen raspberries', kcalPer: 0.52, proteinPer: 0.012, unit: 'g', guidance: 'Frozen berries; avoid sweetened mixes.' },
  oats: { label: 'Crownfield porridge oats', kcalPer: 3.74, proteinPer: 0.13, unit: 'g', guidance: 'Dry weight; measure portions.' },
  flaxseed: { label: 'Alesto milled flaxseed', kcalPer: 5.3, proteinPer: 0.18, unit: 'g', guidance: 'Small measured portions; calorie dense.' },
  chicken: { label: 'Birchwood chicken breast', kcalPer: 1.1, proteinPer: 0.235, unit: 'g raw', guidance: 'Raw weight. Buy plain breast/minifillets, not breaded or marinated.' },
  riceCooked: { label: 'Cooked basmati rice', kcalPer: 1.3, proteinPer: 0.027, unit: 'g cooked', guidance: 'Plan uses cooked weight. Buy dry rice and portion after cooking.' },
  greenVeg: { label: 'Low-carb green veg', kcalPer: 0.33, proteinPer: 0.025, unit: 'g', guidance: 'Use broccoli, green beans, spinach, courgette, mushrooms, cabbage or cauliflower. Avoid pea/sweetcorn-heavy mixes unless counted.' },
  salad: { label: 'Salad vegetables', kcalPer: 0.2, proteinPer: 0.01, unit: 'g', guidance: 'Lettuce/cucumber/tomato/pepper style salad. Avoid oily dressed pots.' },
  proteinBar: { label: 'Lidl High Protein Bar', kcalEach: 166, proteinEach: 22.5, unit: 'bar', guidance: '45g bar assumption. Flavours vary; verify label.' },
  apple: { label: 'Apples', kcalEach: 80, proteinEach: 0.5, unit: 'apple', guidance: 'Medium apple assumption.' },
  turkey: { label: 'Lean turkey mince 7%', kcalPer: 1.5, proteinPer: 0.2, unit: 'g raw', guidance: 'Use 7% lean turkey mince or adjust macros if different.' },
  passata: { label: 'Passata', kcalPer: 0.32, proteinPer: 0.014, unit: 'g', guidance: 'Plain passata; check added sugar/oil.' },
  oliveOil: { label: 'Olive oil', kcalPer: 8.84, proteinPer: 0, unit: 'g', guidance: 'Weigh in grams. Do not free-pour.' },
  pudding: { label: 'Milbona High Protein Pudding', kcalEach: 152, proteinEach: 20, unit: 'pot', guidance: '200g pot assumption. Flavours/products vary; verify label.' },
  salmon: { label: 'Salmon fillet', kcalPer: 2.08, proteinPer: 0.2, unit: 'g raw', guidance: 'Raw weight; plain fillet.' },
  potatoes: { label: 'Potatoes', kcalPer: 0.77, proteinPer: 0.02, unit: 'g raw', guidance: 'Raw weight before cooking.' },
  cod: { label: 'Lighthouse Bay cod fillets', kcalPer: 0.955, proteinPer: 0.227, unit: 'g pack weight', guidance: '250g pack / 2 fillets assumption. Verify pack values.' },
  banana: { label: 'Bananas', kcalEach: 105, proteinEach: 1.3, unit: 'banana', guidance: 'Medium banana assumption.' },
  eggs: { label: 'Eggs', kcalEach: 72, proteinEach: 6.3, unit: 'egg', guidance: 'Medium/large egg assumption.' },
  whey: { label: 'Unflavoured whey protein isolate', kcalEach: 111, proteinEach: 25, unit: '30g scoop', guidance: 'Standard unflavoured whey isolate; label check exact scoop macros.' },
};

export const MEALS = {
  breakfastYoghurt25: { name: 'High-protein yoghurt bowl', ingredients: [{ id: 'yoghurt', qty: 450 }, { id: 'raspberries', qty: 100 }, { id: 'oats', qty: 25 }, { id: 'flaxseed', qty: 10 }] },
  breakfastYoghurt20: { name: 'Lower-carb yoghurt bowl', ingredients: [{ id: 'yoghurt', qty: 450 }, { id: 'raspberries', qty: 100 }, { id: 'oats', qty: 20 }, { id: 'flaxseed', qty: 10 }] },
  breakfastYoghurt35: { name: 'Higher-carb yoghurt bowl', ingredients: [{ id: 'yoghurt', qty: 450 }, { id: 'raspberries', qty: 100 }, { id: 'oats', qty: 35 }, { id: 'flaxseed', qty: 10 }] },
  breakfastLightBanana: { name: 'Light yoghurt + banana', ingredients: [{ id: 'yoghurt', qty: 300 }, { id: 'banana', qty: 1 }] },
  breakfastWheyYoghurt: { name: 'Whey + yoghurt recovery breakfast', ingredients: [{ id: 'yoghurt', qty: 300 }, { id: 'whey', qty: 1 }, { id: 'raspberries', qty: 100 }] },
  lunchChickenRice100: { name: 'Chicken rice green veg', ingredients: [{ id: 'chicken', qty: 220 }, { id: 'riceCooked', qty: 100 }, { id: 'greenVeg', qty: 300 }] },
  lunchChickenRice125: { name: 'Chicken higher-rice salad bowl', ingredients: [{ id: 'chicken', qty: 220 }, { id: 'riceCooked', qty: 125 }, { id: 'salad', qty: 300 }] },
  lunchChickenRice240: { name: 'Higher-protein chicken rice', ingredients: [{ id: 'chicken', qty: 240 }, { id: 'riceCooked', qty: 100 }, { id: 'greenVeg', qty: 300 }] },
  lunchEggChickenPotato: { name: 'Egg chicken potato plate', ingredients: [{ id: 'eggs', qty: 2 }, { id: 'chicken', qty: 150 }, { id: 'potatoes', qty: 150 }, { id: 'greenVeg', qty: 200 }] },
  snackBarApple: { name: 'Protein bar + apple', ingredients: [{ id: 'proteinBar', qty: 1 }, { id: 'apple', qty: 1 }] },
  snackBarOnly: { name: 'Protein bar', ingredients: [{ id: 'proteinBar', qty: 1 }] },
  snackPuddingApple: { name: 'Protein pudding + apple', ingredients: [{ id: 'pudding', qty: 1 }, { id: 'apple', qty: 1 }] },
  snackWheyApple: { name: 'Whey + apple', ingredients: [{ id: 'whey', qty: 1 }, { id: 'apple', qty: 1 }] },
  dinnerTurkey: { name: 'Turkey mince passata green veg', ingredients: [{ id: 'turkey', qty: 250 }, { id: 'passata', qty: 200 }, { id: 'greenVeg', qty: 300 }, { id: 'oliveOil', qty: 10 }] },
  dinnerTurkeyPotato: { name: 'Turkey mince potato passata', ingredients: [{ id: 'turkey', qty: 250 }, { id: 'passata', qty: 200 }, { id: 'potatoes', qty: 150 }, { id: 'greenVeg', qty: 300 }, { id: 'oliveOil', qty: 10 }] },
  dinnerSalmonPotato: { name: 'Salmon potatoes green veg', ingredients: [{ id: 'salmon', qty: 120 }, { id: 'potatoes', qty: 300 }, { id: 'greenVeg', qty: 400 }, { id: 'oliveOil', qty: 5 }] },
  dinnerCodLight: { name: 'Cod green veg hard-shred dinner', ingredients: [{ id: 'cod', qty: 250 }, { id: 'greenVeg', qty: 400 }, { id: 'oliveOil', qty: 10 }] },
  dinnerCodPotato100: { name: 'Cod potatoes green veg', ingredients: [{ id: 'cod', qty: 250 }, { id: 'potatoes', qty: 100 }, { id: 'greenVeg', qty: 400 }, { id: 'oliveOil', qty: 20 }] },
  dinnerCodPotato150: { name: 'Cod higher-potato green veg', ingredients: [{ id: 'cod', qty: 250 }, { id: 'potatoes', qty: 150 }, { id: 'greenVeg', qty: 400 }, { id: 'oliveOil', qty: 20 }] },
};

function nutritionForIngredient(line) {
  const item = ingredientDb[line.id];
  if (!item) return { kcal: 0, protein: 0 };
  if (item.kcalEach !== undefined) return { kcal: item.kcalEach * line.qty, protein: item.proteinEach * line.qty };
  return { kcal: item.kcalPer * line.qty, protein: item.proteinPer * line.qty };
}
export function mealNutrition(mealId) {
  const meal = MEALS[mealId];
  if (!meal) return { kcal: 0, protein: 0 };
  return meal.ingredients.reduce((acc, line) => {
    const n = nutritionForIngredient(line);
    acc.kcal += n.kcal;
    acc.protein += n.protein;
    return acc;
  }, { kcal: 0, protein: 0 });
}
export function mealDetails(mealId) {
  const meal = MEALS[mealId];
  if (!meal) return [];
  return meal.ingredients.map((line) => {
    const item = ingredientDb[line.id];
    const qty = item.kcalEach !== undefined ? `${line.qty} ${item.unit}${line.qty > 1 ? 's' : ''}` : `${line.qty}${item.unit.startsWith('g') ? 'g' : ' ' + item.unit}`;
    return { ...line, label: item.label, qtyText: qty, guidance: item.guidance };
  });
}
export function dailyTemplate(dietTemplate, dayIndex, session = '') {
  const strict = [
    { breakfast: 'breakfastYoghurt25', lunch: 'lunchChickenRice100', snack: 'snackBarApple', dinner: 'dinnerTurkey' },
    { breakfast: 'breakfastYoghurt25', lunch: 'lunchChickenRice125', snack: 'snackPuddingApple', dinner: 'dinnerSalmonPotato' },
    { breakfast: 'breakfastYoghurt35', lunch: 'lunchChickenRice240', snack: 'snackBarApple', dinner: 'dinnerCodPotato100' },
    { breakfast: 'breakfastYoghurt20', lunch: 'lunchChickenRice100', snack: 'snackPuddingApple', dinner: 'dinnerTurkeyPotato' },
    { breakfast: 'breakfastLightBanana', lunch: 'lunchEggChickenPotato', snack: 'snackWheyApple', dinner: 'dinnerCodPotato150' },
  ];
  const recovery = [
    { breakfast: 'breakfastWheyYoghurt', lunch: 'lunchChickenRice100', snack: 'snackBarOnly', dinner: 'dinnerCodLight' },
    { breakfast: 'breakfastYoghurt20', lunch: 'lunchChickenRice100', snack: 'snackPuddingApple', dinner: 'dinnerTurkey' },
  ];
  const hard = [
    { breakfast: 'breakfastYoghurt20', lunch: 'lunchChickenRice100', snack: 'snackBarOnly', dinner: 'dinnerCodLight' },
    { breakfast: 'breakfastWheyYoghurt', lunch: 'lunchChickenRice100', snack: 'snackBarOnly', dinner: 'dinnerTurkey' },
    { breakfast: 'breakfastYoghurt25', lunch: 'lunchChickenRice240', snack: 'snackBarOnly', dinner: 'dinnerCodLight' },
  ];
  const performance = [
    { breakfast: 'breakfastYoghurt35', lunch: 'lunchChickenRice240', snack: 'snackBarApple', dinner: session === 'Lower + Core' || session === 'Super Arms' ? 'dinnerCodPotato150' : 'dinnerTurkeyPotato' },
    { breakfast: 'breakfastYoghurt25', lunch: 'lunchChickenRice125', snack: 'snackPuddingApple', dinner: 'dinnerSalmonPotato' },
  ];
  const flexible = [
    { breakfast: 'breakfastWheyYoghurt', lunch: 'lunchChickenRice100', snack: 'snackBarOnly', dinner: 'dinnerTurkey' },
  ];
  const source = dietTemplate === 'hardShred' ? hard : dietTemplate === 'recoveryCut' ? recovery : dietTemplate === 'performanceCut' ? performance : dietTemplate === 'flexibleProteinProtection' ? flexible : strict;
  return source[dayIndex % source.length];
}
export function dayNutrition(dayMeals) {
  return MEAL_KEYS.reduce((acc, key) => {
    const mealId = dayMeals[key];
    if (mealId) {
      const n = mealNutrition(mealId);
      acc.kcal += n.kcal;
      acc.protein += n.protein;
    }
    return acc;
  }, { kcal: 0, protein: 0 });
}
export function roundNutrition(n) { return { kcal: Math.round(n.kcal), protein: Math.round(n.protein) }; }

export function makeRows(startIso, weeks) {
  const days = Math.max(7, Math.min(28, Number(weeks || 1) * 7));
  const start = new Date(`${startIso || tomorrowIso()}T12:00:00`);
  return Array.from({ length: days }, (_, i) => ({
    date: toIsoDate(addDays(start, i)),
    shift: '',
    equipment: '',
    constraint: '',
    mealsMode: 'full',
    meals: { breakfast: true, lunch: true, snack: true, dinner: true },
  }));
}
export function todayIso() { return toIsoDate(new Date()); }
export function tomorrowIso() { return toIsoDate(addDays(new Date(), 1)); }
export function formatDate(iso) { return iso ? new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' }) : ''; }
export function isPast(iso) { return iso < todayIso(); }
export function isWeekend(iso) { const day = new Date(`${iso}T12:00:00`).getDay(); return day === 0 || day === 6; }

export function canTrain(row) {
  if (!row.date || !row.equipment) return false;
  if (row.constraint === 'No training' || row.equipment === 'No gym') return false;
  if (row.shift === 'AL') return row.constraint !== '' || row.equipment !== '';
  return true;
}
function score(row, session) {
  if (!canTrain(row)) return -999;
  let v = 0;
  if (row.constraint === 'Must train early') v += 8;
  if (['Day', 'Off', 'SPA', 'CADRE'].includes(row.shift)) v += 5;
  if (['Mid', 'Paeds Mid', 'Late'].includes(row.shift)) v += 4;
  if (row.shift === 'On-call') v += session === 'Lower + Core' ? 1 : 3;
  if (isWeekend(row.date)) v += 3;
  if (row.equipment === 'Full gym') v += 4;
  if (row.equipment === 'Home dumbbells + bench') v += session === 'Lower + Core' ? 0 : 2;
  if (row.equipment === 'Hotel gym') v += 1;
  if (row.equipment === 'Cardio/swim only') v += session === 'Cardio/Swim' ? 10 : -30;
  if (row.constraint === 'Cardio/swim only') v += session === 'Cardio/Swim' ? 10 : -30;
  if (row.constraint === 'Travel/social') v -= 7;
  return v;
}
export function generateTrainingPlan(rows) {
  const planned = rows.map((row) => ({ ...row, session: 'Rest / flexible', warning: '' }));
  const weeks = {};
  planned.forEach((row, index) => {
    const d = new Date(`${row.date}T12:00:00`);
    const monday = addDays(d, -((d.getDay() + 6) % 7));
    const key = toIsoDate(monday);
    weeks[key] = weeks[key] || [];
    weeks[key].push({ row, index });
  });
  Object.entries(weeks).forEach(([weekKey, week]) => {
    const used = new Set();
    const placed = [];
    LIFTS.forEach((session) => {
      let best = null;
      let bestScore = -999;
      week.forEach((candidate) => {
        const { row, index } = candidate;
        if (used.has(index) || !canTrain(row)) return;
        if (row.equipment === 'Cardio/swim only' || row.constraint === 'Cardio/swim only') return;
        let s = score(row, session);
        placed.forEach((p) => {
          if (Math.abs(daysBetween(p.date, row.date)) === 1 && ARM_HEAVY.has(p.session) && ARM_HEAVY.has(session)) s -= 5;
        });
        if (session === 'Lower + Core' && row.shift === 'On-call') s -= 4;
        if (s > bestScore) { bestScore = s; best = candidate; }
      });
      if (best && bestScore > -50) {
        planned[best.index].session = session;
        used.add(best.index);
        placed.push({ session, date: best.row.date });
      }
    });
    let cardioBest = null;
    let cardioScore = -999;
    week.forEach((candidate) => {
      const { row, index } = candidate;
      if (used.has(index) || !canTrain(row) || row.equipment === 'No gym') return;
      const s = score(row, 'Cardio/Swim');
      if (s > cardioScore) { cardioScore = s; cardioBest = candidate; }
    });
    if (cardioBest && cardioScore > -50) planned[cardioBest.index].session = 'Cardio/Swim';
    const liftCount = week.filter(({ index }) => LIFTS.includes(planned[index].session)).length;
    const cardioCount = week.filter(({ index }) => planned[index].session === 'Cardio/Swim').length;
    week.forEach(({ row, index }) => {
      const warnings = [];
      if (row.shift === 'AL') warnings.push('AL: confirm gym/travel/social constraints before relying on this schedule.');
      if (row.shift === 'On-call' && planned[index].session !== 'Rest / flexible') warnings.push('On-call: train before shift; reduce slightly only if genuinely flat.');
      if (row.constraint === 'Travel/social') warnings.push('Travel/social constraint: avoid guilt catch-up or maximal sessions.');
      if (planned[index].session === 'Lower + Core' && row.shift === 'On-call') warnings.push('Lower day on on-call is not ideal; acceptable only if scheduling is tight.');
      if (index === week[0].index) {
        if (liftCount < 4) warnings.push(`Week starting ${formatDate(weekKey)} fits only ${liftCount}/4 main lifts.`);
        if (cardioCount < 1) warnings.push('No cardio/swim fitted this week.');
      }
      planned[index].warning = warnings.join(' ');
    });
  });
  return planned;
}
function daysBetween(a, b) { return Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 86400000); }

export function selectedMealsForRow(row) {
  if (row.mealsMode === 'none') return [];
  if (row.mealsMode === 'select') return MEAL_KEYS.filter((k) => row.meals?.[k]);
  return [...MEAL_KEYS];
}
export function generateDietPlan(rows, trainingPlan, settings) {
  let weekdayIndex = 0;
  return rows.map((row, idx) => {
    const selected = selectedMealsForRow(row);
    const template = dailyTemplate(settings.dietTemplate, weekdayIndex, trainingPlan[idx]?.session || '');
    if (!isWeekend(row.date)) weekdayIndex += 1;
    const meals = {};
    selected.forEach((key) => { meals[key] = template[key]; });
    const nutrition = roundNutrition(dayNutrition(meals));
    return { date: row.date, selectedMeals: selected, meals, nutrition, isPartial: selected.length > 0 && selected.length < 4, noMeals: selected.length === 0 };
  });
}
export function classifyDietDay(day, mealStatus = {}, partialReason = '') {
  if (day.noMeals || day.selectedMeals.length === 0) return partialReason ? 'No generated meals / explained' : 'No generated meals / untracked';
  const statuses = day.selectedMeals.map((key) => mealStatus[`${day.date}:${key}`]?.status || 'unconfirmed');
  const allDone = statuses.length > 0 && statuses.every((s) => s === 'done_on_plan');
  const anyOff = statuses.some((s) => s === 'off_plan');
  const anySkipped = statuses.some((s) => s === 'skipped');
  const anyUnconfirmed = statuses.some((s) => s === 'unconfirmed');
  if (day.isPartial) return partialReason ? 'Partial on-plan / explained' : 'Partial on-plan / explanation required';
  if (allDone && !anyOff && !anySkipped) return 'Fully on-plan';
  if (anyOff) return 'Flexible/off-plan meals present';
  if (anySkipped) return 'Incomplete/skipped meals present';
  if (anyUnconfirmed) return 'Unconfirmed';
  return 'Mixed / review';
}
export function offPlanEquivalentForDay(day, mealStatus = {}) {
  if (day.noMeals || day.selectedMeals.length === 0) return 1;
  if (day.isPartial) return 0.5;
  const statuses = day.selectedMeals.map((key) => mealStatus[`${day.date}:${key}`]?.status || 'unconfirmed');
  const offCount = statuses.filter((s) => s === 'off_plan' || s === 'skipped').length;
  return Math.min(1, offCount / 4);
}
export function offPlanWarnings(dietPlan, mealStatus = {}) {
  const weeks = {};
  dietPlan.forEach((day) => {
    const d = new Date(`${day.date}T12:00:00`);
    const monday = toIsoDate(addDays(d, -((d.getDay() + 6) % 7)));
    weeks[monday] = weeks[monday] || 0;
    weeks[monday] += offPlanEquivalentForDay(day, mealStatus);
  });
  return Object.entries(weeks).filter(([, v]) => v > 2).map(([week, v]) => ({ week, value: Number(v.toFixed(1)), message: `Diet planning warning: ${Number(v.toFixed(1))} off-plan-equivalent days in week starting ${formatDate(week)}; exceeds 2/week ceiling.` }));
}
export function buildShoppingList(dietPlan, mealStatus = {}, selectedDates = null, shoppingChecked = {}) {
  const dateSet = selectedDates ? new Set(selectedDates) : null;
  const totals = {};
  dietPlan.forEach((day) => {
    if (dateSet && !dateSet.has(day.date)) return;
    day.selectedMeals.forEach((key) => {
      const status = mealStatus[`${day.date}:${key}`]?.status || 'unconfirmed';
      if (status === 'done_on_plan' || status === 'off_plan' || status === 'skipped') return;
      const mealId = day.meals[key];
      const meal = MEALS[mealId];
      if (!meal) return;
      meal.ingredients.forEach((line) => {
        totals[line.id] = (totals[line.id] || 0) + line.qty;
      });
    });
  });
  return Object.entries(totals).map(([id, qty]) => {
    const item = ingredientDb[id];
    const isEach = item.kcalEach !== undefined;
    const amount = isEach ? `${qty} ${item.unit}${qty === 1 ? '' : 's'}` : formatAmount(qty, item.unit);
    return { id, label: item.label, amount, guidance: item.guidance, checked: Boolean(shoppingChecked[id]) };
  }).sort((a, b) => a.label.localeCompare(b.label));
}
function formatAmount(qty, unit) {
  if (unit.startsWith('g')) return qty >= 1000 ? `${(qty / 1000).toFixed(qty % 1000 === 0 ? 0 : 2)}kg ${unit.replace('g ', '')}`.trim() : `${Math.round(qty)}g ${unit.replace('g ', '')}`.trim();
  return `${Math.round(qty)} ${unit}`;
}
export function validateReport({ trainingPlan, dietPlan, workoutStatus, mealStatus, partialReasons, alcoholStatus, subjectiveNote }) {
  const blockers = [];
  const flags = [];
  trainingPlan.forEach((row) => {
    if (row.session === 'Rest / flexible') return;
    const record = workoutStatus[row.date] || { status: 'unconfirmed', note: '' };
    if (record.status === 'unconfirmed') blockers.push(`${formatDate(row.date)} ${row.session}: workout not confirmed.`);
    if ((record.status === 'missed' || record.status === 'moved') && !record.note) blockers.push(`${formatDate(row.date)} ${row.session}: explanation required.`);
  });
  dietPlan.forEach((day) => {
    if (day.noMeals) {
      if (!partialReasons[day.date]) blockers.push(`${formatDate(day.date)}: no generated meals / untracked day needs explanation.`);
      return;
    }
    if (day.isPartial && !partialReasons[day.date]) blockers.push(`${formatDate(day.date)}: partial on-plan day needs explanation.`);
    day.selectedMeals.forEach((key) => {
      const record = mealStatus[`${day.date}:${key}`] || { status: 'unconfirmed', note: '' };
      if (record.status === 'unconfirmed') blockers.push(`${formatDate(day.date)} ${MEAL_LABELS[key]}: meal not confirmed.`);
      if ((record.status === 'off_plan' || record.status === 'skipped') && !record.note) blockers.push(`${formatDate(day.date)} ${MEAL_LABELS[key]}: explanation required.`);
    });
    if (!day.isPartial && day.selectedMeals.length === 4 && (day.nutrition.kcal < 1500 || day.nutrition.protein < 140)) {
      flags.push(`${formatDate(day.date)}: planned full day is unusually low (${day.nutrition.kcal} kcal / ${day.nutrition.protein}g protein); review template/meal selection.`);
    }
  });
  if (!alcoholStatus) blockers.push('Alcohol status must be logged.');
  if (!subjectiveNote || !subjectiveNote.trim()) blockers.push('Subjective physique/performance note is required.');
  const offWarnings = offPlanWarnings(dietPlan, mealStatus).map((w) => w.message);
  return { blockers, flags: [...flags, ...offWarnings], canGenerate: blockers.length === 0 };
}
export function reportSummary({ trainingPlan, dietPlan, workoutStatus, mealStatus, partialReasons }) {
  const plannedLifts = trainingPlan.filter((r) => LIFTS.includes(r.session)).length;
  const completedLifts = trainingPlan.filter((r) => LIFTS.includes(r.session) && workoutStatus[r.date]?.status === 'completed').length;
  const plannedCardio = trainingPlan.filter((r) => r.session === 'Cardio/Swim').length;
  const completedCardio = trainingPlan.filter((r) => r.session === 'Cardio/Swim' && workoutStatus[r.date]?.status === 'completed').length;
  const classes = dietPlan.map((d) => classifyDietDay(d, mealStatus, partialReasons[d.date] || ''));
  return {
    plannedLifts, completedLifts, plannedCardio, completedCardio,
    fullDietDays: classes.filter((c) => c === 'Fully on-plan').length,
    partialDietDays: classes.filter((c) => c.startsWith('Partial')).length,
    flexibleDietDays: classes.filter((c) => c.includes('off-plan')).length,
    noMealDays: classes.filter((c) => c.startsWith('No generated meals')).length,
    unconfirmedDietDays: classes.filter((c) => c === 'Unconfirmed' || c.includes('required')).length,
  };
}

const work = (name, prescription, notes, extra = {}) => ({ name, prescription, notes, ...extra });
export const WORKOUTS = {
  'Upper Push': [
    work('Incline Machine or Smith Press', '5 x 6-8', 'Main upper-chest strength movement.', { home: 'Incline DB Press', hotel: 'Incline DB or Machine Press' }),
    work('Incline DB Press', '4 x 8-10', 'Secondary upper-chest volume.'),
    work('Seated DB Shoulder Press', '3-4 x 8-10', 'Controlled delt press.'),
    work('Cable Lateral Raise', '4 x 12-15', 'Rounded-delt work.', { home: 'DB Lateral Raise', hotel: 'DB/Cable Lateral Raise' }),
    work('High-to-Low Cable Fly / Chest Fly', '3 x 12-15', 'Chest finisher.', { home: 'DB Fly / Press-Around', hotel: 'Cable/Pec Deck/DB Fly' }),
    work('Optional Triceps Pushdown', '2-3 x 10-12', 'Optional arm frequency.', { optional: true, home: 'DB Skullcrusher / Close-Grip DB Press' }),
  ],
  'Lower + Core': [
    work('Back Squat', '5 x 5', 'Primary lower-body strength.', { home: 'Goblet Squat / DB Front Squat', hotel: 'Leg Press or Goblet Squat' }),
    work('Romanian Deadlift', '4 x 6-8', 'Hamstrings/glutes; strict hinge.', { home: 'DB Romanian Deadlift', hotel: 'DB Romanian Deadlift' }),
    work('Bulgarian Split Squat', '3 x 8-10/leg', 'Unilateral leg work.'),
    work('Leg Extension', '3 x 10-12', 'Quad volume.', { home: 'Tempo Goblet Squat', hotel: 'Leg Extension or Leg Press' }),
    work('Hamstring Curl', '3 x 10-12', 'Hamstring isolation.', { home: 'Slider Curl / Hamstring Walkout' }),
    work('Ab Wheel', '4 x 8-10', 'Anti-extension core.'),
    work('Dead Bugs', '3 x 10/side', 'Controlled trunk work.'),
  ],
  'Upper Pull': [
    work('Lat Pulldown', '5 x 8-10', 'Primary vertical pull.', { home: 'DB Pullover / Band Pulldown' }),
    work('Straight-Arm Pulldown', '3 x 12-15', 'Lat isolation.', { home: 'DB Pullover' }),
    work('Seated Row', '3-4 x 8-10', 'Main horizontal pull.', { home: 'Chest-Supported DB Row', hotel: 'Cable/Machine Row' }),
    work('Chest-Supported Row', '3 x 10-12', 'Upper-back thickness.'),
    work('Rear Delt Fly', '3 x 15-20', 'Rear delts and shoulder roundness.'),
    work('Optional Incline DB Curl', '2-3 x 10-12', 'Biceps support.', { optional: true }),
  ],
  'Super Arms': [
    work('Warm-up Row', '10 minutes', 'Top of Zone 2 / low Zone 3.'),
    work('EZ or Machine Preacher Curl', '3 x 8-10', 'Strict biceps loading.', { home: 'Incline DB Curl' }),
    work('Cable Pushdown', '3-4 x 10-12', 'Main triceps pushdown.', { home: 'DB Skullcrusher / Close-Grip DB Press' }),
    work('Incline DB Curl', '3-4 x 10-12, 3s eccentric', 'Long-head biceps bias.'),
    work('Overhead Rope Extension', '3-4 x 12-15', 'Long-head triceps.', { home: 'DB Overhead Extension' }),
    work('Hammer Curl', '3 x 10-12', 'Brachialis/forearm contribution.'),
    work('Bayesian Cable Curl', '3 x 12-15', 'High-tension curl finisher.', { home: 'Incline DB Curl Substitute', hotel: 'Cable Curl or Incline DB Curl' }),
    work("Farmer's Carries", '2-4 carries', 'Default finisher where time allows.', { finisher: true }),
  ],
  'Cardio/Swim': [
    work('Zone 2 cardio', '20 minutes', 'Bike or equivalent.'),
    work('Skillmill high/low intervals', '15 minutes', 'Zone 3-4 without burying recovery.'),
    work('Swim', '1 km', 'Technique-led low-impact conditioning and mental reset.'),
  ],
};
export function tailorWorkout(session, equipment, template) {
  const base = WORKOUTS[session] || [];
  return base.map((item) => {
    let name = item.name;
    let notes = item.notes;
    let prescription = item.prescription;
    if (equipment === 'Home dumbbells + bench' && item.home) name = item.home;
    if (equipment === 'Hotel gym' && item.hotel) name = item.hotel;
    if (template === 'recoveryBaseline') { prescription = item.optional || item.finisher ? 'Omit if flat' : `${prescription}; reduce 1 set or 10-15% load`; notes += ' Recovery mode: no grinding reps.'; }
    if (template === 'beastProgression' && !item.optional) { notes += ' Beast mode: progression intent if recovery is good.'; }
    if (template === 'flexibleTravel') { notes += ' Flexible mode: minimum effective dose is valid.'; }
    return { ...item, name, prescription, notes };
  });
}

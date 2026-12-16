(() => {
    'use strict';
    const $ = id => document.getElementById(id), page = document.body.dataset.page;
    const store = { get(k, f) {
            try {
                return JSON.parse(localStorage.getItem('forgefit_' + k)) ?? f;
            }
            catch {
                return f;
            }
        }, set(k, v) {
            try {
                localStorage.setItem('forgefit_' + k, JSON.stringify(v));
            }
            catch { }
        } };
    const num = (id, min, max) => {
        const el = $(id);
        if (!el || el.value.trim() === '')
            return null;
        const v = Number(el.value);
        return Number.isFinite(v) && v >= min && v <= max ? v : null;
    };
    const fmt = (v, d = 0) => Number(v).toLocaleString(undefined, { maximumFractionDigits: d });
    const err = (id, msg) => { $(id).textContent = msg; $(id).className = 'error'; };
    const out = (id, html) => { $(id).innerHTML = html; };
    const card = (value, label) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`;
    const metric = () => store.get('units', 'us');
    const localDay = () => { const d = new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
    function initUnits() {
        const u = $('units');
        if (!u)
            return;
        u.value = metric();
        u.addEventListener('change', () => {
            const old = metric(), next = u.value;
            if (old === next)
                return;
            if (page === 'calculator') {
                const h = heightCm();
                window.zHeightCm = h;
            }
            store.set('units', next);
            document.querySelectorAll('[data-measure]').forEach(el => {
                const v = Number(el.value), kind = el.dataset.measure;
                if (el.value !== '' && Number.isFinite(v)) {
                    const factor = kind === 'weight' ? 2.20462262 : kind === 'length' ? 2.54 : kind === 'food' ? 28.3495 : 1;
                    el.value = (next === 'metric' ? (kind === 'length' ? v * factor : v / factor) : (kind === 'length' ? v / factor : v * factor)).toFixed(1);
                }
            });
            setLabels();
            if (page === 'bodyfat')
                setBodyMeasurementBounds();
        });
        setLabels();
        if (page === 'bodyfat')
            setBodyMeasurementBounds();
    }
    function setLabels() { document.querySelectorAll('[data-unit-label]').forEach(el => el.textContent = metric() === 'metric' ? el.dataset.metric : el.dataset.us); }
    const pounds = v => metric() === 'metric' ? v * 2.20462262 : v;
    const kg = v => metric() === 'metric' ? v : v / 2.20462262;
    const heightCm = () => {
        if (metric() === 'metric')
            return num('height', 90, 250);
        const ft = num('feet', 3, 8), inch = num('inches', 0, 11.99);
        return ft === null || inch === null ? null : (ft * 12 + inch) * 2.54;
    };
    function heightFields() {
        const el = $('heightFields');
        if (!el)
            return;
        const h = window.zHeightCm;
        window.zHeightCm = null;
        el.innerHTML = metric() === 'metric' ? '<div class="field"><label for="height">Height (cm)</label><input id="height" type="number" min="90" max="250" value="175"></div>' : '<div class="field"><label for="feet">Height (feet)</label><input id="feet" type="number" min="3" max="8" value="5"></div><div class="field"><label for="inches">Additional inches (0–11)</label><input id="inches" type="number" min="0" max="11" value="9"></div>';
        if (h !== null && h !== undefined && Number.isFinite(h)) {
            if (metric() === 'metric')
                $('height').value = h.toFixed(1);
            else {
                const total = h / 2.54, ft = Math.floor(total / 12);
                $('feet').value = ft;
                $('inches').value = (total - ft * 12).toFixed(1);
            }
        }
    }
    function calcProfile() {
        const age = num('age', 18, 100), w = num('weight', 30, 700), h = heightCm();
        if (age === null || w === null || h === null)
            return null;
        const sex = $('sex').value, activity = Number($('activity').value), goal = $('goal').value;
        const bmr = 10 * kg(w) + 6.25 * h - 5 * age + (sex === 'male' ? 5 : -161), tdee = bmr * activity;
        const calories = Math.round((tdee + (goal === 'cut' ? -Math.min(500, tdee * .2) : goal === 'bulk' ? Math.min(300, tdee * .12) : 0)) / 10) * 10;
        const protein = Math.round(kg(w) * (goal === 'cut' ? 2 : 1.8)), fat = Math.round(Math.max(40, calories * .25 / 9)), carbs = Math.max(0, Math.round((calories - protein * 4 - fat * 9) / 4)), water = kg(w) * .035;
        return { calories, protein, fat, carbs, water, tdee: Math.round(tdee), goal, weight: w };
    }
    function calcPage() {
        initUnits();
        const units = $('units');
        units.addEventListener('change', heightFields);
        heightFields();
        const prev = store.get('profile', {});
        ['age', 'weight', 'sex', 'activity', 'goal'].forEach(k => {
            if (prev[k] !== undefined && $(k))
                $(k).value = k === 'weight' && prev.unit && prev.unit !== metric() ? (prev.unit === 'metric' ? prev[k] * 2.20462262 : prev[k] / 2.20462262).toFixed(1) : prev[k];
        });
        $('calculate').addEventListener('click', () => {
            const p = calcProfile();
            if (!p) {
                err('result', 'Please enter a valid age, weight, and height. This calculator is intended for adults.');
                return;
            }
            const state = { ...p, unit: metric(), age: $('age').value, sex: $('sex').value, activity: $('activity').value };
            store.set('profile', state);
            out('result', `<div class="statrow">${card(fmt(p.calories) + ' kcal', 'Daily calorie target')}${card(fmt(p.tdee) + ' kcal', 'Estimated maintenance')}${card(p.protein + ' g', 'Protein')}${card(p.carbs + ' g', 'Carbs')}${card(p.fat + ' g', 'Fat')}${card(metric() === 'metric' ? p.water.toFixed(1) + ' L' : (p.water * 33.814).toFixed(0) + ' fl oz', 'Daily water baseline')}</div><div class="notice">These are starting estimates. Compare 2–3 weeks of average weight trends and adjust by about 100–200 kcal if progress differs from your goal. Add fluids for heat and sweaty training.</div>`);
        });
        if (prev.calories)
            $('calculate').click();
    }
    const foods = [['Chicken breast', 165, 31, 0, 3.6, 'protein', 'all'], ['Salmon', 208, 20, 0, 13, 'protein', 'all'], ['Eggs', 143, 13, 1, 10, 'protein', 'vegetarian'], ['Greek yogurt', 97, 10, 4, 4, 'protein', 'vegetarian'], ['Tofu', 95, 10, 2, 5, 'protein', 'vegan'], ['Lentils', 116, 9, 20, 0.4, 'protein', 'vegan'], ['Rice', 130, 2.7, 28, 0.3, 'carbs', 'vegan'], ['Oats', 389, 17, 66, 7, 'carbs', 'vegan'], ['Potatoes', 87, 2, 20, 0.1, 'carbs', 'vegan'], ['Banana', 89, 1, 23, 0.3, 'fruit', 'vegan'], ['Apple', 52, 0.3, 14, 0.2, 'fruit', 'vegan'], ['Broccoli', 35, 2.4, 7, 0.4, 'vegetables', 'vegan'], ['Spinach', 23, 2.9, 3.6, 0.4, 'vegetables', 'vegan'], ['Avocado', 160, 2, 9, 15, 'fats', 'vegan'], ['Olive oil', 884, 0, 0, 100, 'fats', 'vegan'], ['Peanut butter', 588, 25, 20, 50, 'fats', 'vegan']].map(([name, cal, p, c, f, category, diet]) => ({ name, cal, p, c, f, category, diet }));
    const mealBank = [{ name: 'Chicken Rice Power Bowl', type: 'lunch', diet: 'all', items: [['Chicken breast', 160], ['Rice', 180], ['Broccoli', 130], ['Olive oil', 12]] }, { name: 'Turkey & Potato Plate', type: 'lunch', diet: 'all', items: [['Chicken breast', 150], ['Potatoes', 250], ['Spinach', 90], ['Avocado', 65]] }, { name: 'Tofu Rice Bowl', type: 'lunch', diet: 'vegan', items: [['Tofu', 200], ['Rice', 190], ['Broccoli', 120], ['Olive oil', 10]] }, { name: 'Lentil Power Bowl', type: 'lunch', diet: 'vegan', items: [['Lentils', 230], ['Rice', 130], ['Spinach', 90], ['Avocado', 65]] }, { name: 'Greek Yogurt Oat Bowl', type: 'breakfast', diet: 'vegetarian', items: [['Greek yogurt', 250], ['Oats', 65], ['Banana', 100]] }, { name: 'Eggs & Potatoes', type: 'breakfast', diet: 'vegetarian', items: [['Eggs', 160], ['Potatoes', 210], ['Spinach', 70]] }, { name: 'Vegan Oat Bowl', type: 'breakfast', diet: 'vegan', items: [['Oats', 75], ['Banana', 130], ['Peanut butter', 25]] }, { name: 'Salmon Dinner', type: 'dinner', diet: 'all', items: [['Salmon', 180], ['Potatoes', 250], ['Broccoli', 140]] }, { name: 'Chicken & Greens', type: 'dinner', diet: 'all', items: [['Chicken breast', 180], ['Rice', 190], ['Spinach', 90]] }, { name: 'Tofu Lentil Dinner', type: 'dinner', diet: 'vegan', items: [['Tofu', 200], ['Lentils', 200], ['Broccoli', 150]] }, { name: 'Yogurt & Fruit', type: 'snack', diet: 'vegetarian', items: [['Greek yogurt', 180], ['Apple', 140]] }, { name: 'Banana Nut Butter', type: 'snack', diet: 'vegan', items: [['Banana', 130], ['Peanut butter', 25]] }, { name: 'Apple & Peanut Butter', type: 'snack', diet: 'vegan', items: [['Apple', 180], ['Peanut butter', 25]] }];
    const getFood = name => [...foods, ...store.get('customFoods', [])].find(f => f.name === name);
    function nutrition(items) {
        return items.reduce((a, [name, g]) => {
            const f = getFood(name);
            if (f) {
                for (const k of ['cal', 'p', 'c', 'f'])
                    a[k] += f[k] * g / 100;
            }
            return a;
        }, { cal: 0, p: 0, c: 0, f: 0 });
    }
    function mealAllowed(m, d, dislikes) { return (d === 'all' || m.diet === d || m.diet === 'vegan') && !dislikes.includes('meal:' + m.name) && !m.items.some(([n]) => dislikes.includes('food:' + n)); }
    function foodPage() {
        initUnits();
        let log = store.get('log', {}), today = localDay(), custom = store.get('customFoods', []);
        const entries = () => log[today] || [];
        function save() { log[today] = entries(); store.set('log', log); }
        function options() {
            const category = $('category').value, dislikes = store.get('dislikes', []);
            const arr = [...foods, ...custom].filter(f => (category === 'all' || f.category === category) && !dislikes.includes('food:' + f.name));
            $('foodChoice').replaceChildren(...arr.map(f => new Option(f.name, f.name)));
            if (!arr.length)
                $('foodChoice').add(new Option('No matching foods', ''));
        }
        function render() {
            const a = entries().reduce((acc, x) => {
                for (const k of ['cal', 'p', 'c', 'f'])
                    acc[k] += x[k];
                return acc;
            }, { cal: 0, p: 0, c: 0, f: 0 }), target = store.get('profile', {}).calories || 2200;
            out('totals', `<div class="statrow">${card(fmt(a.cal) + ' / ' + fmt(target), 'Calories')}${card(fmt(a.p) + ' g', 'Protein')}${card(fmt(a.c) + ' g', 'Carbs')}${card(fmt(a.f) + ' g', 'Fat')}</div><div class="progress"><span style="width:${Math.min(100, a.cal / target * 100)}%"></span></div>`);
            const list = $('entries');
            list.replaceChildren();
            entries().forEach((e, i) => { const el = document.createElement('div'); el.className = 'item itemhead'; const txt = document.createElement('span'); txt.textContent = `${e.name} · ${fmt(e.amount)} g · ${fmt(e.cal)} kcal`; const btn = document.createElement('button'); btn.className = 'alt small'; btn.textContent = 'Remove'; btn.addEventListener('click', () => { log[today].splice(i, 1); save(); render(); }); el.append(txt, btn); list.append(el); });
        }
        function add(name, amount) {
            const f = getFood(name);
            if (!f || !Number.isFinite(amount) || amount <= 0 || amount > 10000)
                return false;
            const x = { name, amount };
            for (const k of ['cal', 'p', 'c', 'f'])
                x[k] = f[k] * amount / 100;
            log[today] = [...entries(), x];
            save();
            render();
            return true;
        }
        window.forgeAddMeal = (items, title) => {
            let added = 0;
            items.forEach(([n, g]) => {
                if (add(n, g))
                    added++;
            });
            $('foodStatus').textContent = `Logged ${added} foods from ${title}.`;
        };
        $('category').addEventListener('change', options);
        $('add').addEventListener('click', () => {
            const a = num('amount', 0.01, metric() === 'metric' ? 10000 : 352.74);
            const grams = a === null ? null : metric() === 'metric' ? a : a * 28.3495;
            if (!add($('foodChoice').value, grams))
                err('foodStatus', 'Choose a food and a valid portion.');
            else
                $('foodStatus').textContent = 'Food added.';
        });
        $('customAdd').addEventListener('click', () => {
            const name = $('customName').value.trim(), cal = num('customCal', 0, 1000), p = num('customP', 0, 250), c = num('customC', 0, 250), f = num('customF', 0, 250);
            if (!name || name.length > 80 || [cal, p, c, f].some(x => x === null) || getFood(name)) {
                err('foodStatus', 'Enter a unique food name and valid nutrition values per 100 g.');
                return;
            }
            custom.push({ name, cal, p, c, f, category: 'custom', diet: $('customDiet').value });
            store.set('customFoods', custom);
            $('category').value = 'custom';
            options();
            $('foodChoice').value = name;
            $('foodStatus').textContent = 'Custom food saved.';
        });
        $('clear').addEventListener('click', () => { log[today] = []; save(); render(); });
        options();
        render();
    }
    function mealsPage() {
        initUnits();
        const dislike = () => store.get('dislikes', []);
        let plan = store.get('mealPlan', []);
        const previousCount = store.get('mealCount', 5);
        $('mealCount').value = String(previousCount);
        const typesFor = count => count === 1 ? ['lunch'] : count === 2 ? ['lunch', 'dinner'] : count === 3 ? ['breakfast', 'lunch', 'dinner'] : Array.from({ length: count }, (_, i) => i === 0 ? 'breakfast' : i === 1 ? 'lunch' : i === 2 ? 'dinner' : 'snack');
        const diet = () => $('diet').value;
        function choices(type, excluded) { return mealBank.filter(m => m.type === type && m.name !== excluded && mealAllowed(m, diet(), dislike())); }
        function generate() {
            const target = num('mealTarget', 1000, 6000);
            if (target === null) {
                err('mealStatus', 'Enter a daily calorie goal between 1,000 and 6,000.');
                return;
            }
            const count = num('mealCount', 1, 12);
            if (count === null) {
                err('mealStatus', 'Choose between 1 and 12 meals.');
                return;
            }
            store.set('mealCount', count);
            plan = typesFor(count).map((t, i) => {
                const arr = choices(t);
                if (!arr.length)
                    return null;
                const m = arr[i % arr.length];
                return { ...m, items: m.items.map(x => [...x]) };
            });
            saveRender();
        }
        function saveRender() { store.set('mealPlan', plan); render(); }
        function render() {
            const el = $('plan');
            el.replaceChildren();
            const total = plan.reduce((s, m) => s + (m ? nutrition(m.items).cal : 0), 0), target = num('mealTarget', 1000, 6000) || 2200;
            out('mealSummary', `<div class="statrow">${card(fmt(total) + ' kcal', 'Base day total')}${card(fmt(target) + ' kcal', 'Daily goal')}${card(total ? (target / total).toFixed(2) + '×' : 'N/A', 'Approximate portion multiplier')}${card(plan.length, 'Meals per day')}</div><p class="muted">Portions and calories are estimates. Multiply listed portions by the displayed factor to approach your target; recheck labels after ingredient swaps.</p>`);
            plan.forEach((m, i) => {
                const box = document.createElement('article');
                box.className = 'item';
                if (!m) {
                    box.textContent = 'No suitable meal available. Change exclusions or diet.';
                    el.append(box);
                    return;
                }
                const head = document.createElement('div');
                head.className = 'itemhead';
                const h = document.createElement('h3');
                h.textContent = `${m.type === 'snack' ? 'Snack ' + (i - 2) : m.type[0].toUpperCase() + m.type.slice(1)} · ${m.name}`;
                const badge = document.createElement('span');
                badge.className = 'badge';
                badge.textContent = `${fmt(nutrition(m.items).cal)} kcal`;
                head.append(h, badge);
                box.append(head);
                const chips = document.createElement('div');
                chips.className = 'chips';
                m.items.forEach(([name, g], j) => {
                    const c = document.createElement('span');
                    c.className = 'chip';
                    const text = document.createElement('span');
                    text.textContent = `${name} (${fmt(metric() === 'metric' ? g : g / 28.3495, 1)} ${metric() === 'metric' ? 'g' : 'oz'})`;
                    const b = document.createElement('button');
                    b.textContent = 'Swap';
                    b.setAttribute('aria-label', 'Swap ' + name);
                    b.addEventListener('click', () => {
                        let dislikes = dislike();
                        if (!dislikes.includes('food:' + name))
                            dislikes.push('food:' + name);
                        store.set('dislikes', dislikes);
                        const old = getFood(name), alts = [...foods, ...store.get('customFoods', [])].filter(f => f.name !== name && !dislikes.includes('food:' + f.name) && (diet() === 'all' || f.diet === diet() || f.diet === 'vegan') && f.category === old?.category);
                        if (!alts.length) {
                            $('mealStatus').textContent = 'No replacement in that category. Change restrictions or add a custom food.';
                            return;
                        }
                        m.items[j][0] = alts[0].name;
                        saveRender();
                    });
                    c.append(text, b);
                    chips.append(c);
                });
                box.append(chips);
                const acts = document.createElement('div');
                acts.className = 'actions';
                const swap = document.createElement('button');
                swap.className = 'alt small';
                swap.textContent = "I don't like this meal";
                swap.addEventListener('click', () => {
                    const d = dislike();
                    if (!d.includes('meal:' + m.name))
                        d.push('meal:' + m.name);
                    store.set('dislikes', d);
                    const alt = choices(m.type, m.name)[0];
                    if (!alt) {
                        $('mealStatus').textContent = 'No other matching meal. Clear disliked items to reset options.';
                        return;
                    }
                    plan[i] = { ...alt, items: alt.items.map(x => [...x]) };
                    saveRender();
                });
                const log = document.createElement('button');
                log.className = 'small';
                log.textContent = 'Log meal';
                log.addEventListener('click', () => {
                    const data = store.get('log', {}), date = localDay();
                    data[date] ??= [];
                    const factor = target / Math.max(1, total);
                    m.items.forEach(([name, g]) => {
                        const f = getFood(name);
                        if (!f)
                            return;
                        const amount = Math.round(g * factor), entry = { name, amount };
                        for (const k of ['cal', 'p', 'c', 'f'])
                            entry[k] = f[k] * amount / 100;
                        data[date].push(entry);
                    });
                    store.set('log', data);
                    $('mealStatus').textContent = 'Meal added to Nutrition Tracker.';
                });
                acts.append(swap, log);
                box.append(acts);
                el.append(box);
            });
        }
        $('generateMeals').addEventListener('click', generate);
        $('mealCount').addEventListener('change', generate);
        $('resetDislikes').addEventListener('click', () => { store.set('dislikes', []); $('mealStatus').textContent = 'Food and meal dislikes reset.'; generate(); });
        const profile = store.get('profile', {});
        $('mealTarget').value = profile.calories || 2200;
        const savedDiet = store.get('diet', 'all');
        $('diet').value = savedDiet;
        $('diet').addEventListener('change', () => store.set('diet', diet()));
        if (!plan.length || plan.length !== Number($('mealCount').value))
            generate();
        else
            render();
    }
    const exercises = { push: [['Barbell Bench Press', 'Machine Chest Press', 'Push-Ups'], ['Overhead Press', 'Seated Dumbbell Press', 'Landmine Press'], ['Triceps Pushdown', 'Close-Grip Push-Up', 'Overhead Triceps Extension']], pull: [['Lat Pulldown', 'Assisted Pull-Up', 'Seated Cable Row'], ['Seated Cable Row', 'Chest-Supported Row', 'Resistance Band Row'], ['Dumbbell Curl', 'Cable Curl', 'Hammer Curl']], legs: [['Squat', 'Leg Press', 'Goblet Squat'], ['Romanian Deadlift', 'Hip Thrust', 'Leg Curl'], ['Walking Lunge', 'Step-Up', 'Split Squat']], core: [['Plank', 'Dead Bug', 'Bird Dog']] };
    const tips = { 'Barbell Bench Press': 'Lie on a bench, brace, lower the bar under control toward the chest, and press upward.', 'Squat': 'Keep your feet stable, brace your trunk, bend knees and hips, then stand tall.', 'Romanian Deadlift': 'Hinge at your hips with a neutral spine and keep weights close to your legs.', 'Lat Pulldown': 'Pull the handle toward the upper chest while keeping your torso steady.' };
    const videoLink = n => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(n + ' exercise technique demonstration');
    function workoutsPage() {
        const disliked = () => store.get('exerciseDislikes', []);
        let program = store.get('workoutProgram', []), completed = store.get('completed', {});
        const catalog = {
            push: [
                [['Barbell Bench Press', 'gym'], ['Machine Chest Press', 'gym'], ['Dumbbell Floor Press', 'dumbbell'], ['Push-Ups', 'bodyweight'], ['Band Chest Press', 'bands']],
                [['Overhead Press', 'gym'], ['Seated Dumbbell Press', 'dumbbell'], ['Pike Push-Ups', 'bodyweight'], ['Band Shoulder Press', 'bands']],
                [['Incline Dumbbell Press', 'dumbbell'], ['Incline Push-Ups', 'bodyweight'], ['Band Chest Fly', 'bands'], ['Incline Machine Press', 'gym']],
                [['Cable Lateral Raise', 'gym'], ['Dumbbell Lateral Raise', 'dumbbell'], ['Band Lateral Raise', 'bands'], ['Wall Slides', 'bodyweight']],
                [['Triceps Pushdown', 'gym'], ['Overhead Dumbbell Extension', 'dumbbell'], ['Close-Grip Push-Ups', 'bodyweight'], ['Band Triceps Extension', 'bands']],
                [['Chest Fly Machine', 'gym'], ['Dumbbell Chest Fly', 'dumbbell'], ['Wide Push-Ups', 'bodyweight'], ['Band Chest Fly', 'bands']]
            ],
            pull: [
                [['Lat Pulldown', 'gym'], ['Assisted Pull-Up', 'gym'], ['Pull-Up', 'pullup'], ['Band Lat Pulldown', 'bands'], ['Prone Lat Pull', 'bodyweight']],
                [['Seated Cable Row', 'gym'], ['One-Arm Dumbbell Row', 'dumbbell'], ['Band Row', 'bands'], ['Prone W Raise', 'bodyweight']],
                [['Chest-Supported Row', 'gym'], ['Dumbbell Bent-Over Row', 'dumbbell'], ['Band Seated Row', 'bands'], ['Reverse Snow Angel', 'bodyweight']],
                [['Face Pull', 'gym'], ['Band Face Pull', 'bands'], ['Dumbbell Reverse Fly', 'dumbbell'], ['Prone Y Raise', 'bodyweight']],
                [['Dumbbell Curl', 'dumbbell'], ['Cable Curl', 'gym'], ['Band Biceps Curl', 'bands'], ['Self-Resisted Curl', 'bodyweight']],
                [['Hammer Curl', 'dumbbell'], ['Rope Hammer Curl', 'gym'], ['Band Hammer Curl', 'bands'], ['Isometric Towel Curl', 'bodyweight']]
            ],
            legs: [
                [['Barbell Squat', 'gym'], ['Goblet Squat', 'dumbbell'], ['Kettlebell Goblet Squat', 'kettlebell'], ['Bodyweight Squat', 'bodyweight']],
                [['Romanian Deadlift', 'gym'], ['Dumbbell Romanian Deadlift', 'dumbbell'], ['Kettlebell Deadlift', 'kettlebell'], ['Single-Leg Hip Hinge', 'bodyweight']],
                [['Leg Press', 'gym'], ['Reverse Lunge', 'bodyweight'], ['Dumbbell Lunge', 'dumbbell'], ['Band Squat', 'bands']],
                [['Leg Curl Machine', 'gym'], ['Glute Bridge', 'bodyweight'], ['Band Hamstring Curl', 'bands'], ['Dumbbell Glute Bridge', 'dumbbell']],
                [['Leg Extension', 'gym'], ['Step-Up', 'bodyweight'], ['Dumbbell Step-Up', 'dumbbell'], ['Wall Sit', 'bodyweight']],
                [['Standing Calf Raise', 'bodyweight'], ['Machine Calf Raise', 'gym'], ['Dumbbell Calf Raise', 'dumbbell'], ['Kettlebell Calf Raise', 'kettlebell']]
            ],
            core: [
                [['Plank', 'bodyweight'], ['Dead Bug', 'bodyweight'], ['Bird Dog', 'bodyweight'], ['Hollow Hold', 'bodyweight'], ['Cable Crunch', 'gym'], ['Band Crunch', 'bands']]
            ]
        };
        function equipment() {
            const location = $('location').value;
            if (location === 'gym')
                return new Set(['gym', 'bodyweight', 'dumbbell', 'bands', 'kettlebell', 'bench', 'pullup']);
            if ($('homeMode').value === 'bodyweight')
                return new Set(['bodyweight']);
            return new Set(['bodyweight', ...Array.from(document.querySelectorAll('.equip:checked'), x => x.value)]);
        }
        function syncLocation() { const home = $('location').value === 'home'; $('homeEquipment').classList.toggle('hidden', !home); $('equipmentChoices').classList.toggle('hidden', !home || $('homeMode').value !== 'equipment'); }
        function candidates(group, index, available) { return catalog[group][index].filter(([name, eq]) => available.has(eq)).map(x => x[0]); }
        function build() {
            const days = num('days', 1, 7);
            if (days === null) {
                err('workoutStatus', 'Choose 1–7 training days.');
                return;
            }
            const split = $('split').value, exp = $('experience').value, goal = $('workoutGoal').value, available = equipment();
            let pattern = split === 'ppl' ? ['Push', 'Pull', 'Legs'] : split === 'upperlower' ? ['Upper', 'Lower'] : split === 'bodypart' ? ['Chest & Triceps', 'Back & Biceps', 'Legs', 'Shoulders & Core'] : split === 'full' ? ['Full Body'] : days <= 3 ? ['Full Body'] : days === 4 ? ['Upper', 'Lower'] : ['Push', 'Pull', 'Legs'];
            if (days === 1)
                pattern = ['Full Body'];
            const templates = { Push: ['push'], Pull: ['pull'], Legs: ['legs'], Upper: ['push', 'pull'], Lower: ['legs'], 'Full Body': ['push', 'pull', 'legs'], 'Chest & Triceps': ['push'], 'Back & Biceps': ['pull'], 'Shoulders & Core': ['push', 'pull'] };
            const base = exp === 'beginner' ? 2 : exp === 'intermediate' ? 3 : 4, sets = Math.max(2, base + (goal === 'bulk' ? 1 : 0)), reps = goal === 'bulk' ? '6–12' : goal === 'cut' ? '8–15' : '6–12';
            program = Array.from({ length: days }, (_, i) => {
                const name = pattern[i % pattern.length], groups = templates[name];
                const slots = groups.length === 1 ? Array.from({ length: 6 }, (_, k) => [groups[0], k]) : groups.length === 2 ? Array.from({ length: 6 }, (_, k) => [groups[k % 2], Math.floor(k / 2)]) : Array.from({ length: 6 }, (_, k) => [groups[k % 3], Math.floor(k / 3)]);
                const list = slots.map(([g, k]) => { const alts = candidates(g, k, available); const usable = alts.filter(n => !disliked().includes(n)); return { alts: usable, index: 0, sets, reps }; }).filter(e => e.alts.length);
                const abs = candidates('core', 0, available);
                const usableAbs = abs.filter(n => !disliked().includes(n));
                if (usableAbs.length)
                    list.push({ alts: usableAbs, index: 0, sets: exp === 'beginner' ? 2 : 3, reps: '10–20 or 20–45 sec', isCore: true });
                return { name, day: i + 1, exercises: list };
            });
            completed = {};
            store.set('workoutSettings', { days, split, exp, goal, location: $('location').value, homeMode: $('homeMode').value, equipment: Array.from(document.querySelectorAll('.equip:checked'), x => x.value) });
            save();
            $('workoutStatus').textContent = `Generated ${days} sessions. Exercise counts depend on available equipment and exclusions. Start with fewer sets if needed.`;
        }
        function save() { store.set('workoutProgram', program); store.set('completed', completed); render(); }
        function render() {
            const el = $('workouts');
            el.replaceChildren();
            const done = Object.values(completed).filter(Boolean).length;
            out('workoutSummary', `<div class="statrow">${card(done + ' / ' + program.length, 'Sessions completed')}</div><div class="progress"><span style="width:${program.length ? done / program.length * 100 : 0}%"></span></div>`);
            program.forEach((d, i) => {
                const box = document.createElement('div');
                box.className = 'card';
                const head = document.createElement('div');
                head.className = 'itemhead';
                const title = document.createElement('h3');
                title.textContent = `Day ${i + 1} · ${d.name}`;
                const check = document.createElement('label');
                const cb = document.createElement('input');
                cb.type = 'checkbox';
                cb.style.width = 'auto';
                cb.checked = !!completed[i];
                cb.addEventListener('change', () => { completed[i] = cb.checked; save(); });
                check.append(cb, ' Completed');
                head.append(title, check);
                box.append(head);
                d.exercises.forEach((e, j) => {
                    const row = document.createElement('div');
                    row.className = 'item';
                    const name = e.alts[e.index];
                    const h = document.createElement('div');
                    h.className = 'itemhead';
                    const strong = document.createElement('strong');
                    strong.textContent = (e.isCore ? 'ABS · ' : '') + name;
                    const badge = document.createElement('span');
                    badge.className = 'badge';
                    badge.textContent = `${e.sets} sets × ${e.reps}`;
                    h.append(strong, badge);
                    row.append(h);
                    const actions = document.createElement('div');
                    actions.className = 'actions';
                    const swap = document.createElement('button');
                    swap.className = 'alt small';
                    swap.textContent = "Can't do this · swap";
                    swap.addEventListener('click', () => {
                        const rejects = disliked();
                        const next = e.alts.findIndex((n, k) => k !== e.index && !rejects.includes(n));
                        if (next < 0) {
                            $('workoutStatus').textContent = 'No other suitable alternative with your selected equipment. Try adding equipment or changing your setup.';
                            return;
                        }
                        if (!rejects.includes(name))
                            rejects.push(name);
                        store.set('exerciseDislikes', rejects);
                        e.index = next;
                        save();
                    });
                    const info = document.createElement('button');
                    info.className = 'alt small';
                    info.textContent = "What's this? ▶";
                    info.addEventListener('click', () => row.querySelector('.detail').classList.toggle('hidden'));
                    actions.append(swap, info);
                    row.append(actions);
                    const detail = document.createElement('div');
                    detail.className = 'detail notice hidden';
                    const tip = document.createElement('p');
                    tip.textContent = tips[name] || 'Use a controlled range of motion, keep good posture, and start with a manageable load.';
                    const link = document.createElement('a');
                    link.href = videoLink(name);
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                    link.textContent = '▶ Find exercise demonstrations on YouTube';
                    link.style.color = 'var(--lime)';
                    detail.append(tip, link);
                    row.append(detail);
                    box.append(row);
                });
                el.append(box);
            });
        }
        const saved = store.get('workoutSettings', {});
        ['days', 'split', 'experience', 'workoutGoal', 'location', 'homeMode'].forEach(k => {
            if (saved[k] !== undefined)
                $(k).value = saved[k];
        });
        document.querySelectorAll('.equip').forEach(x => x.checked = (saved.equipment || []).includes(x.value));
        $('location').addEventListener('change', syncLocation);
        $('homeMode').addEventListener('change', syncLocation);
        syncLocation();
        $('generateWorkouts').addEventListener('click', build);
        $('resetExercises').addEventListener('click', () => { store.set('exerciseDislikes', []); $('workoutStatus').textContent = 'Exercise preferences reset.'; build(); });
        if (program.length)
            render();
        else
            build();
    }
    function setBodyMeasurementBounds() {
        for (const id of ['waist', 'neck', 'hip']) {
            const el = $(id);
            if (el) {
                el.dataset.measure = 'length';
                el.min = metric() === 'metric' ? '30' : '12';
                el.max = metric() === 'metric' ? '250' : '100';
                el.step = '0.1';
            }
        }
    }
    function bodyPage() {
        for (const id of ['waist', 'neck', 'hip'])
            $(id).dataset.measure = 'length';
        initUnits();
        const mode = $('bodyMethod');
        const show = () => { $('measurementFields').classList.toggle('hidden', mode.value === 'known'); $('knownFields').classList.toggle('hidden', mode.value !== 'known'); };
        mode.addEventListener('change', show);
        show();
        $('bodyCalculate').addEventListener('click', () => {
            const w = num('bodyWeight', 30, 700);
            if (w === null) {
                err('bodyResult', 'Enter a valid body weight.');
                return;
            }
            let bf;
            if (mode.value === 'known')
                bf = num('bodyPercent', 2, 70);
            else {
                const scale = metric() === 'metric' ? 2.54 : 1;
                const waist = num('waist', 12 * scale, 100 * scale), neck = num('neck', 8 * scale, 40 * scale), h = num('bodyHeight', 90, 250), hip = $('bodySex').value === 'female' ? num('hip', 12 * scale, 100 * scale) : null;
                if (waist === null || neck === null || h === null || ($('bodySex').value === 'female' && hip === null)) {
                    err('bodyResult', 'Enter valid measurements in the displayed units.');
                    return;
                }
                const factor = metric() === 'metric' ? 1 / 2.54 : 1;
                const W = waist * factor, N = neck * factor, H = h / 2.54, P = hip === null ? 0 : hip * factor;
                const arg = $('bodySex').value === 'male' ? W - N : W + P - N;
                if (arg <= 0) {
                    err('bodyResult', 'Waist and neck measurements are inconsistent.');
                    return;
                }
                bf = $('bodySex').value === 'male' ? 86.010 * Math.log10(arg) - 70.041 * Math.log10(H) + 36.76 : 163.205 * Math.log10(arg) - 97.684 * Math.log10(H) - 104.912;
            }
            if (bf === null || !Number.isFinite(bf) || bf < 2 || bf > 70) {
                err('bodyResult', 'Unable to calculate a plausible estimate. Check your measurements.');
                return;
            }
            const mass = w * bf / 100, lean = w - mass;
            store.set('bodyfat', { bf, mass, lean, unit: metric() });
            showBody();
        });
        function showBody() {
            const v = store.get('bodyfat', null);
            if (!v)
                return;
            const conversion = v.unit === metric() ? 1 : v.unit === 'metric' ? 2.20462262 : 1 / 2.20462262;
            out('bodyResult', `<div class="statrow">${card(v.bf.toFixed(1) + '%', 'Estimated body fat')}${card((v.mass * conversion).toFixed(1) + ' ' + (metric() === 'metric' ? 'kg' : 'lb'), 'Fat mass')}${card((v.lean * conversion).toFixed(1) + ' ' + (metric() === 'metric' ? 'kg' : 'lb'), 'Lean body mass')}</div><p class="muted">Tape-measure formulas can be inaccurate for individuals. Use consistent measurement technique and focus on trends, not one number.</p>`);
        }
        $('units').addEventListener('change', showBody);
        showBody();
    }
    function goalsPage() {
        initUnits();
        const prev = store.get('profile', {});
        if (prev.weight)
            $('currentWeight').value = prev.unit && prev.unit !== metric() ? (prev.unit === 'metric' ? prev.weight * 2.20462262 : prev.weight / 2.20462262).toFixed(1) : prev.weight;
        const settings = store.get('goalSettings', {});
        ['currentWeight', 'goalWeight', 'timelineWeeks', 'goalMode', 'goalDays', 'goalLevel'].forEach(k => {
            if (settings[k] !== undefined)
                $(k).value = settings[k];
        });
        const deadlineField = $('deadlineField');
        function syncDeadline() { const advanced = $('goalLevel').value === 'advanced'; deadlineField.classList.toggle('hidden', !advanced); $('timelineWeeks').disabled = !advanced; }
        $('goalLevel').addEventListener('change', syncDeadline);
        syncDeadline();
        $('goalGenerate').addEventListener('click', () => {
            const w = num('currentWeight', 30, 700), t = num('goalWeight', 30, 700), days = num('goalDays', 1, 7);
            if (w === null || t === null || days === null) {
                err('goalResult', 'Enter valid weights and choose 1–7 training days.');
                return;
            }
            const mode = $('goalMode').value, level = $('goalLevel').value, delta = t - w;
            if ((mode === 'cut' && delta > 0) || (mode === 'bulk' && delta < 0)) {
                err('goalResult', 'Target weight does not match the selected cutting or bulking goal.');
                return;
            }
            const wkg = kg(w), dkg = kg(t) - wkg, weekly = mode === 'cut' ? wkg * .005 : mode === 'bulk' ? wkg * .0025 : 0;
            const suggested = mode === 'maintain' ? 12 : Math.max(1, Math.ceil(Math.abs(dkg) / Math.max(.1, weekly)));
            const deadline = num('timelineWeeks', 1, 156);
            if (level === 'advanced' && deadline === null) {
                err('goalResult', 'Enter a valid advanced deadline between 1 and 156 weeks.');
                return;
            }
            if (mode === 'maintain' && Math.abs(delta) > 0.01) {
                err('goalResult', 'For maintenance, set target weight equal to current weight.');
                return;
            }
            const weeks = level === 'advanced' ? deadline : suggested;
            const required = Math.abs(dkg) / weeks;
            const ratio = required / wkg;
            const caution = mode !== 'maintain' && ratio > (mode === 'cut' ? .01 : .005);
            const prof = store.get('profile', {});
            const calorie = prof.calories ? prof.calories + ' kcal/day' : 'Calculate your starting calories on the Calculator page';
            const sessions = days <= 2 ? 'full-body sessions' : days <= 4 ? 'full-body or upper/lower sessions' : 'rotating upper/lower or push/pull/legs sessions';
            let phases = '';
            for (let start = 1; start <= weeks; start += 3) {
                const end = Math.min(start + 2, weeks), frac = end / weeks, project = w + (t - w) * frac;
                const text = start === 1 ? 'Set calorie target, learn technique, and start logging meals.' : start <= 6 ? 'Check 7-day average weight trends and adjust calories by 100–200 if needed.' : 'Continue progressive training, monitor fatigue and sleep, and reassess your trend.';
                phases += `<div class="day"><strong>Weeks ${start}–${end}</strong><b>${project.toFixed(1)} ${metric() === 'metric' ? 'kg' : 'lb'}</b><small>${text}</small></div>`;
            }
            out('goalResult', `<div class="statrow">${card(weeks + ' weeks', 'Estimated plan duration')}${card((weeks / 4.345).toFixed(1) + ' months', 'Approximate months')}${card(days + ' days/week', 'Lifting schedule')}${card(calorie, 'Starting calorie target')}</div><div class="notice">Lift ${days} days each week using ${sessions}. Keep the same calorie target for an initial 2–3 weeks, then review weekly average weight and performance. ${caution ? 'Your requested deadline requires a faster-than-conservative rate; consider extending the timeline.' : 'This timeline is illustrative, not a guarantee.'}</div><h3>Three-week checkpoints</h3><div class="week">${phases}</div><p class="muted">${mode === 'maintain' ? 'Maintenance is about stable weight and performance, not reaching a new weight.' : 'Projected checkpoints assume steady linear change, which rarely happens exactly.'} Exercise frequency influences training structure, not a guaranteed rate of weight change.</p>`);
            store.set('goalSettings', Object.fromEntries(['currentWeight', 'goalWeight', 'timelineWeeks', 'goalMode', 'goalDays', 'goalLevel'].map(k => [k, $(k).value])));
        });
        $('goalGenerate').click();
    }
    if (page === 'calculator')
        calcPage();
    if (page === 'nutrition')
        foodPage();
    if (page === 'meals')
        mealsPage();
    if (page === 'workouts')
        workoutsPage();
    if (page === 'bodyfat')
        bodyPage();
    if (page === 'goals')
        goalsPage();
})();

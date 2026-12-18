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
    // Approximate per-100g reference values; actual labels and preparation vary.
    foods.push(...[{ "name": "Turkey breast", "cal": 135, "p": 29, "c": 0, "f": 1.6, "category": "protein", "diet": "all" }, { "name": "Lean beef", "cal": 217, "p": 26, "c": 0, "f": 12, "category": "protein", "diet": "all" }, { "name": "Shrimp", "cal": 99, "p": 24, "c": 0.2, "f": 0.3, "category": "protein", "diet": "all" }, { "name": "Tuna", "cal": 132, "p": 29, "c": 0, "f": 1, "category": "protein", "diet": "all" }, { "name": "Cod", "cal": 82, "p": 18, "c": 0, "f": 0.7, "category": "protein", "diet": "all" }, { "name": "Sardines", "cal": 208, "p": 25, "c": 0, "f": 11, "category": "protein", "diet": "all" }, { "name": "Tempeh", "cal": 193, "p": 20, "c": 8, "f": 11, "category": "protein", "diet": "vegan" }, { "name": "Chickpeas", "cal": 164, "p": 9, "c": 27, "f": 2.6, "category": "protein", "diet": "vegan" }, { "name": "Black beans", "cal": 132, "p": 9, "c": 24, "f": 0.5, "category": "protein", "diet": "vegan" }, { "name": "Kidney beans", "cal": 127, "p": 9, "c": 23, "f": 0.5, "category": "protein", "diet": "vegan" }, { "name": "Edamame", "cal": 121, "p": 12, "c": 9, "f": 5, "category": "protein", "diet": "vegan" }, { "name": "Cottage cheese", "cal": 98, "p": 11, "c": 3.4, "f": 4.3, "category": "protein", "diet": "vegetarian" }, { "name": "Quinoa", "cal": 120, "p": 4.4, "c": 21, "f": 1.9, "category": "carbs", "diet": "vegan" }, { "name": "Couscous", "cal": 112, "p": 3.8, "c": 23, "f": 0.2, "category": "carbs", "diet": "vegan" }, { "name": "Pasta", "cal": 158, "p": 5.8, "c": 31, "f": 0.9, "category": "carbs", "diet": "vegan" }, { "name": "Brown rice", "cal": 123, "p": 2.7, "c": 26, "f": 1, "category": "carbs", "diet": "vegan" }, { "name": "Sweet potatoes", "cal": 86, "p": 1.6, "c": 20, "f": 0.1, "category": "carbs", "diet": "vegan" }, { "name": "Whole wheat bread", "cal": 247, "p": 13, "c": 41, "f": 4.2, "category": "carbs", "diet": "vegan" }, { "name": "Corn tortillas", "cal": 218, "p": 5.7, "c": 45, "f": 2.9, "category": "carbs", "diet": "vegan" }, { "name": "Barley", "cal": 123, "p": 2.3, "c": 28, "f": 0.4, "category": "carbs", "diet": "vegan" }, { "name": "Mango", "cal": 60, "p": 0.8, "c": 15, "f": 0.4, "category": "fruit", "diet": "vegan" }, { "name": "Pineapple", "cal": 50, "p": 0.5, "c": 13, "f": 0.1, "category": "fruit", "diet": "vegan" }, { "name": "Strawberries", "cal": 32, "p": 0.7, "c": 7.7, "f": 0.3, "category": "fruit", "diet": "vegan" }, { "name": "Blueberries", "cal": 57, "p": 0.7, "c": 14.5, "f": 0.3, "category": "fruit", "diet": "vegan" }, { "name": "Orange", "cal": 47, "p": 0.9, "c": 12, "f": 0.1, "category": "fruit", "diet": "vegan" }, { "name": "Grapes", "cal": 69, "p": 0.7, "c": 18, "f": 0.2, "category": "fruit", "diet": "vegan" }, { "name": "Carrots", "cal": 41, "p": 0.9, "c": 10, "f": 0.2, "category": "vegetables", "diet": "vegan" }, { "name": "Bell peppers", "cal": 31, "p": 1, "c": 6, "f": 0.3, "category": "vegetables", "diet": "vegan" }, { "name": "Zucchini", "cal": 17, "p": 1.2, "c": 3.1, "f": 0.3, "category": "vegetables", "diet": "vegan" }, { "name": "Tomatoes", "cal": 18, "p": 0.9, "c": 3.9, "f": 0.2, "category": "vegetables", "diet": "vegan" }, { "name": "Cucumber", "cal": 15, "p": 0.7, "c": 3.6, "f": 0.1, "category": "vegetables", "diet": "vegan" }, { "name": "Cabbage", "cal": 25, "p": 1.3, "c": 5.8, "f": 0.1, "category": "vegetables", "diet": "vegan" }, { "name": "Green beans", "cal": 31, "p": 1.8, "c": 7, "f": 0.1, "category": "vegetables", "diet": "vegan" }, { "name": "Mushrooms", "cal": 22, "p": 3.1, "c": 3.3, "f": 0.3, "category": "vegetables", "diet": "vegan" }, { "name": "Almonds", "cal": 579, "p": 21, "c": 22, "f": 50, "category": "fats", "diet": "vegan" }, { "name": "Walnuts", "cal": 654, "p": 15, "c": 14, "f": 65, "category": "fats", "diet": "vegan" }, { "name": "Tahini", "cal": 595, "p": 17, "c": 21, "f": 54, "category": "fats", "diet": "vegan" }, { "name": "Pumpkin seeds", "cal": 559, "p": 30, "c": 11, "f": 49, "category": "fats", "diet": "vegan" }]);
    foods.push({ name: 'Chicken thigh', cal: 209, p: 26, c: 0, f: 11, category: 'protein', diet: 'all' }, { name: 'Chicken drumstick', cal: 175, p: 28, c: 0, f: 6, category: 'protein', diet: 'all' }, { name: 'Chicken tenderloin', cal: 165, p: 31, c: 0, f: 3.6, category: 'protein', diet: 'all' });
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
        const $status = $('mealStatus');
        const diet = () => $('diet').value;
        const goal = () => num('mealTarget', 1000, 6000);
        const count = () => num('mealCount', 1, 12);
        let plan = store.get('mealPlan', []);
        const positions = store.get('mealSwapPositions', {});
        $('mealCount').value = String(store.get('mealCount', 5));
        $('mealTarget').value = store.get('profile', {}).calories || 2200;
        $('diet').value = store.get('diet', 'all');
        // Expand the original recipe bank with ingredient-based variations.
        // All ingredient names are drawn from the site's existing nutrition database.
        const variants = [];
        const recipes = [
            ['breakfast', 'Oat Bowl', ['Oats', 'Banana', 'Apple'], ['Peanut butter', 'Greek yogurt']],
            ['breakfast', 'Egg Breakfast', ['Eggs'], ['Potatoes', 'Spinach', 'Rice']],
            ['breakfast', 'Yogurt Breakfast', ['Greek yogurt'], ['Oats', 'Banana', 'Apple']],
            ['lunch', 'Chicken Bowl', ['Chicken breast'], ['Rice', 'Potatoes', 'Broccoli', 'Spinach']],
            ['lunch', 'Tofu Bowl', ['Tofu'], ['Rice', 'Lentils', 'Broccoli', 'Potatoes']],
            ['lunch', 'Lentil Bowl', ['Lentils'], ['Rice', 'Potatoes', 'Broccoli', 'Spinach']],
            ['dinner', 'Salmon Plate', ['Salmon'], ['Rice', 'Potatoes', 'Broccoli', 'Spinach']],
            ['dinner', 'Chicken Plate', ['Chicken breast'], ['Rice', 'Potatoes', 'Broccoli', 'Spinach']],
            ['dinner', 'Tofu Plate', ['Tofu'], ['Rice', 'Potatoes', 'Broccoli', 'Spinach']],
            ['dinner', 'Lentil Plate', ['Lentils'], ['Rice', 'Potatoes', 'Broccoli', 'Spinach']],
            ['snack', 'Fruit Snack', ['Apple', 'Banana'], ['Peanut butter', 'Greek yogurt', 'Oats']],
            ['snack', 'Yogurt Snack', ['Greek yogurt'], ['Apple', 'Banana', 'Oats']],
            ['snack', 'Nut Butter Snack', ['Peanut butter'], ['Apple', 'Banana', 'Oats']]
        ];
        for (const [type, title, bases, sides] of recipes) {
            for (const base of bases)
                for (const side of sides) {
                    if (base === side || !getFood(base) || !getFood(side))
                        continue;
                    const vegan = ['Oats', 'Banana', 'Apple', 'Peanut butter', 'Rice', 'Potatoes', 'Broccoli', 'Spinach', 'Tofu', 'Lentils'].includes(base) &&
                        ['Oats', 'Banana', 'Apple', 'Peanut butter', 'Rice', 'Potatoes', 'Broccoli', 'Spinach', 'Tofu', 'Lentils'].includes(side);
                    const vegetarian = vegan || !['Chicken breast', 'Salmon'].includes(base);
                    variants.push({ name: `${base} & ${side} ${title}`, type, diet: vegan ? 'vegan' : vegetarian ? 'vegetarian' : 'all',
                        items: [[base, 140], [side, 120]] });
                }
        }
        // Additional distinct three-ingredient combinations, using only foods
        // with nutrition entries. These are flexible meal ideas, not claims of
        // authentic national dishes.
        const combinations = [
            ['breakfast', ['Oats', 'Greek yogurt', 'Eggs', 'Tofu'], ['Banana', 'Apple', 'Potatoes', 'Rice'], ['Peanut butter', 'Spinach', 'Avocado']],
            ['lunch', ['Chicken breast', 'Salmon', 'Tofu', 'Lentils', 'Eggs'], ['Rice', 'Potatoes', 'Lentils'], ['Broccoli', 'Spinach', 'Avocado']],
            ['dinner', ['Salmon', 'Chicken breast', 'Tofu', 'Lentils', 'Eggs'], ['Potatoes', 'Rice', 'Lentils'], ['Spinach', 'Broccoli', 'Avocado']],
            ['snack', ['Greek yogurt', 'Oats', 'Apple', 'Banana', 'Peanut butter'], ['Apple', 'Banana', 'Oats', 'Greek yogurt'], ['Peanut butter', 'Avocado', 'Oats', 'Banana']]
        ];
        const meat = new Set(['Chicken breast', 'Salmon']);
        const animal = new Set(['Chicken breast', 'Salmon', 'Eggs', 'Greek yogurt']);
        for (const [type, bases, sides, extras] of combinations) {
            for (const base of bases)
                for (const side of sides)
                    for (const extra of extras) {
                        if (new Set([base, side, extra]).size !== 3)
                            continue;
                        if (![base, side, extra].every(name => getFood(name)))
                            continue;
                        const names = [base, side, extra];
                        const dietTag = names.some(name => meat.has(name)) ? 'all' :
                            names.some(name => animal.has(name)) ? 'vegetarian' : 'vegan';
                        variants.push({
                            name: `${base}, ${side} & ${extra} ${type === 'snack' ? 'Snack' : type === 'breakfast' ? 'Breakfast' : 'Meal'}`,
                            type, diet: dietTag,
                            items: [[base, 130], [side, 115], [extra, 70]]
                        });
                    }
        }
        // Build diverse combinations from the full ingredient database, not only
        // the original handful of foods. Cap per category to keep the UI fast.
        const group = category => foods.filter(f => f.category === category && f.cal > 0);
        const proteins = group('protein');
        const starches = group('carbs');
        const vegetables = group('vegetables');
        const fruits = group('fruit');
        const fats = group('fats');
        for (const type of ['lunch', 'dinner']) {
            for (const protein of proteins)
                for (const starch of starches)
                    for (const veg of vegetables) {
                        const tags = [protein, starch, veg].map(f => f.diet);
                        const dietTag = tags.includes('all') ? 'all' : tags.includes('vegetarian') ? 'vegetarian' : 'vegan';
                        variants.push({ name: `${protein.name} with ${starch.name} and ${veg.name}`, type, diet: dietTag,
                            items: [[protein.name, 150], [starch.name, 150], [veg.name, 100]] });
                    }
        }
        for (const type of ['breakfast', 'snack']) {
            for (const main of [...group('carbs'), ...group('protein')])
                for (const fruit of fruits)
                    for (const fat of fats) {
                        const tags = [main, fruit, fat].map(f => f.diet);
                        const dietTag = tags.includes('all') ? 'all' : tags.includes('vegetarian') ? 'vegetarian' : 'vegan';
                        variants.push({ name: `${main.name} with ${fruit.name} and ${fat.name}`, type, diet: dietTag,
                            items: [[main.name, 110], [fruit.name, 120], [fat.name, 20]] });
                    }
        }
        // Remove duplicates while retaining the original curated recipes.
        const unique = new Map();
        for (const recipe of [...mealBank, ...variants])
            unique.set(`${recipe.type}:${recipe.name}`, recipe);
        // More four-ingredient options to give users a genuinely broader rotation.
        for (const type of ['lunch', 'dinner']) {
            for (const protein of proteins)
                for (const starch of starches) {
                    for (const veg of vegetables)
                        for (const fat of fats) {
                            const ingredients = [protein, starch, veg, fat];
                            const tags = ingredients.map(f => f.diet);
                            const dietTag = tags.includes('all') ? 'all' : tags.includes('vegetarian') ? 'vegetarian' : 'vegan';
                            unique.set(`${type}:${protein.name}:${starch.name}:${veg.name}:${fat.name}`, {
                                name: `${protein.name}, ${starch.name}, ${veg.name} & ${fat.name}`,
                                type, diet: dietTag,
                                items: [[protein.name, 140], [starch.name, 130], [veg.name, 90], [fat.name, 12]]
                            });
                        }
                }
        }
        // Additional breakfast and snack combinations with four ingredients.
        // Every component uses a food with a known per-100g nutrition entry.
        const morningMains = [...starches, ...proteins];
        for (const type of ['breakfast', 'snack']) {
            for (const main of morningMains)
                for (const fruit of fruits) {
                    for (const topping of fats)
                        for (const extra of [...fruits, ...proteins]) {
                            const ingredients = [main, fruit, topping, extra];
                            if (new Set(ingredients.map(f => f.name)).size !== 4)
                                continue;
                            const tags = ingredients.map(f => f.diet);
                            const dietTag = tags.includes('all') ? 'all' : tags.includes('vegetarian') ? 'vegetarian' : 'vegan';
                            unique.set(`${type}:${ingredients.map(f => f.name).join(':')}`, {
                                name: `${main.name}, ${fruit.name}, ${topping.name} & ${extra.name}`,
                                type, diet: dietTag,
                                items: [[main.name, 100], [fruit.name, 100], [topping.name, 15], [extra.name, 65]]
                            });
                        }
                }
        }
        for (const type of ['lunch', 'dinner']) {
            for (const cut of ['Chicken thigh', 'Chicken drumstick', 'Chicken tenderloin']) {
                for (const starch of starches)
                    for (const vegetable of vegetables) {
                        unique.set(`${type}:${cut}:${starch.name}:${vegetable.name}`, {
                            name: `${cut} with ${starch.name} and ${vegetable.name}`,
                            type, diet: 'all',
                            items: [[cut, 150], [starch.name, 140], [vegetable.name, 100]]
                        });
                    }
            }
        }
        const catalog = [...unique.values()];
        const allFoods = [...foods, ...store.get('customFoods', [])];
        const suggestions = $('meal-food-suggestions');
        if (suggestions)
            for (const f of allFoods) {
                const option = document.createElement('option');
                option.value = f.name;
                suggestions.append(option);
            }
        const anchors = store.get('mealAnchors', {});
        const normalized = value => String(value || '').trim().toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/s$/, '');
        function matchingFoods(query) {
            const term = normalized(query);
            if (!term)
                return [];
            const aliases = { chicken: ['chicken', 'poultry'], beef: ['beef', 'steak'], fish: ['salmon', 'tuna', 'cod', 'sardine'],
                potato: ['potato'], bean: ['bean', 'chickpea'], rice: ['rice'], yogurt: ['yogurt'] };
            const tokens = aliases[term] || [term];
            return allFoods.filter(f => f.cal > 0 && tokens.some(t => normalized(f.name).includes(t)));
        }
        function permittedFood(f) {
            return diet() === 'all' || f.diet === 'vegan' || (diet() === 'vegetarian' && f.diet === 'vegetarian');
        }
        function anchorFor(i) { return matchingFoods(anchors[i]).filter(permittedFood); }
        const typesFor = n => n === 1 ? ['lunch'] : n === 2 ? ['lunch', 'dinner'] : n === 3 ? ['breakfast', 'lunch', 'dinner'] :
            Array.from({ length: n }, (_, i) => i === 0 ? 'breakfast' : i === 1 ? 'lunch' : i === 2 ? 'dinner' : 'snack');
        const budget = (i, n) => Math.floor(Math.floor(goal()) / n) + (i < Math.floor(goal()) % n ? 1 : 0);
        function fit(m, allowance) {
            if (!m)
                return null;
            const current = nutrition(m.items).cal;
            if (!(current > 0))
                return null;
            const factor = allowance / current;
            return { ...m, items: m.items.map(([name, grams]) => [name, Math.floor(grams * factor * 100) / 100]) };
        }
        function choices(type, index) {
            const dislikes = store.get('dislikes', []).filter(x => x.startsWith('food:'));
            const allowed = catalog.filter(m => m.type === type && mealAllowed(m, diet(), dislikes) && nutrition(m.items).cal > 0);
            if (!anchors[index])
                return allowed;
            const matching = anchorFor(index);
            if (!matching.length)
                return [];
            const names = new Set(matching.map(f => f.name));
            const selected = allowed.filter(m => m.items.some(([name]) => names.has(name)));
            if (selected.length)
                return selected;
            const sides = allFoods.filter(f => permittedFood(f) && f.cal > 0 && !names.has(f.name) && !dislikes.includes('food:' + f.name));
            // Support user-added foods, even when they aren't in the recipe catalog.
            return matching.flatMap(base => sides.map(side => ({
                name: `${base.name} with ${side.name}`, type,
                items: [[base.name, 150], [side.name, 120]], diet: base.diet
            })));
        }
        function saveRender() { store.set('mealPlan', plan); store.set('mealSwapPositions', positions); render(); }
        function generate() {
            if (goal() === null || count() === null) {
                $status.textContent = 'Enter 1,000–6,000 calories and choose 1–12 meals.';
                return;
            }
            store.set('mealCount', count());
            plan = typesFor(count()).map((type, i) => {
                const options = choices(type, i);
                return options.length ? fit(options[i % options.length], budget(i, count())) : null;
            });
            Object.keys(positions).forEach(k => delete positions[k]);
            $status.textContent = '';
            saveRender();
        }
        function rebalance() {
            if (goal() === null) {
                $status.textContent = 'Enter a calorie goal between 1,000 and 6,000.';
                return;
            }
            plan = plan.map((m, i) => fit(m, budget(i, plan.length)));
            saveRender();
        }
        function nextMeal(i) {
            const old = plan[i];
            if (!old) {
                $status.textContent = 'No meal available for these restrictions.';
                return;
            }
            const options = choices(old.type, i);
            if (options.length < 2) {
                $status.textContent = 'Only one compatible meal is available. Try changing your dietary restrictions.';
                return;
            }
            const key = String(i);
            const current = options.findIndex(m => m.name === old.name);
            const next = current >= 0 ? (current + 1) % options.length : (Number(positions[key] || 0) % options.length);
            positions[key] = next;
            plan[i] = fit(options[next], budget(i, plan.length));
            $status.textContent = next === 0 ? 'Reached the end of the options. Starting again from the beginning.' : '';
            saveRender();
        }
        function render() {
            const el = $('plan');
            el.replaceChildren();
            if (goal() === null)
                return;
            const total = plan.reduce((sum, m) => sum + (m ? nutrition(m.items).cal : 0), 0);
            out('mealSummary', `<div class="statrow">${card(fmt(goal()) + ' kcal', 'Daily goal')}${card(fmt(total, 1) + ' kcal', 'Planned calories')}${card(fmt(Math.max(0, goal() - total), 1) + ' kcal', 'Remaining')}${card(plan.length, 'Meals per day')}</div><p class="muted">Portions automatically fit your calorie goal. Swap meals as often as you like; options cycle when you reach the end. Nutrition is estimated.</p>`);
            plan.forEach((m, i) => {
                const box = document.createElement('article');
                box.className = 'item';
                if (!m) {
                    box.textContent = 'No matching meal. Change your dietary restrictions.';
                    el.append(box);
                    return;
                }
                const head = document.createElement('div');
                head.className = 'itemhead';
                const title = document.createElement('h3');
                title.textContent = `${m.type.toUpperCase()} · ${m.name}`;
                const badge = document.createElement('span');
                badge.className = 'badge';
                badge.textContent = `${fmt(nutrition(m.items).cal, 1)} / ${budget(i, plan.length)} kcal`;
                head.append(title, badge);
                box.append(head);
                const anchorForm = document.createElement('form');
                anchorForm.className = 'actions';
                const anchorLabel = document.createElement('label');
                anchorLabel.textContent = `Build meal ${i + 1} around:`;
                anchorLabel.htmlFor = `meal-anchor-${i}`;
                const anchorField = document.createElement('input');
                anchorField.id = `meal-anchor-${i}`;
                anchorField.type = 'search';
                anchorField.placeholder = 'Chicken, salmon, rice, tofu...';
                anchorField.value = anchors[i] || '';
                anchorField.setAttribute('list', 'meal-food-suggestions');
                anchorField.setAttribute('aria-label', `Food to build meal ${i + 1} around`);
                const apply = document.createElement('button');
                apply.type = 'submit';
                apply.textContent = 'Build this meal';
                const clear = document.createElement('button');
                clear.type = 'button';
                clear.className = 'alt small';
                clear.textContent = 'Clear';
                anchorForm.append(anchorLabel, anchorField, apply, clear);
                function applyAnchor(value) {
                    if (value && !matchingFoods(value).length) {
                        $status.textContent = `No known food matches "${value}". Try a broader term or add it in the Food Tracker.`;
                        return;
                    }
                    anchors[i] = value;
                    store.set('mealAnchors', anchors);
                    const options = choices(m.type, i);
                    if (!options.length) {
                        $status.textContent = 'No options match your dietary restrictions.';
                        return;
                    }
                    positions[i] = 0;
                    plan[i] = fit(options[0], budget(i, plan.length));
                    $status.textContent = value ? `Meal ${i + 1} now uses ${value}.` : `Meal ${i + 1} reset.`;
                    saveRender();
                }
                anchorForm.addEventListener('submit', event => {
                    event.preventDefault();
                    applyAnchor(anchorField.value.trim());
                });
                clear.addEventListener('click', () => applyAnchor(''));
                box.append(anchorForm);
                const chips = document.createElement('div');
                chips.className = 'chips';
                m.items.forEach(([name, grams], j) => {
                    const chip = document.createElement('span');
                    chip.className = 'chip';
                    const label = document.createElement('span');
                    label.textContent = `${name} (${fmt(metric() === 'metric' ? grams : grams / 28.3495, 2)} ${metric() === 'metric' ? 'g' : 'oz'})`;
                    const swap = document.createElement('button');
                    swap.type = 'button';
                    swap.textContent = 'Swap';
                    swap.addEventListener('click', () => {
                        const oldFood = getFood(name);
                        const pool = [...foods, ...store.get('customFoods', [])].filter(f => f.category === oldFood?.category && f.name !== name && f.cal > 0 &&
                            !store.get('dislikes', []).includes('food:' + f.name) && (diet() === 'all' || f.diet === diet() || f.diet === 'vegan'));
                        if (!pool.length) {
                            $status.textContent = 'No alternative ingredient in this category.';
                            return;
                        }
                        const key = `ingredient:${i}:${j}`;
                        const pos = Number(positions[key] || 0) % pool.length;
                        positions[key] = pos + 1;
                        m.items[j][0] = pool[pos].name;
                        plan[i] = fit(m, budget(i, plan.length));
                        saveRender();
                    });
                    chip.append(label, swap);
                    chips.append(chip);
                });
                box.append(chips);
                const actions = document.createElement('div');
                actions.className = 'actions';
                const swapMeal = document.createElement('button');
                swapMeal.type = 'button';
                swapMeal.className = 'alt small';
                swapMeal.textContent = "I don't like this meal";
                swapMeal.addEventListener('click', () => nextMeal(i));
                const log = document.createElement('button');
                log.type = 'button';
                log.className = 'small';
                log.textContent = 'Log meal';
                log.addEventListener('click', () => {
                    const data = store.get('log', {}), date = localDay();
                    data[date] ??= [];
                    m.items.forEach(([name, amount]) => {
                        const f = getFood(name);
                        if (!f || amount <= 0)
                            return;
                        const entry = { name, amount };
                        for (const k of ['cal', 'p', 'c', 'f'])
                            entry[k] = f[k] * amount / 100;
                        data[date].push(entry);
                    });
                    store.set('log', data);
                    $status.textContent = 'Meal added to Nutrition Tracker.';
                });
                actions.append(swapMeal, log);
                box.append(actions);
                el.append(box);
            });
        }
        $('generateMeals').addEventListener('click', generate);
        $('mealCount').addEventListener('change', generate);
        $('mealTarget').addEventListener('change', rebalance);
        $('units').addEventListener('change', render);
        $('diet').addEventListener('change', () => { store.set('diet', diet()); generate(); });
        $('resetDislikes').addEventListener('click', () => { store.set('dislikes', []); generate(); $status.textContent = 'Preferences reset.'; });
        if (!plan.length || plan.length !== Number($('mealCount').value))
            generate();
        else
            rebalance();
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
        // More equipment-compatible substitutions for each existing workout slot.
        const expandedSlots = {"push": [[["Dumbbell Bench Press", "dumbbell"], ["Incline Barbell Bench Press", "gym"], ["Decline Push-Ups", "bodyweight"]], [["Arnold Press", "dumbbell"], ["Front Raise", "dumbbell"]], [["Dumbbell Bench Press", "dumbbell"], ["Decline Push-Ups", "bodyweight"]], [["Front Raise", "dumbbell"], ["Arnold Press", "dumbbell"]], [["Dumbbell Triceps Kickback", "dumbbell"], ["Overhead Cable Triceps Extension", "gym"]], [["Incline Barbell Bench Press", "gym"], ["Dumbbell Bench Press", "dumbbell"]]], "pull": [[["Neutral-Grip Lat Pulldown", "gym"], ["Wide-Grip Lat Pulldown", "gym"]], [["Cable Row", "gym"], ["Renegade Row", "dumbbell"], ["Inverted Row", "bodyweight"]], [["Straight-Arm Pulldown", "gym"], ["Dumbbell Pullover", "dumbbell"]], [["Inverted Row", "bodyweight"], ["Renegade Row", "dumbbell"]], [["Concentration Curl", "dumbbell"], ["Incline Dumbbell Curl", "dumbbell"], ["Preacher Curl", "gym"]], [["Reverse Curl", "dumbbell"], ["Concentration Curl", "dumbbell"]]], "legs": [[["Front Squat", "gym"], ["Sumo Squat", "bodyweight"], ["Hack Squat", "gym"]], [["Sumo Deadlift", "gym"], ["Good Morning", "gym"]], [["Bulgarian Split Squat", "bodyweight"], ["Front Squat", "gym"]], [["Nordic Hamstring Curl", "bodyweight"], ["Single-Leg Glute Bridge", "bodyweight"]], [["Bulgarian Split Squat", "bodyweight"], ["Hack Squat", "gym"]], [["Seated Calf Raise", "gym"], ["Single-Leg Calf Raise", "bodyweight"]]], "core": [[["Side Plank", "bodyweight"], ["Reverse Crunch", "bodyweight"], ["Bicycle Crunch", "bodyweight"], ["Mountain Climbers", "bodyweight"], ["Leg Raises", "bodyweight"], ["Flutter Kicks", "bodyweight"], ["Heel Taps", "bodyweight"], ["Bear Plank", "bodyweight"], ["Pallof Press", "gym"], ["Russian Twist", "bodyweight"]]]};
        for (const [group, slots] of Object.entries(expandedSlots)) {
            slots.forEach((alternatives, index) => {
                if (!catalog[group][index]) return;
                const known = new Set(catalog[group][index].map(([name]) => name));
                for (const [name, equipment] of alternatives) {
                    if (!known.has(name)) { catalog[group][index].push([name, equipment]); known.add(name); }
                }
            });
        }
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
                        const next = e.alts.length > 1 ? (e.index + 1) % e.alts.length : -1;
                        if (next < 0) {
                            $('workoutStatus').textContent = 'No other suitable alternative with your selected equipment.';
                            return;
                        }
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
        const settings = store.get('goalSettings', {});
        const profile = store.get('profile', {});
        for (const key of ['currentWeight', 'goalWeight', 'timelineWeeks', 'goalMode', 'goalDays', 'goalLevel']) {
            if (settings[key] !== undefined) $(key).value = settings[key];
        }
        if (!settings.currentWeight && profile.weight) {
            $('currentWeight').value = profile.unit === metric() ? profile.weight :
                (profile.unit === 'metric' ? profile.weight * 2.20462262 : profile.weight / 2.20462262).toFixed(1);
        }
        const targetType = $('goalTargetType');
        targetType.value = settings.goalTargetType || 'weight';
        $('currentBodyFat').value = settings.currentBodyFat || store.get('bodyfat', {}).bf || 25;
        $('targetBodyFat').value = settings.targetBodyFat || 20;
        function syncFields() {
            const fat = targetType.value === 'bodyfat';
            $('currentBodyFatField').classList.toggle('hidden', !fat);
            $('targetBodyFatField').classList.toggle('hidden', !fat);
            $('goalWeight').closest('.field').classList.toggle('hidden', fat);
            $('goalWeight').disabled = fat;
            const advanced = $('goalLevel').value === 'advanced';
            $('deadlineField').classList.toggle('hidden', !advanced);
            $('timelineWeeks').disabled = !advanced;
        }
        targetType.addEventListener('change', syncFields);
        $('goalLevel').addEventListener('change', syncFields);
        syncFields();
        function generate() {
            const w = num('currentWeight', 30, 700), days = num('goalDays', 1, 7);
            const fat = targetType.value === 'bodyfat';
            const currentFat = fat ? num('currentBodyFat', 2, 70) : null;
            const targetFat = fat ? num('targetBodyFat', 2, 70) : null;
            const t = fat ? (w !== null && currentFat !== null && targetFat !== null ? w * (1 - currentFat / 100) / (1 - targetFat / 100) : null) : num('goalWeight', 30, 700);
            if (w === null || t === null || t < 30 || t > 700 || days === null) {
                err('goalResult', 'Enter valid weight, body-fat, and training-day values.'); return;
            }
            const mode = $('goalMode').value, level = $('goalLevel').value, delta = t - w;
            if ((mode === 'cut' && delta >= 0) || (mode === 'bulk' && delta <= 0) || (mode === 'maintain' && Math.abs(delta) > .1)) {
                err('goalResult', 'Your target must match your cutting, bulking, or maintenance goal.'); return;
            }
            const kgWeight = metric() === 'metric' ? w : w / 2.20462262;
            const kgChange = Math.abs(delta) * (metric() === 'metric' ? 1 : 1 / 2.20462262);
            // Training frequency affects a practical planning pace, not a guaranteed biological outcome.
            const frequencyFactor = [0, .65, .8, 1, 1.08, 1.12, 1.12, 1.12][days];
            const weeklyRate = kgWeight * (mode === 'cut' ? .005 : mode === 'bulk' ? .0025 : 0) * frequencyFactor;
            const suggested = mode === 'maintain' ? 12 : Math.max(3, Math.ceil(kgChange / Math.max(.05, weeklyRate)));
            const deadline = num('timelineWeeks', 1, 156);
            if (level === 'advanced' && deadline === null) { err('goalResult', 'Enter a deadline from 1 to 156 weeks.'); return; }
            const weeks = level === 'advanced' ? deadline : suggested;
            const caution = mode !== 'maintain' && kgChange / weeks / kgWeight > (mode === 'cut' ? .01 : .005);
            const training = days === 1 ? 'one full-body session and walking on other days' : days === 2 ? 'two full-body sessions' : days === 3 ? 'three full-body sessions' : days === 4 ? 'an upper/lower split' : 'a rotating split with planned recovery';
            const calories = profile.calories ? `${profile.calories} kcal/day` : 'Calculate a starting calorie target on the Calculator page';
            const unit = metric() === 'metric' ? 'kg' : 'lb';
            let phases = '';
            for (let start = 1; start <= weeks; start += 3) {
                const end = Math.min(start + 2, weeks), fraction = end / weeks;
                const projected = w + delta * fraction;
                const phase = start === 1 ? 'Foundation' : start <= 6 ? 'Build consistency' : end >= weeks ? 'Review and transition' : 'Progress and adapt';
                const lifting = start === 1 ? `Start with ${days} manageable sessions per week. Practice technique and leave recovery time.` :
                    start <= 6 ? `If recovery is good, gradually add sets or repetitions across your ${days} sessions. Do not increase everything at once.` :
                    `Keep ${days} sessions consistent; add load or repetitions gradually, and reduce volume if fatigue accumulates.`;
                const nutrition = start === 1 ? 'Establish calorie and protein targets. Log meals consistently for 2 weeks.' :
                    'Compare 7-day average weights across 2–3 weeks. If progress stalls and adherence is consistent, consider a small 100–150 kcal/day adjustment in the direction of your goal; reassess after another 2 weeks.';
                const recovery = 'Check sleep, energy, strength, hunger, and recovery before changing calories or training volume.';
                phases += `<article class="day"><strong>${phase}: weeks ${start}–${end}</strong><b>Illustrative weight: ${projected.toFixed(1)} ${unit}</b><p>${lifting}</p><p>${nutrition}</p><small>${recovery}</small></article>`;
            }
            const fatNote = fat ? `<p class="notice">Estimated target weight: ${t.toFixed(1)} ${unit} at ${targetFat}% body fat. This assumes lean mass remains constant; actual results may differ.</p>` : '';
            const frequencyNote = days <= 2 ? 'With fewer weekly lifting sessions, this plan uses a more conservative illustrative pace. Add activity gradually only when recovery and schedule allow.' :
                days <= 4 ? 'Your schedule supports more frequent strength practice. Increase difficulty gradually rather than rushing weight changes.' :
                    'Extra training days do not guarantee faster body-composition change. Prioritize recovery and avoid treating all days as intense sessions.';
            out('goalResult', `${fatNote}<div class="statrow">${card(weeks + ' weeks', 'Estimated plan duration')}${card(days + ' days/week', 'Training frequency')}${card(calories, 'Starting calorie target')}${card(training, 'Training structure')}</div><p class="notice">${frequencyNote} ${caution ? 'Your deadline implies a faster-than-conservative weight-change rate. Consider extending it.' : 'This is a planning estimate, not a guaranteed timeline.'}</p><h3>Personalized training and nutrition phases</h3><div class="week">${phases}</div><p class="muted">Body composition depends on nutrition, activity, sleep, and individual response. Recalculate your plan using real check-ins rather than forcing a projected number.</p>`);
            store.set('goalSettings', { ...Object.fromEntries(['currentWeight','goalWeight','timelineWeeks','goalMode','goalDays','goalLevel'].map(k => [k, $(k).value])), goalTargetType: targetType.value, currentBodyFat: $('currentBodyFat').value, targetBodyFat: $('targetBodyFat').value });
        }
        $('goalGenerate').addEventListener('click', generate);
        for (const id of ['goalDays','goalMode','goalLevel','goalTargetType','currentWeight','goalWeight','currentBodyFat','targetBodyFat','timelineWeeks']) {
            $(id).addEventListener('change', generate);
        }
        $('checkinDate').value = localDay();
        function renderCheckins() {
            const list = $('checkinHistory'); list.replaceChildren();
            const records = store.get('goalCheckins', []).slice().sort((a,b) => b.date.localeCompare(a.date));
            if (!records.length) { list.textContent = 'No check-ins saved yet.'; return; }
            const ul = document.createElement('ul');
            for (const record of records.slice(0, 16)) {
                const li = document.createElement('li');
                li.textContent = `${record.date}: ${record.weight} ${record.unit === 'metric' ? 'kg' : 'lb'} · ${record.energy} · ${record.notes}`;
                ul.append(li);
            }
            list.append(ul);
        }
        $('saveCheckin').addEventListener('click', () => {
            const weight = num('checkinWeight',30,700), date = $('checkinDate').value;
            if (weight === null || !/^\d{4}-\d{2}-\d{2}$/.test(date)) { $('checkinStatus').textContent = 'Enter a valid date and weight.'; return; }
            const records = store.get('goalCheckins', []).filter(r => r.date !== date);
            records.push({date, weight, unit:metric(), energy:$('checkinEnergy').value, notes:$('checkinNotes').value.trim()});
            store.set('goalCheckins', records.slice(-104));
            $('checkinStatus').textContent = 'Check-in saved in this browser.'; renderCheckins();
        });
        $('clearCheckins').addEventListener('click', () => { store.set('goalCheckins', []); $('checkinStatus').textContent = 'Check-ins cleared.'; renderCheckins(); });
        const checklist = store.get('journeyChecklist', {});
        document.querySelectorAll('[data-journey]').forEach(box => {
            box.checked = Boolean(checklist[box.dataset.journey]);
            box.addEventListener('change', () => { checklist[box.dataset.journey] = box.checked; store.set('journeyChecklist', checklist); });
        });
        renderCheckins(); generate();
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

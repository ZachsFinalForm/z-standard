(() => {
  'use strict';
  const dictionaries = { fr: {"Home": "Accueil", "Calculator": "Calculateur", "Food tracker": "Journal alimentaire", "Meal planner": "Planificateur de repas", "Workouts": "Entraînements", "Body fat": "Masse grasse", "Goal timeline": "Plan des objectifs", "Language": "Langue", "Your details": "Vos informations", "Daily calorie goal": "Objectif calorique quotidien", "Meals per day": "Repas par jour", "Build my day": "Planifier ma journée", "Add food": "Ajouter un aliment", "Create custom food": "Créer un aliment", "Today's totals": "Totaux du jour", "Measurement system": "Système de mesure", "Goal": "Objectif", "Current weight": "Poids actuel", "Target weight": "Poids cible", "Training frequency": "Fréquence d’entraînement", "Build goal timeline": "Créer un plan", "Save weekly check-in": "Enregistrer le bilan", "Clear check-ins": "Effacer les bilans", "Protein": "Protéines", "Carbs": "Glucides", "Fat": "Lipides", "Calories": "Calories", "Generate program": "Créer le programme", "Set target by": "Définir la cible par", "Body fat percentage": "Pourcentage de masse grasse", "Current body fat (%)": "Masse grasse actuelle (%)", "Target body fat (%)": "Masse grasse cible (%)", "Your goals. Your game plan.": "Vos objectifs. Votre plan.", "TRAIN SMARTER · EAT BETTER": "ENTRAÎNEZ-VOUS MIEUX · MANGEZ MIEUX"}, pt: {"Home": "Início", "Calculator": "Calculadora", "Food tracker": "Diário alimentar", "Meal planner": "Planejador de refeições", "Workouts": "Treinos", "Body fat": "Gordura corporal", "Goal timeline": "Plano de metas", "Language": "Idioma", "Your details": "Seus dados", "Daily calorie goal": "Meta diária de calorias", "Meals per day": "Refeições por dia", "Build my day": "Planejar meu dia", "Add food": "Adicionar alimento", "Create custom food": "Criar alimento", "Today's totals": "Totais de hoje", "Measurement system": "Sistema de medidas", "Goal": "Meta", "Current weight": "Peso atual", "Target weight": "Peso desejado", "Training frequency": "Frequência de treino", "Build goal timeline": "Criar plano", "Save weekly check-in": "Salvar acompanhamento", "Clear check-ins": "Apagar acompanhamentos", "Protein": "Proteínas", "Carbs": "Carboidratos", "Fat": "Gordura", "Calories": "Calorias", "Generate program": "Gerar programa", "Set target by": "Definir meta por", "Body fat percentage": "Percentual de gordura corporal", "Current body fat (%)": "Gordura corporal atual (%)", "Target body fat (%)": "Gordura corporal desejada (%)", "Your goals. Your game plan.": "Suas metas. Seu plano.", "TRAIN SMARTER · EAT BETTER": "TREINE MELHOR · ALIMENTE-SE MELHOR"}, de: {"Home": "Startseite", "Calculator": "Rechner", "Food tracker": "Ernährungstagebuch", "Meal planner": "Mahlzeitenplaner", "Workouts": "Training", "Body fat": "Körperfett", "Goal timeline": "Zielplan", "Language": "Sprache", "Your details": "Deine Angaben", "Daily calorie goal": "Tägliches Kalorienziel", "Meals per day": "Mahlzeiten pro Tag", "Build my day": "Tagesplan erstellen", "Add food": "Lebensmittel hinzufügen", "Create custom food": "Lebensmittel erstellen", "Today's totals": "Heutige Gesamtwerte", "Measurement system": "Maßsystem", "Goal": "Ziel", "Current weight": "Aktuelles Gewicht", "Target weight": "Zielgewicht", "Training frequency": "Trainingshäufigkeit", "Build goal timeline": "Zielplan erstellen", "Save weekly check-in": "Wochenkontrolle speichern", "Clear check-ins": "Kontrollen löschen", "Protein": "Eiweiß", "Carbs": "Kohlenhydrate", "Fat": "Fett", "Calories": "Kalorien", "Generate program": "Programm erstellen", "Set target by": "Ziel festlegen nach", "Body fat percentage": "Körperfettanteil", "Current body fat (%)": "Aktueller Körperfettanteil (%)", "Target body fat (%)": "Ziel-Körperfettanteil (%)", "Your goals. Your game plan.": "Deine Ziele. Dein Plan.", "TRAIN SMARTER · EAT BETTER": "BESSER TRAINIEREN · BESSER ESSEN"}, es: {"Home": "Inicio", "Calculator": "Calculadora", "Food tracker": "Registro de alimentos", "Meal planner": "Planificador de comidas", "Workouts": "Entrenamientos", "Body fat": "Grasa corporal", "Goal timeline": "Plan de objetivos", "Language": "Idioma", "TRAIN SMARTER · EAT BETTER": "ENTRENA MEJOR · ALIMÉNTATE MEJOR", "Your goals. Your game plan.": "Tus objetivos. Tu plan.", "A straightforward fitness workspace built for first-time lifters and experienced athletes. Start with your calorie target, then plan meals, training, and progress.": "Una plataforma de entrenamiento y nutrición para principiantes y deportistas experimentados. Empieza por tus calorías y después organiza tus comidas, entrenamientos y progreso.", "Calorie & macro calculator": "Calculadora de calorías y macronutrientes", "Nutrition tracker": "Registro nutricional", "Full-day meal planner": "Planificador de comidas del día", "Workout builder": "Planificador de entrenamientos", "Body composition": "Composición corporal", "Personalized goal timeline": "Plan personalizado de objetivos", "Open tool →": "Abrir herramienta →", "Find cutting, maintenance, and bulking calories, macros, and water needs.": "Calcula las calorías para perder, mantener o ganar peso, los macronutrientes y el agua necesaria.", "Log food portions and track your daily calories and macros.": "Registra las porciones y controla tus calorías y macronutrientes diarios.", "Get five meals and snacks with ingredient and meal swaps.": "Obtén comidas y tentempiés con opciones para cambiar ingredientes y platos.", "Customize a 1–7 day split, swap exercises, and track sessions.": "Personaliza un programa de 1 a 7 días, cambia ejercicios y registra tus sesiones.", "Estimate body-fat percentage, fat mass, and lean mass.": "Estima tu porcentaje de grasa, masa grasa y masa magra.", "See a realistic duration and three-week checkpoints.": "Consulta una duración realista y revisiones cada tres semanas.", "Your details": "Tus datos", "Calculate my targets": "Calcular mis objetivos", "Calculate calories and macros.": "Calcula calorías y macronutrientes.", "Calculate an estimated maintenance level and a practical starting target for cutting, bulking, or maintaining.": "Calcula tus calorías de mantenimiento y un objetivo inicial para perder, ganar o mantener peso.", "Activity level": "Nivel de actividad", "Age (18+)": "Edad (18+)", "Male": "Hombre", "Female": "Mujer", "Sex": "Sexo", "Height": "Altura", "Weight": "Peso", "Body weight": "Peso corporal", "Current weight": "Peso actual", "Target weight": "Peso objetivo", "Weight unit": "Unidad de peso", "Measurement system": "Sistema de medidas", "Metric · kg, cm, g, L": "Métrico · kg, cm, g, L", "US · lb, ft/in, oz, fl oz": "EE. UU. · lb, pies/pulg., oz, oz líq.", "Sedentary": "Sedentario", "Light · 1–3 sessions/week": "Ligero · 1–3 sesiones/semana", "Moderate · 3–5 sessions/week": "Moderado · 3–5 sesiones/semana", "Very active · 6–7 sessions/week": "Muy activo · 6–7 sesiones/semana", "Cut · lose fat": "Definición · perder grasa", "Cut · lose weight": "Definición · perder peso", "Bulk · gain muscle": "Volumen · ganar músculo", "Bulk · gain weight": "Volumen · ganar peso", "Maintain": "Mantener", "Maintenance": "Mantenimiento", "Maintain / improve performance": "Mantener / mejorar el rendimiento", "Bulking": "Volumen", "Cutting": "Definición", "Daily nutrition tracker": "Registro nutricional diario", "Record what you eat, adjust portions, and monitor calorie and macro totals across the day.": "Registra lo que comes, ajusta las porciones y controla las calorías y los macronutrientes del día.", "Add food": "Agregar alimento", "Add to daily log": "Añadir al registro diario", "Create custom food": "Crear alimento personalizado", "Save custom food": "Guardar alimento personalizado", "Clear today's log": "Borrar el registro de hoy", "Today's totals": "Totales de hoy", "Enter nutrition per 100 grams. Values on food labels may vary.": "Introduce los valores nutricionales por cada 100 gramos. Los datos de las etiquetas pueden variar.", "Food": "Alimento", "Category": "Categoría", "Custom": "Personalizado", "Protein": "Proteínas", "Protein / 100 g": "Proteínas / 100 g", "Carbs": "Carbohidratos", "Carbs / 100 g": "Carbohidratos / 100 g", "Fat / 100 g": "Grasas / 100 g", "Fats": "Grasas", "Calories / 100 g": "Calorías / 100 g", "Vegetables": "Verduras", "Portion": "Porción", "Portion unit": "Unidad de porción", "Ounces (oz)": "Onzas (oz)", "Pounds (lb)": "Libras (lb)", "centimeters": "centímetros", "inches": "pulgadas", "when using US units, or": "al usar unidades estadounidenses, o", "in metric. Height is always entered in centimeters here.": "en el sistema métrico. La altura siempre se introduce aquí en centímetros.", "Choose 1 to 12 meals per day, build meals around a favorite ingredient, and keep swapping until you find something you like.": "Elige de 1 a 12 comidas al día, crea platos con tu ingrediente favorito y cambia las opciones hasta encontrar algo que te guste.", "Meals per day": "Comidas al día", "Daily calorie goal": "Objetivo diario de calorías", "Build my day": "Planificar mi día", "Eating preference": "Preferencia alimentaria", "Unrestricted": "Sin restricciones", "Vegan": "Vegano", "Vegetarian": "Vegetariano", "Reset disliked foods": "Restablecer alimentos descartados", "Plan meals and log food.": "Planifica comidas y registra alimentos.", "View food tracker": "Ver registro de alimentos", "Workout program builder": "Planificador de entrenamiento", "Choose your training level, goal, days, and split. Swap movements that do not work for you and see exercise demonstrations.": "Elige tu nivel, objetivo, días y rutina. Cambia ejercicios que no te convengan y consulta demostraciones.", "Program settings": "Configuración del programa", "Where are you training?": "¿Dónde entrenas?", "At home": "En casa", "Gym": "Gimnasio", "Bodyweight only": "Solo peso corporal", "Use my equipment": "Usar mi equipo", "Dumbbells": "Mancuernas", "Resistance bands": "Bandas de resistencia", "Bench": "Banco", "Pull-up bar": "Barra de dominadas", "Everything": "Todo", "Days per week": "Días por semana", "Workout split": "División de entrenamiento", "Push / Pull / Legs": "Empuje / Tirón / Piernas", "Upper / Lower": "Tren superior / inferior", "Body-Part Split": "División por grupos musculares", "Choose your workout split.": "Elige la división de entrenamiento.", "Generate program": "Generar programa", "Reset exercise dislikes": "Restablecer ejercicios descartados", "Exercise videos open an external YouTube results page, so you can choose a suitable demonstration. Take recovery days as needed, especially with 6–7 training days.": "Los vídeos de ejercicios abren resultados de YouTube para que elijas una demostración adecuada. Descansa cuando lo necesites, especialmente si entrenas 6 o 7 días.", "Body-fat estimator": "Estimador de grasa corporal", "Enter a known percentage or estimate it from body measurements. Switch between metric and US results anytime.": "Introduce un porcentaje conocido o estímalo con medidas corporales. Cambia entre unidades métricas y estadounidenses cuando quieras.", "Estimate composition": "Estimar composición corporal", "Estimation method": "Método de estimación", "Tape measurements · US Navy formula": "Medidas con cinta · fórmula de la Marina de EE. UU.", "Waist circumference": "Contorno de cintura", "Neck circumference": "Contorno de cuello", "Hip circumference": "Contorno de cadera", "Tape method: enter waist, neck, and hip in": "Método de cinta: introduce cintura, cuello y cadera en", "Build your roadmap": "Crea tu plan", "No idea how long to cut or bulk? Get a suggested duration. Advanced athletes can enter a deadline and review whether it is realistic.": "¿No sabes cuánto tiempo dedicar a perder o ganar peso? Obtén una duración sugerida. Los usuarios avanzados pueden fijar un plazo y comprobar si es realista.", "Set your weight goal and timeline.": "Define tu peso objetivo y calendario.", "Experience": "Experiencia", "Beginner": "Principiante", "Advanced": "Avanzado", "Beginner · suggest timeframe": "Principiante · sugerir plazo", "Advanced · use my deadline": "Avanzado · usar mi plazo", "Deadline in weeks (advanced only)": "Plazo en semanas (solo avanzado)", "Lifting days per week": "Días de fuerza por semana", "Build goal timeline": "Crear plan de objetivos", "Set calorie target": "Definir objetivo calórico", "Set target by": "Definir objetivo por", "Body fat percentage": "Porcentaje de grasa corporal", "Current body fat (%)": "Grasa corporal actual (%)", "Target body fat (%)": "Grasa corporal objetivo (%)", "Weekly progress and next steps": "Progreso semanal y próximos pasos", "Log a weekly average weight, monitor recovery, and use the phase-by-phase guidance above. Adjust only after reviewing consistent trends.": "Registra el peso promedio semanal, controla la recuperación y sigue las recomendaciones de cada fase. Ajusta el plan solo después de observar tendencias consistentes.", "Check-in date": "Fecha de seguimiento", "Weekly average weight": "Peso promedio semanal", "Energy and recovery": "Energía y recuperación", "Good": "Buena", "Okay": "Regular", "Low": "Baja", "Notes": "Notas", "Sleep, hunger, training, consistency": "Sueño, hambre, entrenamiento y constancia", "Save weekly check-in": "Guardar seguimiento semanal", "Clear check-ins": "Borrar seguimientos", "Your journey checklist": "Lista de pasos para tu objetivo", "Record starting measurements": "Registrar las medidas iniciales", "Set calorie and protein targets": "Definir objetivos de calorías y proteínas", "Follow a weekly training schedule": "Seguir un programa semanal de entrenamiento", "Review 2–3 weeks of progress": "Revisar el progreso de 2–3 semanas", "Z-STANDARD · Estimates are educational, not medical advice. Your data stays in this browser. Exercise substitutions may not suit every injury or disability.": "Z-STANDARD · Las estimaciones son educativas y no constituyen consejo médico. Tus datos permanecen en este navegador. Algunos ejercicios alternativos pueden no ser adecuados para determinadas lesiones o discapacidades.", "Uses the Mifflin-St Jeor resting metabolic rate equation with activity multipliers. The sex field is used only for the equation coefficient. Water is a simple body-weight baseline, not a medical prescription.": "Usa la ecuación de Mifflin-St Jeor y factores de actividad para estimar el metabolismo basal. El sexo solo determina un coeficiente de la ecuación. El agua recomendada es una referencia inicial, no una prescripción médica.", "1 meal": "1 comida", "2 meals": "2 comidas", "3 meals": "3 comidas", "4 meals": "4 comidas", "5 meals": "5 comidas", "6 meals": "6 comidas", "7 meals": "7 comidas", "8 meals": "8 comidas", "9 meals": "9 comidas", "10 meals": "10 comidas", "11 meals": "11 comidas", "12 meals": "12 comidas", "1 day": "1 día", "2 days": "2 días", "3 days": "3 días", "4 days": "4 días", "5 days": "5 días", "6 days": "6 días", "7 days": "7 días", "Estimated plan duration": "Duración estimada del plan", "Training frequency": "Frecuencia de entrenamiento", "Starting calorie target": "Objetivo calórico inicial", "Training structure": "Estructura de entrenamiento", "Personalized training and nutrition phases": "Fases personalizadas de entrenamiento y nutrición", "Foundation": "Fundamentos", "Build consistency": "Crear constancia", "Progress and adapt": "Progresar y adaptarse", "Review and transition": "Revisar y pasar a la siguiente etapa", "No check-ins saved yet.": "Todavía no hay seguimientos guardados.", "Check-in saved in this browser.": "Seguimiento guardado en este navegador.", "Check-ins cleared.": "Seguimientos borrados.", "Enter a valid date and weight.": "Introduce una fecha y un peso válidos.", "Enter valid weight, body-fat, and training-day values.": "Introduce valores válidos de peso, grasa corporal y días de entrenamiento.", "Your target must match your cutting, bulking, or maintenance goal.": "El objetivo debe coincidir con la meta de perder, ganar o mantener peso.", "Enter a deadline from 1 to 156 weeks.": "Introduce un plazo de 1 a 156 semanas.", "Establish calorie and protein targets. Log meals consistently for 2 weeks.": "Define objetivos de calorías y proteínas. Registra las comidas durante dos semanas.", "Compare 7-day average weights across 2–3 weeks. If progress stalls and adherence is consistent, consider a small 100–150 kcal/day adjustment in the direction of your goal; reassess after another 2 weeks.": "Compara promedios de peso de siete días durante dos o tres semanas. Si no progresas y has seguido el plan, considera ajustar entre 100 y 150 kcal al día según tu objetivo y vuelve a evaluar dos semanas después.", "Check sleep, energy, strength, hunger, and recovery before changing calories or training volume.": "Revisa sueño, energía, fuerza, hambre y recuperación antes de cambiar calorías o volumen de entrenamiento.", "This is a planning estimate, not a guaranteed timeline.": "Este plan es una estimación, no un plazo garantizado.", "Your deadline implies a faster-than-conservative weight-change rate. Consider extending it.": "Tu plazo exige un cambio de peso más rápido de lo prudente. Considera ampliarlo.", "Body composition depends on nutrition, activity, sleep, and individual response. Recalculate your plan using real check-ins rather than forcing a projected number.": "La composición corporal depende de la alimentación, la actividad, el sueño y la respuesta individual. Recalcula el plan con datos reales de seguimiento, sin forzar una cifra prevista.", "With fewer weekly lifting sessions, this plan uses a more conservative illustrative pace. Add activity gradually only when recovery and schedule allow.": "Con menos sesiones semanales de fuerza, el plan usa un ritmo orientativo más conservador. Añade actividad gradualmente si tu recuperación y horario lo permiten.", "Your schedule supports more frequent strength practice. Increase difficulty gradually rather than rushing weight changes.": "Tu horario permite entrenar fuerza con mayor frecuencia. Aumenta la dificultad gradualmente sin acelerar los cambios de peso.", "Extra training days do not guarantee faster body-composition change. Prioritize recovery and avoid treating all days as intense sessions.": "Más días de entrenamiento no garantizan cambios corporales más rápidos. Prioriza la recuperación y evita entrenar intensamente todos los días.", "one full-body session and walking on other days": "una sesión de cuerpo completo y caminatas los demás días", "two full-body sessions": "dos sesiones de cuerpo completo", "three full-body sessions": "tres sesiones de cuerpo completo", "an upper/lower split": "una rutina de tren superior e inferior", "a rotating split with planned recovery": "una rutina dividida con recuperación planificada", "Calculate a starting calorie target on the Calculator page": "Calcula tu objetivo calórico inicial en la página de calculadora", "Body-fat estimator | Z-STANDARD": "Estimador de grasa corporal | Z-STANDARD", "Calorie & macro calculator | Z-STANDARD": "Calculadora de calorías y macronutrientes | Z-STANDARD", "Daily nutrition tracker | Z-STANDARD": "Registro nutricional diario | Z-STANDARD", "Dietary classification": "Clasificación alimentaria", "Food category": "Categoría de alimento", "Food name": "Nombre del alimento", "Formula sex input": "Sexo para la fórmula", "Fruit": "Fruta", "Full Body": "Cuerpo completo", "Full-day meal planner | Z-STANDARD": "Planificador de comidas del día | Z-STANDARD", "Goal": "Objetivo", "Height (cm)": "Altura (cm)", "Hip circumference (female formula)": "Contorno de cadera (fórmula femenina)", "Home training setup": "Configuración para entrenar en casa", "Home workout type": "Tipo de entrenamiento en casa", "How to get started": "Cómo empezar", "I know my body-fat %": "Conozco mi porcentaje de grasa corporal", "Intermediate": "Intermedio", "Kettlebell": "Pesa rusa", "Known body-fat percentage": "Porcentaje de grasa corporal conocido", "Personalized goal timeline | Z-STANDARD": "Plan personalizado de objetivos | Z-STANDARD", "Recommended": "Recomendado", "Select bodyweight only, or check the equipment you have. Your workout and exercise swaps will use these options.": "Selecciona solo peso corporal o marca el equipo disponible. Tu rutina y las sustituciones usarán estas opciones.", "Workout program builder | Z-STANDARD": "Planificador de entrenamiento | Z-STANDARD", "Your goals. Your game plan. | Z-STANDARD": "Tus objetivos. Tu plan. | Z-STANDARD"} };
  Object.assign(dictionaries.es, {"Daily calorie target": "Objetivo diario de calorías", "Estimated maintenance": "Mantenimiento estimado", "Daily water baseline": "Referencia diaria de agua", "Fat": "Grasas", "All": "Todo", "Calories": "Calorías", "Planned calories": "Calorías planificadas", "Remaining": "Restante", "Daily goal": "Objetivo diario", "Swap": "Cambiar", "Log meal": "Registrar comida", "Clear": "Borrar", "Build this meal": "Crear esta comida", "I don't like this meal": "No me gusta esta comida", "Build meal": "Crear comida", "Breakfast": "Desayuno", "Lunch": "Almuerzo", "Dinner": "Cena", "Snack": "Tentempié", "BREAKFAST": "DESAYUNO", "LUNCH": "ALMUERZO", "DINNER": "CENA", "SNACK": "TENTEMPIÉ", "Chicken breast": "Pechuga de pollo", "Chicken thigh": "Muslo de pollo", "Chicken drumstick": "Pierna de pollo", "Chicken tenderloin": "Solomillo de pollo", "Turkey breast": "Pechuga de pavo", "Salmon": "Salmón", "Greek yogurt": "Yogur griego", "Oats": "Avena", "Banana": "Plátano", "Potatoes": "Patatas", "Rice": "Arroz", "Broccoli": "Brócoli", "Tofu": "Tofu", "Lentils": "Lentejas", "Tuna": "Atún", "Eggs": "Huevos", "Apple": "Manzana", "Peanut butter": "Mantequilla de cacahuete", "Portions automatically fit your calorie goal. Swap meals as often as you like; options cycle when you reach the end. Nutrition is estimated.": "Las porciones se ajustan automáticamente a tu objetivo calórico. Cambia las comidas tantas veces como quieras; las opciones vuelven a empezar al llegar al final. Los valores nutricionales son estimaciones.", "These are starting estimates. Compare 2–3 weeks of average weight trends and adjust by about 100–200 kcal if progress differs from your goal. Add fluids for heat and sweaty training.": "Estas son estimaciones iniciales. Compara el peso promedio durante 2 o 3 semanas y ajusta unas 100 a 200 kcal si el progreso no coincide con tu objetivo. Bebe más líquidos cuando haga calor o sudes entrenando.", "Protein": "Proteínas", "Carbs": "Carbohidratos", "Log food": "Registrar alimento", "Food name": "Nombre del alimento", "Grams (g)": "Gramos (g)", "Build meal 1 around:": "Crear comida 1 con:", "Build meal 2 around:": "Crear comida 2 con:", "Build meal 3 around:": "Crear comida 3 con:", "Build meal 4 around:": "Crear comida 4 con:", "Build meal 5 around:": "Crear comida 5 con:"});
  const moreUI = {"es": {"Use a controlled range of motion, keep good posture, and start with a manageable load.": "Usa un movimiento controlado, mantén una buena postura y empieza con una carga manejable.", "Can't do this · swap": "No puedo hacerlo · cambiar", "What's this? ▶": "¿Qué es esto? ▶", "Sessions completed": "Sesiones completadas", "Completed": "Completado", "sets": "series", "Day": "Día", "Video demonstration ↗": "Demostración en vídeo ↗", "No other suitable alternative with your selected equipment. Try adding equipment or changing your setup.": "No hay otra alternativa adecuada con tu equipo. Añade equipo o cambia la configuración.", "Estimated body fat": "Grasa corporal estimada", "Fat mass": "Masa grasa", "Lean body mass": "Masa corporal magra"}, "fr": {"Use a controlled range of motion, keep good posture, and start with a manageable load.": "Effectuez un mouvement contrôlé, gardez une bonne posture et commencez avec une charge adaptée.", "Can't do this · swap": "Impossible · remplacer", "What's this? ▶": "Qu’est-ce que c’est ? ▶", "Sessions completed": "Séances terminées", "Completed": "Terminé", "sets": "séries", "Day": "Jour", "Video demonstration ↗": "Démonstration vidéo ↗"}, "pt": {"Use a controlled range of motion, keep good posture, and start with a manageable load.": "Faça movimentos controlados, mantenha uma boa postura e comece com uma carga adequada.", "Can't do this · swap": "Não consigo · trocar", "What's this? ▶": "O que é isto? ▶", "Sessions completed": "Sessões concluídas", "Completed": "Concluído", "sets": "séries", "Day": "Dia", "Video demonstration ↗": "Demonstração em vídeo ↗"}, "de": {"Use a controlled range of motion, keep good posture, and start with a manageable load.": "Bewege dich kontrolliert, achte auf gute Haltung und beginne mit einer angemessenen Belastung.", "Can't do this · swap": "Nicht möglich · tauschen", "What's this? ▶": "Was ist das? ▶", "Sessions completed": "Abgeschlossene Einheiten", "Completed": "Abgeschlossen", "sets": "Sätze", "Day": "Tag", "Video demonstration ↗": "Videoanleitung ↗"}};
  for (const code of ['es','fr','pt','de']) Object.assign(dictionaries[code], moreUI[code]);
  const catalogLocales = window.ZStandardCatalogLocales || {};
  for (const code of ['es','fr','pt','de']) Object.assign(dictionaries[code], catalogLocales[code] || {});
  // Canonical English labels for meal tags, food suggestions, and common names.
  const mealWords = {
    es: { 'Nut butter':'Crema de frutos secos', 'Egg':'Huevo', 'Eggs':'Huevos',
      'Fruit':'Fruta', 'Chicken':'Pollo', 'Salmon':'Salmón', 'Rice':'Arroz', 'Tofu':'Tofu' },
    fr: { 'Nut butter':'Beurre de noix', 'Egg':'Œuf', 'Eggs':'Œufs',
      'Fruit':'Fruit', 'Chicken':'Poulet', 'Salmon':'Saumon', 'Rice':'Riz', 'Tofu':'Tofu' },
    pt: { 'Nut butter':'Pasta de oleaginosas', 'Egg':'Ovo', 'Eggs':'Ovos',
      'Fruit':'Fruta', 'Chicken':'Frango', 'Salmon':'Salmão', 'Rice':'Arroz', 'Tofu':'Tofu' },
    de: { 'Nut butter':'Nussmus', 'Egg':'Ei', 'Eggs':'Eier',
      'Fruit':'Obst', 'Chicken':'Hähnchen', 'Salmon':'Lachs', 'Rice':'Reis', 'Tofu':'Tofu' }
  };
  for (const code of ['es','fr','pt','de']) Object.assign(dictionaries[code], mealWords[code]);
  // Meal times: translate both individual labels and generated meal headings.
  Object.assign(mealWords.es, {
    'Breakfast':'Desayuno', 'Lunch':'Almuerzo',
    'Dinner':'Cena', 'Snack':'Merienda',
    'BREAKFAST':'DESAYUNO', 'LUNCH':'ALMUERZO',
    'DINNER':'CENA', 'SNACK':'MERIENDA'
  });
  Object.assign(dictionaries.es, mealWords.es);
  // Individual words and generated meal phrases translate from English only.
  Object.assign(mealWords.es, {
    'Vegan':'Vegano', 'vegan':'vegano',
    'Oat':'Avena', 'oat':'avena',
    'Oats':'Avena', 'oats':'avena'
  });
  Object.assign(dictionaries.es, mealWords.es);
  // English is the durable source for all meal suggestion translations.
  const additionalSuggestionNames = ["Broccoli", "Spinach", "Lentils", "Potatoes", "Salmon", "Tofu", "Chicken breast", "Chicken thigh", "Chicken drumstick", "Chicken tenderloin", "Turkey breast", "Lean beef", "Tuna", "Shrimp", "Cod", "Sardines", "Greek yogurt", "Cottage cheese", "Tempeh", "Chickpeas", "Black beans", "Kidney beans", "Edamame", "Brown rice", "Oats", "Sweet potatoes", "Quinoa", "Couscous", "Pasta", "Whole wheat bread", "Corn tortillas", "Barley", "Carrots", "Bell peppers", "Zucchini", "Tomatoes", "Cucumber", "Cabbage", "Green beans", "Mushrooms", "Banana", "Apple", "Mango", "Pineapple", "Strawberries", "Blueberries", "Orange", "Grapes", "Peanut butter", "Avocado", "Almonds", "Walnuts", "Tahini", "Pumpkin seeds", "Olive oil", "Turkey", "Pork", "Chicken wings", "Ground turkey", "Ground beef", "Steak", "Pork tenderloin", "Tilapia", "Trout", "Mackerel", "Anchovies", "Scallops", "Mussels", "Crab", "Lobster", "Clams", "Octopus", "Squid", "Duck", "Lamb", "Turkey sausage", "Chicken sausage", "Turkey bacon", "Egg whites", "Whole milk", "Skim milk", "Soy milk", "Almond milk", "Oat milk", "Cheddar cheese", "Mozzarella", "Feta cheese", "Ricotta", "Parmesan", "Blackberries", "Raspberries", "Peaches", "Pears", "Cherries", "Kiwi", "Watermelon", "Cantaloupe", "Papaya", "Dates", "Figs"];
  const suggestionSpanish = {"Yogurt": "Yogur", "Turkey breast": "Pechuga de pavo", "Greek yogurt": "Yogur griego", "Cod": "Bacalao", "Olive oil": "Aceite de oliva", "Pineapple": "Piña", "Chickpeas": "Garbanzos", "Cantaloupe": "Melón cantalupo", "Whole milk": "Leche entera", "Sardines": "Sardinas", "Anchovies": "Anchoas", "Lamb": "Cordero", "Spinach": "Espinacas", "Oats": "Avena", "Bell peppers": "Pimientos", "Brown rice": "Arroz integral", "Chicken breast": "Pechuga de pollo", "Corn tortillas": "Tortillas de maíz", "Potato": "Patata", "Ground turkey": "Pavo molido", "Whole wheat bread": "Pan integral", "Watermelon": "Sandía", "Pork tenderloin": "Solomillo de cerdo", "Steak": "Bistec", "Cucumber": "Pepino", "Feta cheese": "Queso feta", "Almonds": "Almendras", "Papaya": "Papaya", "Egg whites": "Claras de huevo", "Pasta": "Pasta", "Raspberries": "Frambuesas", "Tempeh": "Tempeh", "Peanut butter": "Mantequilla de cacahuete", "Quinoa": "Quinoa", "Pork": "Cerdo", "Shrimp": "Camarones", "Pumpkin seeds": "Semillas de calabaza", "Zucchini": "Calabacín", "Soy milk": "Leche de soja", "Orange": "Naranja", "Chicken wings": "Alitas de pollo", "Ricotta": "Ricota", "Blueberries": "Arándanos", "Scallops": "Vieiras", "Mussels": "Mejillones", "Mozzarella": "Mozzarella", "Tofu": "Tofu", "Chicken drumstick": "Pierna de pollo", "Lentils": "Lentejas", "Blackberries": "Moras", "Green beans": "Judías verdes", "Banana": "Plátano", "Kidney beans": "Alubias rojas", "Kiwi": "Kiwi", "Cottage cheese": "Requesón", "Oat milk": "Leche de avena", "Chicken sausage": "Salchicha de pollo", "Mackerel": "Caballa", "Squid": "Calamar", "Lobster": "Langosta", "Cabbage": "Repollo", "Dates": "Dátiles", "Potatoes": "Patatas", "Pears": "Peras", "Figs": "Higos", "Chicken thigh": "Muslo de pollo", "Clams": "Almejas", "Avocado": "Aguacate", "Tahini": "Tahini", "Salmon": "Salmón", "Peaches": "Melocotones", "Edamame": "Edamame", "Black beans": "Frijoles negros", "Couscous": "Cuscús", "Trout": "Trucha", "Turkey sausage": "Salchicha de pavo", "Strawberries": "Fresas", "Walnuts": "Nueces", "Tilapia": "Tilapia", "Fish": "Pescado", "Parmesan": "Parmesano", "Carrots": "Zanahorias", "Apple": "Manzana", "Turkey": "Pavo", "Broccoli": "Brócoli", "Skim milk": "Leche desnatada", "Ground beef": "Carne molida de res", "Tuna": "Atún", "Lean beef": "Ternera magra", "Duck": "Pato", "Almond milk": "Leche de almendras", "Chicken tenderloin": "Solomillo de pollo", "Rice": "Arroz", "Chicken": "Pollo", "Mango": "Mango", "Octopus": "Pulpo", "Beans": "Frijoles", "Cherries": "Cerezas", "Tomatoes": "Tomates", "Grapes": "Uvas", "Turkey bacon": "Tocino de pavo", "Crab": "Cangrejo", "Barley": "Cebada", "Mushrooms": "Champiñones", "Sweet potatoes": "Batatas dulces", "Beef": "Ternera", "Cheddar cheese": "Queso cheddar"};
  Object.assign(mealWords.es, {"Bowl": "Tazón", "Breast": "Pechuga", "Broccoli": "Brócoli", "Spinach": "Espinacas", "Lentil": "Lenteja", "Lentils": "Lentejas", "Meal": "Comida", "Potatoes": "Patatas", "Plate": "Plato", "Nut butter": "Crema de frutos secos", "Egg": "Huevo", "Eggs": "Huevos", "Fruit": "Fruta", "Chicken": "Pollo", "Salmon": "Salmón", "Rice": "Arroz", "Tofu": "Tofu", "Chicken breast": "Pechuga de pollo", "Chicken thigh": "Muslo de pollo", "Chicken drumstick": "Pierna de pollo", "Chicken tenderloin": "Solomillo de pollo", "Turkey breast": "Pechuga de pavo", "Lean beef": "Ternera magra", "Beef": "Ternera", "Tuna": "Atún", "Shrimp": "Camarones", "Cod": "Bacalao", "Sardines": "Sardinas", "Greek yogurt": "Yogur griego", "Cottage cheese": "Requesón", "Tempeh": "Tempeh", "Chickpeas": "Garbanzos", "Black beans": "Frijoles negros", "Kidney beans": "Alubias rojas", "Edamame": "Edamame", "Brown rice": "Arroz integral", "Oats": "Avena", "Sweet potatoes": "Batatas dulces", "Quinoa": "Quinoa", "Couscous": "Cuscús", "Pasta": "Pasta", "Whole wheat bread": "Pan integral", "Corn tortillas": "Tortillas de maíz", "Barley": "Cebada", "Carrots": "Zanahorias", "Bell peppers": "Pimientos", "Zucchini": "Calabacín", "Tomatoes": "Tomates", "Cucumber": "Pepino", "Cabbage": "Repollo", "Green beans": "Judías verdes", "Mushrooms": "Champiñones", "Banana": "Plátano", "Apple": "Manzana", "Mango": "Mango", "Pineapple": "Piña", "Strawberries": "Fresas", "Blueberries": "Arándanos", "Orange": "Naranja", "Grapes": "Uvas", "Peanut butter": "Mantequilla de cacahuete", "Avocado": "Aguacate", "Almonds": "Almendras", "Walnuts": "Nueces", "Tahini": "Tahini", "Pumpkin seeds": "Semillas de calabaza", "Olive oil": "Aceite de oliva"}, suggestionSpanish);
  Object.assign(dictionaries.es, mealWords.es);
  const saved = localStorage.getItem('zstandard_language') || 'en';
  const language = ['en', 'es', 'fr', 'pt', 'de'].includes(saved) ? saved : 'en';
  const root = document.querySelector('header .nav') || document.querySelector('header');
  if (!root) return;
  const holder = document.createElement('div'); holder.className = 'language-picker';
  const label = document.createElement('label'); label.htmlFor = 'siteLanguage'; label.textContent = 'Language';
  const select = document.createElement('select'); select.id = 'siteLanguage'; select.setAttribute('aria-label', 'Website language');
  for (const [code, name] of [['en','English'], ['es','Español'], ['fr','Français'], ['pt','Português'], ['de','Deutsch']]) {
    const option = document.createElement('option'); option.value = code; option.textContent = name; select.append(option);
  }
  select.value = language; holder.append(label, select); root.append(holder);
  const originalText = new WeakMap(), lastRendered = new WeakMap(), originalAttrs = new WeakMap(), lastAttrs = new WeakMap();
  const spanishPatterns = [
    [/^Weeks (\d+)–(\d+)$/,'Semanas $1–$2'],
    [/^(\d+) weeks$/,'$1 semanas'],[/^(\d+) days\/week$/,'$1 días/semana'],
    [/^(\d+) kcal\/day$/,'$1 kcal/día'],
    [/^Illustrative weight: (.+)$/,'Peso orientativo: $1'],
    [/^Estimated target weight: (.+) at (.+)% body fat\..*$/,'Peso objetivo estimado: $1 con $2% de grasa corporal. Se supone una masa magra constante; los resultados reales pueden variar.'],
    [/^Start with (\d+) manageable sessions per week\. Practice technique and leave recovery time\.$/,'Empieza con $1 sesiones semanales manejables. Practica la técnica y reserva tiempo para recuperarte.'],
    [/^If recovery is good, gradually add sets or repetitions across your (\d+) sessions\. Do not increase everything at once\.$/,'Si te recuperas bien, añade gradualmente series o repeticiones en tus $1 sesiones. No aumentes todo a la vez.'],
    [/^Keep (\d+) sessions consistent; add load or repetitions gradually, and reduce volume if fatigue accumulates\.$/,'Mantén $1 sesiones constantes; aumenta peso o repeticiones gradualmente y reduce el volumen si acumulas fatiga.'],
    [/^Foundation: weeks (\d+)–(\d+)$/,'Fundamentos: semanas $1–$2'],
    [/^Build consistency: weeks (\d+)–(\d+)$/,'Crear constancia: semanas $1–$2'],
    [/^Progress and adapt: weeks (\d+)–(\d+)$/,'Progresar y adaptarse: semanas $1–$2'],
    [/^Review and transition: weeks (\d+)–(\d+)$/,'Revisar y pasar a la siguiente etapa: semanas $1–$2'],
    [/^(.+): (\d+) (kg|lb) · (good|okay|low) · (.*)$/,'$1: $2 $3 · $4 · $5']
  ];
  // Translate catalog identifiers only in visible text, never in stored IDs or food calculations.
  const recipeTerms = {
    es: {' with ':' con ',' and ':' y ',' & ':' y ',' Plate':' Plato',' Bowl':' Bol',' Breakfast':' Desayuno',' Snack':' Tentempié',' Meal':' Comida','Greek Yogurt':'Yogur griego','Oat Bowl':'Bol de avena','Oat':'Avena','ABS · ':'ABDOMINALES · ',' sets × ':' series × ',' Completed':' Completado', 'Day ':'Día ', 'Sessions completed':'Sesiones completadas', 'Can\'t do this · swap':'No puedo hacerlo · cambiar', 'What\'s this? ▶':'¿Qué es esto? ▶'},
    fr: {' with ':' avec ',' and ':' et ',' & ':' et ',' Plate':' Assiette',' Bowl':' Bol',' Breakfast':' Petit-déjeuner',' Snack':' Collation',' Meal':' Repas','ABS · ':'ABDOMINAUX · ',' sets × ':' séries × ',' Completed':' Terminé','Day ':'Jour ','Sessions completed':'Séances terminées', 'Can\'t do this · swap':'Impossible · remplacer','What\'s this? ▶':'Qu’est-ce que c’est ? ▶'},
    pt: {' with ':' com ',' and ':' e ',' & ':' e ',' Plate':' Prato',' Bowl':' Tigela',' Breakfast':' Café da manhã',' Snack':' Lanche',' Meal':' Refeição','ABS · ':'ABDÔMEN · ',' sets × ':' séries × ',' Completed':' Concluído','Day ':'Dia ','Sessions completed':'Sessões concluídas','Can\'t do this · swap':'Não consigo · trocar','What\'s this? ▶':'O que é isto? ▶'},
    de: {' with ':' mit ',' and ':' und ',' & ':' und ',' Plate':' Teller',' Bowl':' Schüssel',' Breakfast':' Frühstück',' Snack':' Snack',' Meal':' Mahlzeit','ABS · ':'BAUCH · ',' sets × ':' Sätze × ',' Completed':' Abgeschlossen','Day ':'Tag ','Sessions completed':'Abgeschlossene Einheiten','Can\'t do this · swap':'Nicht möglich · tauschen','What\'s this? ▶':'Was ist das? ▶'}
  };
  // Workout-specific translations are owned by this single language controller.
  Object.assign(dictionaries.es, {
  "Workout program builder": "Planificador de entrenamiento",
  "Program settings": "Configuración del programa",
  "Where are you training?": "¿Dónde entrenas?",
  "Experience": "Experiencia",
  "Goal": "Objetivo",
  "Days per week": "Días por semana",
  "Workout split": "División del entrenamiento",
  "Gym": "Gimnasio",
  "At home": "En casa",
  "Beginner": "Principiante",
  "Intermediate": "Intermedio",
  "Advanced": "Avanzado",
  "Cutting": "Definición",
  "Maintenance": "Mantenimiento",
  "Bulking": "Volumen",
  "Recommended": "Recomendado",
  "Home training setup": "Configuración de entrenamiento en casa",
  "Home workout type": "Tipo de entrenamiento en casa",
  "Bodyweight only": "Solo peso corporal",
  "Use my equipment": "Usar mi equipo",
  "Dumbbells": "Mancuernas",
  "Resistance bands": "Bandas elásticas",
  "Kettlebell": "Pesa rusa",
  "Bench": "Banco",
  "Pull-up bar": "Barra de dominadas",
  "Generate program": "Generar programa",
  "Reset exercise dislikes": "Restablecer ejercicios descartados",
  "Home": "Inicio",
  "Calculator": "Calculadora",
  "Food tracker": "Registro de alimentos",
  "Meal planner": "Planificador de comidas",
  "Workouts": "Entrenamientos",
  "Body fat": "Grasa corporal",
  "Goal timeline": "Plan de objetivos",
  "TRAIN SMARTER · EAT BETTER": "ENTRENA MEJOR · ALIMÉNTATE MEJOR",
  "Choose your training level, goal, days, and split. Swap movements that do not work for you and see exercise demonstrations.": "Elige tu nivel, objetivo, días y rutina. Cambia los movimientos que no te sirvan y consulta demostraciones de los ejercicios.",
  "Select bodyweight only, or check the equipment you have. Your workout and exercise swaps will use these options.": "Selecciona solo peso corporal o marca el equipo que tienes. Tu rutina y las alternativas usarán estas opciones.",
  "Exercise videos open an external YouTube results page, so you can choose a suitable demonstration. Take recovery days as needed, especially with 6–7 training days.": "Los vídeos abren resultados de YouTube para que elijas una demostración adecuada. Descansa cuando sea necesario, especialmente si entrenas de 6 a 7 días.",
  "Completed": "Completado",
  "Sessions completed": "Sesiones completadas",
  "sets": "series",
  "Can't do this · swap": "No puedo hacerlo · cambiar",
  "What's this? ▶": "¿Qué es esto? ▶",
  "Use a controlled range of motion, keep good posture, and start with a manageable load.": "Realiza movimientos controlados, mantén una buena postura y empieza con una carga manejable.",
  "Push": "Empuje",
  "Pull": "Tirón",
  "Legs": "Piernas",
  "Core": "Zona abdominal",
  "Upper": "Tren superior",
  "Lower": "Tren inferior",
  "Full Body": "Cuerpo completo",
  "Push / Pull / Legs": "Empuje / Tirón / Piernas",
  "Body-Part Split": "Rutina por grupos musculares",
  "Upper / Lower": "Tren superior / Tren inferior",
  "Band Biceps Curl": "Curl de bíceps con banda",
  "Band Chest Fly": "Aperturas de pecho con banda",
  "Band Chest Press": "Press de pecho con banda",
  "Band Crunch": "Abdominales con banda",
  "Band Face Pull": "Tirón a la cara con banda",
  "Band Hammer Curl": "Curl martillo con banda",
  "Band Hamstring Curl": "Curl femoral con banda",
  "Band Lat Pulldown": "Jalón al pecho con banda",
  "Band Lateral Raise": "Elevación lateral con banda",
  "Band Row": "Remo con banda",
  "Band Seated Row": "Remo sentado con banda",
  "Band Shoulder Press": "Press de hombros con banda",
  "Band Squat": "Sentadilla con banda",
  "Band Triceps Extension": "Extensión de tríceps con banda",
  "Barbell Squat": "Sentadilla con barra",
  "Bodyweight Squat": "Sentadilla con peso corporal",
  "Cable Crunch": "Abdominales en polea",
  "Cable Lateral Raise": "Elevación lateral en polea",
  "Chest Fly Machine": "Aperturas de pecho en máquina",
  "Close-Grip Push-Ups": "Flexiones con agarre cerrado",
  "Dumbbell Bent-Over Row": "Remo inclinado con mancuernas",
  "Dumbbell Calf Raise": "Elevación de gemelos con mancuernas",
  "Dumbbell Chest Fly": "Aperturas de pecho con mancuernas",
  "Dumbbell Floor Press": "Press de pecho en suelo con mancuernas",
  "Dumbbell Glute Bridge": "Puente de glúteos con mancuerna",
  "Dumbbell Lateral Raise": "Elevación lateral con mancuernas",
  "Dumbbell Lunge": "Zancadas con mancuernas",
  "Dumbbell Reverse Fly": "Aperturas inversas con mancuernas",
  "Dumbbell Romanian Deadlift": "Peso muerto rumano con mancuernas",
  "Dumbbell Step-Up": "Subida al banco con mancuernas",
  "Face Pull": "Tirón a la cara",
  "Glute Bridge": "Puente de glúteos",
  "Hollow Hold": "Posición hueca isométrica",
  "Incline Dumbbell Press": "Press inclinado con mancuernas",
  "Incline Machine Press": "Press inclinado en máquina",
  "Incline Push-Ups": "Flexiones inclinadas",
  "Isometric Towel Curl": "Curl isométrico con toalla",
  "Kettlebell Calf Raise": "Elevación de gemelos con pesa rusa",
  "Kettlebell Deadlift": "Peso muerto con pesa rusa",
  "Kettlebell Goblet Squat": "Sentadilla goblet con pesa rusa",
  "Leg Curl Machine": "Curl femoral en máquina",
  "Leg Extension": "Extensión de piernas",
  "Machine Calf Raise": "Elevación de gemelos en máquina",
  "One-Arm Dumbbell Row": "Remo a una mano con mancuerna",
  "Overhead Dumbbell Extension": "Extensión de tríceps sobre la cabeza con mancuerna",
  "Pike Push-Ups": "Flexiones en pica",
  "Prone Lat Pull": "Jalón dorsal boca abajo",
  "Prone W Raise": "Elevación en W boca abajo",
  "Prone Y Raise": "Elevación en Y boca abajo",
  "Pull-Up": "Dominada",
  "Reverse Lunge": "Zancada hacia atrás",
  "Reverse Snow Angel": "Ángel de nieve inverso",
  "Rope Hammer Curl": "Curl martillo con cuerda",
  "Self-Resisted Curl": "Curl con resistencia propia",
  "Single-Leg Hip Hinge": "Bisagra de cadera a una pierna",
  "Standing Calf Raise": "Elevación de gemelos de pie",
  "Wall Sit": "Sentadilla isométrica en pared",
  "Wall Slides": "Deslizamientos en pared",
  "Wide Push-Ups": "Flexiones con agarre amplio",
  "Overhead Press": "Press militar",
  "Goblet Squat": "Sentadilla goblet",
  "Plank": "Plancha",
  "Machine Chest Press": "Press de pecho en máquina",
  "Seated Cable Row": "Remo sentado en polea",
  "Hammer Curl": "Curl martillo",
  "Romanian Deadlift": "Peso muerto rumano",
  "Dead Bug": "Bicho muerto",
  "Seated Dumbbell Press": "Press de hombros sentado con mancuernas",
  "Assisted Pull-Up": "Dominadas asistidas",
  "Leg Press": "Prensa de piernas",
  "Bird Dog": "Extensión contralateral",
  "Dumbbell Curl": "Curl de bíceps con mancuernas",
  "Push-Ups": "Flexiones",
  "Cable Curl": "Curl de bíceps en polea",
  "Triceps Pushdown": "Extensión de tríceps en polea",
  "Step-Up": "Subida al banco",
  "Chest-Supported Row": "Remo con pecho apoyado",
  "Lat Pulldown": "Jalón al pecho",
  "Barbell Bench Press": "Press de banca con barra",
  "1 day": "1 día",
  "2 days": "2 días",
  "3 days": "3 días",
  "4 days": "4 días",
  "5 days": "5 días",
  "6 days": "6 días",
  "7 days": "7 días",
  "Press": "Press de fuerza",
  "Curl": "Flexión de bíceps",
  "Incline Barbell Bench Press": "Press de banca inclinado con barra",
  "Decline Push-Ups": "Flexiones declinadas",
  "Dumbbell Bench Press": "Press de banca con mancuernas",
  "Arnold Press": "Press Arnold",
  "Front Raise": "Elevación frontal",
  "Dumbbell Triceps Kickback": "Patada de tríceps con mancuerna",
  "Overhead Cable Triceps Extension": "Extensión de tríceps en polea sobre la cabeza",
  "Neutral-Grip Lat Pulldown": "Jalón al pecho con agarre neutro",
  "Wide-Grip Lat Pulldown": "Jalón al pecho con agarre amplio",
  "Inverted Row": "Remo invertido",
  "Renegade Row": "Remo renegado",
  "Concentration Curl": "Curl de concentración",
  "Incline Dumbbell Curl": "Curl inclinado con mancuernas",
  "Preacher Curl": "Curl predicador",
  "Reverse Curl": "Curl inverso",
  "Front Squat": "Sentadilla frontal",
  "Sumo Squat": "Sentadilla sumo",
  "Bulgarian Split Squat": "Sentadilla búlgara",
  "Hack Squat": "Sentadilla hack",
  "Sumo Deadlift": "Peso muerto sumo",
  "Good Morning": "Buenos días con barra",
  "Nordic Hamstring Curl": "Curl nórdico de isquiotibiales",
  "Single-Leg Glute Bridge": "Puente de glúteos a una pierna",
  "Seated Calf Raise": "Elevación de gemelos sentado",
  "Single-Leg Calf Raise": "Elevación de gemelos a una pierna",
  "Side Plank": "Plancha lateral",
  "Reverse Crunch": "Abdominal inverso",
  "Bicycle Crunch": "Abdominal bicicleta",
  "Mountain Climbers": "Escaladores",
  "Leg Raises": "Elevaciones de piernas",
  "Flutter Kicks": "Patadas alternas",
  "Heel Taps": "Toques de talón",
  "Bear Plank": "Plancha de oso",
  "Pallof Press": "Press Pallof",
  "Russian Twist": "Giro ruso",
  "Farmer Carry": "Paseo del granjero",
  "Dumbbell Pullover": "Pulóver con mancuerna",
  "Cable Row": "Remo en polea",
  "Straight-Arm Pulldown": "Jalón con brazos rectos"
});
  // Use fully Spanish exercise names, without untranslated "Press" or "Curl".
  const exerciseSpanish = {
    'Barbell Bench Press':'Empuje de pecho en banco con barra',
    'Overhead Press':'Empuje de hombros sobre la cabeza',
    'Band Chest Press':'Empuje de pecho con banda elástica',
    'Machine Chest Press':'Empuje de pecho en máquina',
    'Seated Dumbbell Press':'Empuje de hombros sentado con mancuernas',
    'Dumbbell Floor Press':'Empuje de pecho en el suelo con mancuernas',
    'Incline Dumbbell Press':'Empuje de pecho inclinado con mancuernas',
    'Incline Machine Press':'Empuje de pecho inclinado en máquina',
    'Band Shoulder Press':'Empuje de hombros con banda elástica',
    'Leg Press':'Prensa de piernas',
    'Dumbbell Bench Press':'Empuje de pecho en banco con mancuernas',
    'Incline Barbell Bench Press':'Empuje de pecho inclinado con barra',
    'Arnold Press':'Empuje Arnold de hombros',
    'Pallof Press':'Empuje Pallof antirotación',
    'Band Biceps Curl':'Flexión de bíceps con banda elástica',
    'Band Hammer Curl':'Flexión martillo con banda elástica',
    'Band Hamstring Curl':'Flexión de isquiotibiales con banda elástica',
    'Cable Curl':'Flexión de bíceps en polea',
    'Dumbbell Curl':'Flexión de bíceps con mancuernas',
    'Hammer Curl':'Flexión martillo',
    'Isometric Towel Curl':'Flexión isométrica de bíceps con toalla',
    'Leg Curl Machine':'Flexión de piernas en máquina',
    'Rope Hammer Curl':'Flexión martillo con cuerda',
    'Self-Resisted Curl':'Flexión de bíceps con resistencia propia',
    'Concentration Curl':'Flexión de concentración de bíceps',
    'Incline Dumbbell Curl':'Flexión inclinada de bíceps con mancuernas',
    'Preacher Curl':'Flexión de bíceps en banco predicador',
    'Reverse Curl':'Flexión inversa de bíceps',
    'Nordic Hamstring Curl':'Flexión nórdica de isquiotibiales',
    'Press':'Empuje',
    'Curl':'Flexión'
  };
  Object.assign(dictionaries.es, exerciseSpanish);
  // Catalog translation also uses these exact names inside generated labels.
  Object.assign(catalogLocales.es || {}, exerciseSpanish);
  // Translate the remaining squat terminology in all exercise labels.
  const squatSpanish = {
    'Goblet Squat':'Sentadilla con pesa frente al pecho',
    'Kettlebell Goblet Squat':'Sentadilla con pesa rusa frente al pecho',
    'Sumo Squat':'Sentadilla sumo',
    'Sumo Deadlift':'Peso muerto sumo',
    'Hack Squat':'Sentadilla en máquina hack',
    'Goblet':'con pesa frente al pecho',
    'Sumo':'sumo',
    'Hack':'en máquina hack'
  };
  Object.assign(dictionaries.es, squatSpanish);
  Object.assign(catalogLocales.es || {}, squatSpanish);
  // Goal timeline and check-in translations, including generated output.
  Object.assign(dictionaries.es, {
    'Extra training days do not guarantee faster body-composition change. Prioritize recovery and avoid treating all days as intense sessions.': 'Más días de entrenamiento no garantizan cambios más rápidos en la composición corporal. Prioriza la recuperación y evita tratar todos los días como sesiones intensas.',
    'This is a planning estimate, not a guaranteed timeline.': 'Esta es una estimación de planificación, no un plazo garantizado.',
    'Establish calorie and protein targets. Log meals consistently for 2 weeks.': 'Define objetivos de calorías y proteínas. Registra las comidas de forma constante durante dos semanas.',
    'Good': 'Bueno', 'Okay': 'Regular', 'Low': 'Bajo',
    'good': 'bueno', 'okay': 'regular', 'low': 'bajo',
    'Define': 'Define', 'define': 'define',
    'No check-ins saved yet.': 'Todavía no hay seguimientos guardados.',
    'Check-in saved in this browser.': 'Seguimiento guardado en este navegador.',
    'Check-ins cleared.': 'Seguimientos borrados.',
    'Enter a valid date and weight.': 'Introduce una fecha y un peso válidos.'
  });
  const catalogs = {};
  for (const code of ['es','fr','pt','de']) {
    catalogs[code] = Object.entries(catalogLocales[code] || {}).filter(([key,value]) => key !== value)
      .sort((a,b) => b[0].length - a[0].length);
  }
  function translateCatalogText(text, code) {
    const names = catalogs[code] || [];
    // Match complete food/exercise names inside generated labels, including recipe combinations.
    const matches = [];
    for (const [english,localized] of names) {
      const escaped = english.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      const re = new RegExp('(^|[^\\p{L}])(' + escaped + ')(?=$|[^\\p{L}])','giu');
      let m;
      while ((m = re.exec(text))) {
        const start = m.index + m[1].length, end = start + m[2].length;
        if (!matches.some(x => start < x.end && end > x.start)) matches.push({start,end,localized});
        if (!m[0].length) re.lastIndex++;
      }
    }
    matches.sort((a,b) => b.start - a.start);
    for (const m of matches) text = text.slice(0,m.start) + m.localized + text.slice(m.end);
    for (const [english,localized] of Object.entries(recipeTerms[code] || {})) {
      text = text.split(english).join(localized);
    }
    return text;
  }
  function convert(input, code) {
    if (code === 'en') return input;
    const dict = dictionaries[code] || {};
    const trimmed = input.trim();
    if (!trimmed) return input;
    let replacement = dict[trimmed];
    if (replacement === undefined && document.body.dataset.page === 'meals') {
      // Replace whole English terms even when part of a generated phrase.
      const terms = Object.entries(mealWords[code] || {}).sort((a,b) => b[0].length - a[0].length);
      if (terms.length) {
        const escaped = terms.map(([t]) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        const re = new RegExp('(?<![\\p{L}])(?:' + escaped.join('|') + ')(?![\\p{L}])', 'giu');
        const candidate = trimmed.replace(re, match => dict[match] || terms.find(([k]) => k.toLowerCase() === match.toLowerCase())?.[1] || match);
        if (candidate !== trimmed) replacement = candidate;
      }
    }
    if (replacement === undefined && code === 'es') {
      for (const [pattern, value] of spanishPatterns) {
        if (pattern.test(trimmed)) { replacement = trimmed.replace(pattern, value); break; }
      }
    }
    if (replacement === undefined && code === 'es') {
      let adapted = trimmed;
      adapted = adapted.replace(/^(BREAKFAST|LUNCH|DINNER|SNACK) · /, m => ({'BREAKFAST · ':'DESAYUNO · ','LUNCH · ':'ALMUERZO · ','DINNER · ':'CENA · ','SNACK · ':'MERIENDA · '})[m] || m);
      adapted = adapted.replace(/^Build meal (\d+) around:$/, 'Crear comida $1 con:');
      adapted = adapted.replace(/\b(Daily goal|Planned calories|Remaining)\b/g, m => dictionaries.es[m] || m);
      if (adapted !== trimmed) replacement = translateCatalogText(adapted, code);
    }
      if (replacement === undefined && code === 'es') {
        const day = trimmed.match(/^Day (\d+) · (.+)$/);
        if (day) replacement = 'Día ' + day[1] + ' · ' + (dict[day[2]] || day[2]);
        const heading = trimmed.match(/^(Push|Pull|Legs|Core|ABS) · (.+)$/);
        if (heading) replacement = (dict[heading[1]] || heading[1]) + ' · ' + (dict[heading[2]] || heading[2]);
      }
    if (replacement === undefined && code === 'es' && document.body.dataset.page === 'goals') {
      const warning = 'Extra training days do not guarantee faster body-composition change. Prioritize recovery and avoid treating all days as intense sessions.';
      const estimate = 'This is a planning estimate, not a guaranteed timeline.';
      if (trimmed.includes(warning) || trimmed.includes(estimate)) {
        replacement = trimmed.replace(warning, dictionaries.es[warning]).replace(estimate, dictionaries.es[estimate]);
      }
    }
    if (replacement === undefined && code === 'es' && document.body.dataset.page === 'goals') {
      const history = trimmed.match(/^(\d{4}-\d{2}-\d{2}:\s*[-\d.]+\s*(?:kg|lb)\s*·\s*)(good|okay|low)(\s*·[\s\S]*)$/i);
      if (history) replacement = history[1] + dictionaries.es[history[2].toLowerCase()] + history[3];
    }
    if (replacement === undefined && /[A-Za-z]/.test(trimmed)) {
      const candidate = translateCatalogText(trimmed, code);
      if (candidate !== trimmed) replacement = candidate;
    }
    if (replacement === undefined) return input;
    return input.replace(trimmed, replacement);
  }
  // Recover the English source when new dynamic nodes arrive already localized.
  const englishKeys = new Set(Object.values(dictionaries).flatMap(dict => Object.keys(dict)));
  const reverseLabels = new Map();
  for (const dict of Object.values(dictionaries)) {
    for (const [english, localized] of Object.entries(dict)) {
      if (english !== localized && !englishKeys.has(localized) && !reverseLabels.has(localized)) {
        reverseLabels.set(localized, english);
      }
    }
  }
  function englishSource(value) {
    const trimmed = value.trim();
    return reverseLabels.has(trimmed) ? value.replace(trimmed, reverseLabels.get(trimmed)) : value;
  }
  const foodSuggestions = document.getElementById('meal-food-suggestions');
  // Suggestions have a separate canonical value so changing languages never
  // translates a label that was already translated.
  const suggestionEnglish = new WeakMap();
  if (foodSuggestions) {
    for (const word of ['Chicken', 'Salmon', 'Rice', 'Tofu', ...additionalSuggestionNames]) {
      if (![...foodSuggestions.options].some(option => option.value === word)) {
        const option = document.createElement('option');
        option.value = word;
        foodSuggestions.append(option);
      }
    }
  }
  // Before the meal planner reads the field, convert a translated suggestion
  // to its canonical English name. The UI returns to the selected locale after.
  document.getElementById('generateMeals')?.addEventListener('click', () => {
    const inputs = [...document.querySelectorAll('input[list="meal-food-suggestions"]')];
    for (const input of inputs) {
      const translated = input.value;
      const option = [...(foodSuggestions?.options || [])].find(o => o.value === translated);
      if (!option) continue;
      const english = suggestionEnglish.get(option);
      if (english) input.value = english;
    }
    setTimeout(() => translateSuggestions(select.value), 0);
  }, {capture:true});
  function translateSuggestions(code) {
    if (!foodSuggestions) return;
    for (const option of foodSuggestions.options) {
      if (!suggestionEnglish.has(option)) suggestionEnglish.set(option, option.value);
      const english = suggestionEnglish.get(option);
      option.value = (mealWords[code] || {})[english] || english;
    }
    // A selected suggestion is user-facing too; leave other typed input untouched.
    for (const input of document.querySelectorAll('input[list="meal-food-suggestions"]')) {
      const value = input.value.trim();
      const english = ['en','es','fr','pt','de'].flatMap(c =>
        [...foodSuggestions.options].map(o => [suggestionEnglish.get(o), (mealWords[c] || {})[suggestionEnglish.get(o)] || suggestionEnglish.get(o)]))
        .find(([, translated]) => translated === value)?.[0] ||
        [...foodSuggestions.options].map(o => suggestionEnglish.get(o)).find(v => v === value);
      if (english) input.value = (mealWords[code] || {})[english] || english;
    }
  }
  let translating = false;
  function translate() {
    if (translating) return;
    translating = true;
    const code = select.value;
    document.documentElement.lang = code;
    label.textContent = ({es:'Idioma',fr:'Langue',pt:'Idioma',de:'Sprache'})[code] || 'Language';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (node.parentElement?.closest('script,style,textarea,.language-picker,[contenteditable="true"]')) continue;
      if (!originalText.has(node) || (lastRendered.has(node) && node.textContent !== lastRendered.get(node))) {
        originalText.set(node, englishSource(node.textContent));
      }
      const translated = convert(originalText.get(node), code);
      if (node.textContent !== translated) node.textContent = translated;
      lastRendered.set(node, translated);
    }
    for (const element of document.querySelectorAll('[placeholder],[aria-label],[title]')) {
      if (element.closest('.language-picker')) continue;
      if (!originalAttrs.has(element)) originalAttrs.set(element, {});
      const originals = originalAttrs.get(element);
      if (!lastAttrs.has(element)) lastAttrs.set(element, {});
      const rendered = lastAttrs.get(element);
      for (const attr of ['placeholder','aria-label','title']) {
        if (!element.hasAttribute(attr)) continue;
        const current = element.getAttribute(attr);
        if (!(attr in originals) || (attr in rendered && current !== rendered[attr])) originals[attr] = englishSource(current);
        const value = convert(originals[attr], code);
        if (current !== value) element.setAttribute(attr, value);
        rendered[attr] = value;
      }
    }
    translateSuggestions(code);
    translating = false;
  }
  select.addEventListener('change', () => { localStorage.setItem('zstandard_language', select.value); translate(); });
  translate();
  let queued = false;
  const observer = new MutationObserver(() => {
    if (translating || queued) return;
    queued = true;
    queueMicrotask(() => { queued = false; translate(); });
  });
  observer.observe(document.querySelector('main') || document.body, { childList:true, subtree:true, characterData:true });
})();

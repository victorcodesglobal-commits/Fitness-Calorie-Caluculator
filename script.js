// Wait for DOM content to finish loading safely
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Core DOM Elements Selection
    const calcForm = document.getElementById('calcForm');
    const resultsCard = document.getElementById('resultsCard');
    const totalCaloriesDisplay = document.getElementById('totalCalories');
    const proteinDisplay = document.getElementById('proteinGrams');
    const carbsDisplay = document.getElementById('carbsGrams');
    const fatsDisplay = document.getElementById('fatsGrams');

    // 2. Form Submission Event Listener
    calcForm.addEventListener('submit', (event) => {
        // Prevent default browser page-reload behavior
        event.preventDefault();

        // 3. Extract Values from Inputs
        const weightKg = parseFloat(document.getElementById('weight').value);
        const activityMultiplier = parseFloat(document.getElementById('activity').value);

        // Convert weight to lbs for conventional baseline fitness math equations
        // Formula: 1 kg = 2.20462 lbs
        const weightLbs = weightKg * 2.20462;

        // 4. Run the Calculations
        // Baseline maintenance calories calculation
        const maintenanceCalories = weightLbs * activityMultiplier;
        
        // Add exact clean +500 kcal bulking surplus
        const targetCalories = Math.round(maintenanceCalories + 500);

        // Macro targets calculation based on nutritional guidelines:
        // - Protein: 1 gram per pound of total body weight
        const proteinTargetGrams = Math.round(weightLbs);
        const proteinCalories = proteinTargetGrams * 4; // 1g protein = 4 kcal

        // - Fats: 25% of overall caloric intake allocated to healthy fats
        const fatCaloriesTarget = targetCalories * 0.25;
        const fatTargetGrams = Math.round(fatCaloriesTarget / 9); // 1g fat = 9 kcal

        // - Carbs: Remaining remaining caloric balance dedicated to carbs
        const remainingCarbCalories = targetCalories - (proteinCalories + fatCaloriesTarget);
        const carbTargetGrams = Math.round(remainingCarbCalories / 4); // 1g carb = 4 kcal

        // 5. Update UI Text Fields Intelligently
        totalCaloriesDisplay.innerText = `${targetCalories.toLocaleString()} kcal`;
        proteinDisplay.innerText = `${proteinTargetGrams}g`;
        carbsDisplay.innerText = `${carbTargetGrams}g`;
        fatsDisplay.innerText = `${fatTargetGrams}g`;

        // 6. Reveal the Hidden Results Interface Block
        resultsCard.classList.remove('hidden');
    });
});
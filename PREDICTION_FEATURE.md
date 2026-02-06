# Diabetes Risk Prediction Feature

## 🎯 What's New

Raymond's Diabetes Dashboard now includes an intelligent risk prediction algorithm that calculates diabetes risk based on symptoms and health data!

## 🔍 How It Works

### Risk Scoring System (100 points max)

#### 1. Symptoms (40 points max)
- **Increased thirst**: 8 points
- **Frequent urination**: 8 points  
- **Blurred vision**: 7 points
- **Slow healing wounds**: 7 points
- **Fatigue**: 6 points
- **Unexplained weight loss**: 6 points
- **Tingling in hands/feet**: 6 points
- **Dry mouth**: 5 points

#### 2. Glucose Levels (30 points max)
- **Fasting Glucose**:
  - ≥126 mg/dL: 30 points (Diabetes range)
  - 100-125 mg/dL: 20 points (Prediabetes)
  - 90-99 mg/dL: 5 points (Borderline)

- **HbA1c**:
  - ≥6.5%: 30 points (Diabetes range)
  - 5.7-6.4%: 20 points (Prediabetes)

- **Random Glucose**:
  - ≥200 mg/dL: 25 points (Diabetes range)
  - 140-199 mg/dL: 15 points (Elevated)

#### 3. Risk Factors (20 points max)
- **Family history**: 5 points
- **Overweight/Obese**: 5 points
- **Previous gestational diabetes**: 5 points
- **Sedentary lifestyle**: 4 points
- **High blood pressure**: 4 points
- **Age over 45**: 3 points

#### 4. Demographics (10 points max)
- **Age ≥45**: 5 points
- **BMI ≥30**: 5 points
- **BMI 25-29.9**: 3 points

#### 5. Lifestyle Factors
- **Negative factors** (+2 each): Poor diet, high stress, smoking, excessive alcohol, poor sleep
- **Positive factors** (-3): Regular exercise

## 📊 Risk Levels

### 🔴 HIGH RISK (60-100 points)
- **Action**: URGENT - See doctor immediately
- **Tests needed**: Fasting glucose, HbA1c, oral glucose tolerance test
- **Recommendation**: Immediate lifestyle changes and medical evaluation

### 🟡 MODERATE RISK (40-59 points)
- **Action**: IMPORTANT - Schedule doctor appointment within 1-2 weeks
- **Tests needed**: Fasting glucose and HbA1c screening
- **Recommendation**: Begin lifestyle modifications, get tested

### 🔵 LOW TO MODERATE RISK (20-39 points)
- **Action**: RECOMMENDED - Discuss at next regular check-up
- **Tests needed**: Consider screening at annual physical
- **Recommendation**: Preventive lifestyle changes

### 🟢 LOW RISK (0-19 points)
- **Action**: Continue healthy habits
- **Tests needed**: Regular annual screenings
- **Recommendation**: Maintain current healthy lifestyle

## 🎨 Visual Features

The prediction includes:
- ✅ **Color-coded risk level** (Red/Yellow/Blue/Green)
- ✅ **Risk score percentage** with progress bar
- ✅ **Contributing factors list** showing what increased risk
- ✅ **Personalized recommendations** based on risk level
- ✅ **Next steps checklist** with actionable items
- ✅ **Medical disclaimer** for safety

## 📝 How to Use

1. **Go to the Diagnosis tab**
2. **Fill in the form**:
   - Describe symptoms in the text area
   - Check all applicable symptoms
   - Enter glucose levels if known
   - Select risk factors
   - Add age and BMI if available
3. **Click "Analyze Symptoms"**
4. **View your personalized risk assessment**

## ⚠️ Important Notes

- This is an **educational tool**, NOT a medical diagnosis
- Always consult a healthcare provider for proper evaluation
- Emergency symptoms require immediate medical attention
- Results are based on established diabetes risk factors
- Only a doctor can diagnose diabetes through proper testing

## 🚀 Example Results

### High Risk Example:
```
Risk Level: HIGH RISK
Risk Score: 75/100 (75%)
Recommendation: URGENT - See doctor immediately

Contributing Factors:
- Symptom: increased thirst
- Symptom: frequent urination
- Fasting glucose: 135 mg/dL (Diabetes range)
- HbA1c: 7.2% (Diabetes range)
- Risk factor: family history
- BMI: 32 (Obese)
```

### Low Risk Example:
```
Risk Level: LOW RISK
Risk Score: 15/100 (15%)
Recommendation: Continue healthy habits

Contributing Factors:
- Positive: Regular exercise
- Age: 35 years (normal range)
```

## 🎯 Benefits

- **Immediate feedback** on diabetes risk
- **Evidence-based** scoring system
- **Actionable recommendations** for next steps
- **Educational** about diabetes risk factors
- **Safe and responsible** with medical disclaimers

---

**Remember**: This tool helps Raymond understand diabetes risk factors, but it's not a substitute for professional medical advice!
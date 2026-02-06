# Symptom Selection Validation

## 🔒 New Requirement

Patients must now select **at least 2 symptoms** from the Common Symptoms section before submitting the diagnosis form.

## ✨ Features Added

### 1. Required Field Indicator
- Red asterisk (*) next to "Common Symptoms" label
- Clear visual indication that this is a required field

### 2. Real-Time Counter
The form now shows a live counter that updates as you select symptoms:

- **0 symptoms**: 
  ```
  ℹ️ No symptoms selected yet
  (Gray background)
  ```

- **1 symptom**: 
  ```
  ⚠️ 1 symptom selected - Please select at least 1 more
  (Yellow background - warning)
  ```

- **2+ symptoms**: 
  ```
  ✅ 2 symptoms selected - Ready for assessment
  (Green background - ready)
  ```

### 3. Validation on Submit
When clicking "Analyze Symptoms":
- If less than 2 symptoms selected → Shows alert message
- Automatically scrolls to symptoms section
- Form won't submit until requirement is met

### 4. Help Text
Added informational text below the checkboxes:
```
ℹ️ Please select at least 2 symptoms to proceed with risk assessment
```

## 🎯 Why This Requirement?

### Medical Accuracy
- Single symptoms can be too vague for risk assessment
- Multiple symptoms provide better context
- Improves prediction accuracy

### Better User Experience
- Ensures meaningful risk assessments
- Prevents incomplete submissions
- Guides users to provide adequate information

### Clinical Relevance
- Diabetes typically presents with multiple symptoms
- Combination of symptoms is more indicative than isolated ones
- Aligns with medical screening practices

## 📋 How It Works

### User Flow:
1. **User opens Diagnosis tab**
2. **Sees "select at least 2" requirement**
3. **Starts checking symptoms**
4. **Counter updates in real-time**:
   - Gray → Yellow (1 symptom) → Green (2+ symptoms)
5. **Tries to submit**:
   - ✅ If 2+ symptoms: Form submits successfully
   - ❌ If <2 symptoms: Alert shown, scrolls to symptoms

### Visual Feedback:
```
┌─────────────────────────────────────┐
│ Common Symptoms (select at least 2)*│
├─────────────────────────────────────┤
│ ☐ Increased thirst                  │
│ ☑ Frequent urination                │
│ ☑ Fatigue                           │
│ ☐ Blurred vision                    │
│ ...                                 │
├─────────────────────────────────────┤
│ ✅ 2 symptoms selected - Ready!     │
│    (Green background)               │
└─────────────────────────────────────┘
```

## 🚨 Error Messages

### Alert Message:
```
⚠️ Please select at least 2 symptoms from the 
Common Symptoms section to proceed with the 
risk assessment.
```

### When Shown:
- User clicks "Analyze Symptoms" button
- Less than 2 symptoms are checked
- Form automatically scrolls to symptoms section

## 💡 Best Practices

### For Patients:
1. **Be honest** - Select all symptoms you're experiencing
2. **Don't over-select** - Only check symptoms you actually have
3. **Consider duration** - Think about persistent symptoms
4. **Minimum 2** - But select more if applicable

### For Healthcare Providers:
1. **Explain the requirement** to patients
2. **Emphasize accuracy** over quantity
3. **Review selections** with patients
4. **Use as screening tool** not diagnostic tool

## 🎨 Visual Design

### Color Coding:
- **Gray** (#e9ecef): No symptoms selected
- **Yellow** (#fff3cd): Warning - need more symptoms
- **Green** (#d4edda): Success - ready to submit
- **Red** (*): Required field indicator

### Icons:
- ℹ️ Info circle: Informational state
- ⚠️ Warning triangle: Needs attention
- ✅ Check circle: Ready to proceed

## 🧪 Testing

### Test Cases:

**Test 1: No symptoms**
- Select 0 symptoms
- Click "Analyze Symptoms"
- Expected: Alert shown, form doesn't submit

**Test 2: One symptom**
- Select 1 symptom
- Click "Analyze Symptoms"
- Expected: Alert shown, form doesn't submit

**Test 3: Two symptoms**
- Select 2 symptoms
- Click "Analyze Symptoms"
- Expected: Form submits, risk assessment shown

**Test 4: Multiple symptoms**
- Select 3+ symptoms
- Click "Analyze Symptoms"
- Expected: Form submits, comprehensive assessment

## 📊 Impact on Risk Assessment

### With 2 Symptoms:
```
Risk Score: 16/100 (16%)
Contributing Factors:
- Symptom: increased thirst (8 pts)
- Symptom: frequent urination (8 pts)
```

### With 4 Symptoms:
```
Risk Score: 29/100 (29%)
Contributing Factors:
- Symptom: increased thirst (8 pts)
- Symptom: frequent urination (8 pts)
- Symptom: fatigue (6 pts)
- Symptom: blurred vision (7 pts)
```

## ⚠️ Important Notes

1. **Not a diagnosis** - This is a screening tool
2. **Consult healthcare provider** - Always seek professional advice
3. **Emergency symptoms** - Seek immediate care if needed
4. **Honest reporting** - Accuracy is crucial

## 🔄 Future Enhancements

Potential improvements:
- Symptom duration tracking
- Symptom severity rating
- Symptom frequency options
- Related symptoms suggestions
- Symptom history tracking

---

**The validation ensures Raymond and other patients provide enough information for a meaningful diabetes risk assessment!** 🏥
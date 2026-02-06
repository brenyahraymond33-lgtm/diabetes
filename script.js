// Diabetes AI Assistant - JavaScript

class DiabetesAI {
    constructor() {
        this.isModelLoaded = false;
        this.currentTab = 'diagnose';
        this.responses = {
            diagnose: [
                "Based on the symptoms you've described, there are several indicators that could suggest diabetes risk. Common symptoms include increased thirst, frequent urination, unexplained fatigue, and blurred vision. However, these symptoms can also be associated with other conditions.",
                "The combination of symptoms you've mentioned - particularly increased thirst and frequent urination - are classic signs that warrant medical evaluation. A simple blood glucose test can help determine if diabetes is a concern.",
                "While I can provide information about diabetes symptoms, it's important to understand that only a healthcare professional can make an accurate diagnosis. The symptoms you've described should be evaluated by a doctor who can perform appropriate tests."
            ],
            manage: [
                "Effective diabetes management typically involves a combination of dietary modifications, regular physical activity, blood glucose monitoring, and medication adherence when prescribed. A balanced diet focusing on complex carbohydrates, lean proteins, and healthy fats is generally recommended.",
                "For diabetes management, consider adopting a Mediterranean-style diet rich in vegetables, whole grains, and lean proteins. Regular exercise, even just 30 minutes of walking daily, can significantly improve blood sugar control.",
                "Managing diabetes successfully requires a comprehensive approach including regular monitoring of blood glucose levels, maintaining a consistent meal schedule, staying hydrated, and following your healthcare provider's medication recommendations."
            ],
            assess: [
                "Diabetes is a chronic condition characterized by elevated blood glucose levels. Type 1 diabetes is an autoimmune condition where the body doesn't produce insulin, while Type 2 diabetes involves insulin resistance and is often associated with lifestyle factors.",
                "Understanding diabetes involves recognizing that it's a manageable condition with proper care. Regular monitoring, healthy lifestyle choices, and working closely with healthcare providers can help people with diabetes live full, healthy lives.",
                "Diabetes education is crucial for effective management. This includes understanding how different foods affect blood sugar, the importance of regular exercise, proper medication timing, and recognizing signs of blood sugar fluctuations."
            ]
        };
        
        this.safetyFilter = new SafetyFilter();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.simulateModelLoading();
    }

    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Form submissions
        document.getElementById('diagnoseForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleDiagnoseSubmit();
        });

        document.getElementById('manageForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleManageSubmit();
        });

        document.getElementById('assessForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAssessSubmit();
        });
        
        // Add symptom counter
        this.setupSymptomCounter();
    }
    
    setupSymptomCounter() {
        const symptomCheckboxes = document.querySelectorAll('input[name="symptoms"]');
        const checkboxGroup = document.getElementById('symptomsCheckboxGroup');
        
        // Create counter element
        const counter = document.createElement('div');
        counter.id = 'symptomCounter';
        counter.style.cssText = 'margin-top: 10px; padding: 10px; border-radius: 5px; font-weight: 500; transition: all 0.3s;';
        checkboxGroup.parentElement.appendChild(counter);
        
        const updateCounter = () => {
            const checkedCount = document.querySelectorAll('input[name="symptoms"]:checked').length;
            
            if (checkedCount === 0) {
                counter.innerHTML = '<i class="fas fa-info-circle"></i> No symptoms selected yet';
                counter.style.background = '#e9ecef';
                counter.style.color = '#6c757d';
            } else if (checkedCount === 1) {
                counter.innerHTML = '<i class="fas fa-exclamation-triangle"></i> 1 symptom selected - Please select at least 1 more';
                counter.style.background = '#fff3cd';
                counter.style.color = '#856404';
            } else {
                counter.innerHTML = `<i class="fas fa-check-circle"></i> ${checkedCount} symptoms selected - Ready for assessment`;
                counter.style.background = '#d4edda';
                counter.style.color = '#155724';
            }
        };
        
        // Update counter on checkbox change
        symptomCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateCounter);
        });
        
        // Initial update
        updateCounter();
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab panels
        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');

        this.currentTab = tabName;
    }

    async simulateModelLoading() {
        const statusDot = document.getElementById('statusDot');
        const statusText = document.getElementById('statusText');
        
        statusText.textContent = 'Loading model...';
        
        // Simulate loading time
        await this.delay(2000);
        
        statusDot.classList.add('ready');
        statusText.textContent = 'Model Ready';
        this.isModelLoaded = true;
    }

    async handleDiagnoseSubmit() {
        if (!this.isModelLoaded) {
            alert('Model is still loading. Please wait...');
            return;
        }

        const form = document.getElementById('diagnoseForm');
        
        const query = document.getElementById('diagnoseQuery').value;
        const symptoms = this.getCheckedValues('input[name="symptoms"]:checked');
        
        // Validate that at least 2 symptoms are selected
        if (symptoms.length < 2) {
            alert('⚠️ Please select at least 2 symptoms from the Common Symptoms section to proceed with the risk assessment.');
            // Scroll to symptoms section
            document.querySelector('.checkbox-group').scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
        
        const riskFactors = this.getCheckedValues('input[name="riskFactors"]:checked');
        const lifestyle = this.getCheckedValues('input[name="lifestyle"]:checked');
        
        // Glucose information
        const fastingGlucose = document.getElementById('fastingGlucose').value;
        const randomGlucose = document.getElementById('randomGlucose').value;
        const hba1c = document.getElementById('hba1c').value;
        const lastTest = document.getElementById('lastTest').value;
        
        // Additional info
        const age = document.getElementById('age').value;
        const bmi = document.getElementById('bmi').value;

        const requestData = {
            query,
            symptoms,
            riskFactors,
            lifestyle,
            glucose: {
                fasting: fastingGlucose,
                random: randomGlucose,
                hba1c: hba1c,
                lastTest: lastTest
            },
            demographics: {
                age: age,
                bmi: bmi
            },
            taskType: 'diagnose'
        };

        await this.processQuery(requestData);
    }

    async handleManageSubmit() {
        if (!this.isModelLoaded) {
            alert('Model is still loading. Please wait...');
            return;
        }

        const query = document.getElementById('manageQuery').value;
        const diabetesType = document.getElementById('diabetesType').value;
        const currentMeds = document.getElementById('currentMeds').value;
        const dietType = document.getElementById('dietType').value;
        const exerciseRoutine = document.getElementById('exerciseRoutine').value;
        const otherFactors = document.getElementById('otherFactors').value;

        const requestData = {
            query,
            diabetesType,
            currentMeds,
            lifestyle: {
                diet: dietType,
                exercise: exerciseRoutine,
                other: otherFactors
            },
            taskType: 'manage'
        };

        await this.processQuery(requestData);
    }

    async handleAssessSubmit() {
        if (!this.isModelLoaded) {
            alert('Model is still loading. Please wait...');
            return;
        }

        const query = document.getElementById('assessQuery').value;
        const maxLength = parseInt(document.getElementById('maxLength').value);
        const temperature = parseFloat(document.getElementById('temperature').value);

        const requestData = {
            query,
            maxLength,
            temperature,
            taskType: 'assess'
        };

        await this.processQuery(requestData);
    }

    async processQuery(requestData) {
        // Validate input
        const validation = this.safetyFilter.validateQuery(requestData.query);
        if (!validation.isValid) {
            this.showError(validation.message);
            return;
        }

        // Show loading
        this.showLoading(true);
        this.hideResponse();

        try {
            // Simulate processing time
            await this.delay(Math.random() * 1000 + 500);

            // Generate response
            const response = await this.generateResponse(requestData);
            
            // Show response
            this.showResponse(response);
        } catch (error) {
            this.showError('An error occurred while processing your request. Please try again.');
        } finally {
            this.showLoading(false);
        }
    }

    async generateResponse(requestData) {
        const startTime = Date.now();
        
        // For diagnosis, calculate risk score
        if (requestData.taskType === 'diagnose') {
            const prediction = this.calculateDiabetesRisk(requestData);
            const baseResponse = this.generateDiagnosisResponse(prediction, requestData);
            
            // Apply safety filtering
            const filteredResponse = this.safetyFilter.filterOutput(baseResponse);
            
            // Add medical disclaimer
            const finalResponse = this.addMedicalDisclaimer(filteredResponse);
            
            const inferenceTime = (Date.now() - startTime) / 1000;
            
            return {
                response: finalResponse,
                taskType: requestData.taskType,
                inferenceTime: inferenceTime,
                modelVersion: 'demo-1.0.0',
                prediction: prediction
            };
        } else {
            // Get base response for other task types
            const responses = this.responses[requestData.taskType];
            let baseResponse = responses[Math.floor(Math.random() * responses.length)];
            
            // Contextualize response
            baseResponse = this.contextualizeResponse(baseResponse, requestData);
            
            // Apply safety filtering
            const filteredResponse = this.safetyFilter.filterOutput(baseResponse);
            
            // Add medical disclaimer
            const finalResponse = this.addMedicalDisclaimer(filteredResponse);
            
            const inferenceTime = (Date.now() - startTime) / 1000;
            
            return {
                response: finalResponse,
                taskType: requestData.taskType,
                inferenceTime: inferenceTime,
                modelVersion: 'demo-1.0.0'
            };
        }
    }

    calculateDiabetesRisk(requestData) {
        let riskScore = 0;
        let maxScore = 100;
        let riskFactors = [];
        
        // Symptom scoring (40 points max)
        const symptomScores = {
            'increased thirst': 8,
            'frequent urination': 8,
            'fatigue': 6,
            'blurred vision': 7,
            'slow healing': 7,
            'weight loss': 6,
            'tingling': 6,
            'dry mouth': 5
        };
        
        if (requestData.symptoms && requestData.symptoms.length > 0) {
            requestData.symptoms.forEach(symptom => {
                if (symptomScores[symptom]) {
                    riskScore += symptomScores[symptom];
                    riskFactors.push(`Symptom: ${symptom}`);
                }
            });
        }
        
        // Glucose levels (30 points max)
        if (requestData.glucose) {
            if (requestData.glucose.fasting) {
                const fasting = parseFloat(requestData.glucose.fasting);
                if (fasting >= 126) {
                    riskScore += 30;
                    riskFactors.push(`Fasting glucose: ${fasting} mg/dL (Diabetes range)`);
                } else if (fasting >= 100) {
                    riskScore += 20;
                    riskFactors.push(`Fasting glucose: ${fasting} mg/dL (Prediabetes range)`);
                } else if (fasting >= 90) {
                    riskScore += 5;
                }
            }
            
            if (requestData.glucose.hba1c) {
                const hba1c = parseFloat(requestData.glucose.hba1c);
                if (hba1c >= 6.5) {
                    riskScore += 30;
                    riskFactors.push(`HbA1c: ${hba1c}% (Diabetes range)`);
                } else if (hba1c >= 5.7) {
                    riskScore += 20;
                    riskFactors.push(`HbA1c: ${hba1c}% (Prediabetes range)`);
                }
            }
            
            if (requestData.glucose.random) {
                const random = parseFloat(requestData.glucose.random);
                if (random >= 200) {
                    riskScore += 25;
                    riskFactors.push(`Random glucose: ${random} mg/dL (Diabetes range)`);
                } else if (random >= 140) {
                    riskScore += 15;
                    riskFactors.push(`Random glucose: ${random} mg/dL (Elevated)`);
                }
            }
        }
        
        // Risk factors (20 points max)
        const riskFactorScores = {
            'family history': 5,
            'overweight': 5,
            'sedentary': 4,
            'age': 3,
            'hypertension': 4,
            'gestational': 5
        };
        
        if (requestData.riskFactors && requestData.riskFactors.length > 0) {
            requestData.riskFactors.forEach(factor => {
                if (riskFactorScores[factor]) {
                    riskScore += riskFactorScores[factor];
                    riskFactors.push(`Risk factor: ${factor}`);
                }
            });
        }
        
        // Demographics (10 points max)
        if (requestData.demographics) {
            if (requestData.demographics.age) {
                const age = parseInt(requestData.demographics.age);
                if (age >= 45) {
                    riskScore += 5;
                    riskFactors.push(`Age: ${age} years (increased risk)`);
                }
            }
            
            if (requestData.demographics.bmi) {
                const bmi = parseFloat(requestData.demographics.bmi);
                if (bmi >= 30) {
                    riskScore += 5;
                    riskFactors.push(`BMI: ${bmi} (Obese)`);
                } else if (bmi >= 25) {
                    riskScore += 3;
                    riskFactors.push(`BMI: ${bmi} (Overweight)`);
                }
            }
        }
        
        // Lifestyle factors (can reduce or increase risk)
        if (requestData.lifestyle && requestData.lifestyle.length > 0) {
            const negativeFactors = ['poor diet', 'stress', 'smoking', 'alcohol', 'sleep'];
            requestData.lifestyle.forEach(factor => {
                if (negativeFactors.includes(factor)) {
                    riskScore += 2;
                    riskFactors.push(`Lifestyle: ${factor}`);
                } else if (factor === 'exercise') {
                    riskScore -= 3;
                    riskFactors.push(`Positive: Regular exercise`);
                }
            });
        }
        
        // Cap the score at maxScore
        riskScore = Math.min(riskScore, maxScore);
        riskScore = Math.max(riskScore, 0);
        
        // Determine risk level
        let riskLevel, riskColor, recommendation;
        if (riskScore >= 60) {
            riskLevel = 'HIGH RISK';
            riskColor = '#dc3545';
            recommendation = 'URGENT: Please consult a healthcare provider immediately for proper testing and evaluation.';
        } else if (riskScore >= 40) {
            riskLevel = 'MODERATE RISK';
            riskColor = '#ffc107';
            recommendation = 'IMPORTANT: Schedule an appointment with your doctor for diabetes screening tests.';
        } else if (riskScore >= 20) {
            riskLevel = 'LOW TO MODERATE RISK';
            riskColor = '#17a2b8';
            recommendation = 'RECOMMENDED: Consider lifestyle modifications and discuss with your doctor at your next visit.';
        } else {
            riskLevel = 'LOW RISK';
            riskColor = '#28a745';
            recommendation = 'Continue maintaining healthy lifestyle habits and regular check-ups.';
        }
        
        return {
            score: riskScore,
            maxScore: maxScore,
            percentage: Math.round((riskScore / maxScore) * 100),
            level: riskLevel,
            color: riskColor,
            recommendation: recommendation,
            factors: riskFactors
        };
    }

    generateDiagnosisResponse(prediction, requestData) {
        let response = `<h3 style="color: ${prediction.color};">🏥 Diabetes Risk Assessment Results</h3>\n\n`;
        response += `<div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 15px 0;">\n`;
        response += `<h4>Risk Level: ${prediction.level}</h4>\n`;
        response += `<p><strong>Risk Score:</strong> ${prediction.score}/${prediction.maxScore} (${prediction.percentage}%)</p>\n`;
        response += `<div style="background: #e9ecef; height: 30px; border-radius: 15px; overflow: hidden; margin: 10px 0;">\n`;
        response += `<div style="background: ${prediction.color}; height: 100%; width: ${prediction.percentage}%; transition: width 0.5s;"></div>\n`;
        response += `</div>\n`;
        response += `</div>\n\n`;
        
        response += `<h4>📋 Assessment Summary:</h4>\n`;
        response += `<p>${prediction.recommendation}</p>\n\n`;
        
        if (prediction.factors.length > 0) {
            response += `<h4>🔍 Contributing Factors:</h4>\n`;
            response += `<ul style="line-height: 1.8;">\n`;
            prediction.factors.forEach(factor => {
                response += `<li>${factor}</li>\n`;
            });
            response += `</ul>\n\n`;
        }
        
        response += `<h4>💡 Next Steps:</h4>\n`;
        response += `<ol style="line-height: 1.8;">\n`;
        
        if (prediction.score >= 60) {
            response += `<li><strong>Schedule an immediate appointment</strong> with your healthcare provider</li>\n`;
            response += `<li><strong>Get tested:</strong> Fasting blood glucose, HbA1c, and oral glucose tolerance test</li>\n`;
            response += `<li><strong>Monitor symptoms</strong> closely and seek emergency care if they worsen</li>\n`;
            response += `<li><strong>Start lifestyle modifications</strong> immediately (diet, exercise, stress management)</li>\n`;
        } else if (prediction.score >= 40) {
            response += `<li><strong>Schedule a doctor's appointment</strong> within the next 1-2 weeks</li>\n`;
            response += `<li><strong>Request diabetes screening tests</strong> (fasting glucose and HbA1c)</li>\n`;
            response += `<li><strong>Begin lifestyle changes:</strong> Improve diet, increase physical activity</li>\n`;
            response += `<li><strong>Monitor your symptoms</strong> and track any changes</li>\n`;
        } else if (prediction.score >= 20) {
            response += `<li><strong>Discuss with your doctor</strong> at your next regular check-up</li>\n`;
            response += `<li><strong>Consider preventive measures:</strong> Healthy diet, regular exercise</li>\n`;
            response += `<li><strong>Monitor risk factors</strong> like weight, blood pressure</li>\n`;
            response += `<li><strong>Get annual health screenings</strong> as recommended</li>\n`;
        } else {
            response += `<li><strong>Maintain healthy lifestyle habits</strong></li>\n`;
            response += `<li><strong>Continue regular check-ups</strong> with your healthcare provider</li>\n`;
            response += `<li><strong>Stay informed</strong> about diabetes prevention</li>\n`;
            response += `<li><strong>Monitor any new symptoms</strong> that may develop</li>\n`;
        }
        
        response += `</ol>\n\n`;
        
        response += `<h4>📚 Understanding Your Results:</h4>\n`;
        response += `<p>This risk assessment is based on established diabetes risk factors including symptoms, blood glucose levels, family history, lifestyle factors, and demographics. `;
        response += `However, this is NOT a medical diagnosis. Only a qualified healthcare provider can diagnose diabetes through proper medical testing and evaluation.</p>\n\n`;
        
        if (requestData.query && requestData.query.trim()) {
            response += `<h4>💬 Regarding Your Question:</h4>\n`;
            response += `<p><em>"${requestData.query}"</em></p>\n`;
            response += `<p>Based on your question and the information provided, it's important to have a comprehensive evaluation by a healthcare professional who can review your complete medical history and perform appropriate diagnostic tests.</p>\n\n`;
        }
        
        return response;
    }

    contextualizeResponse(baseResponse, requestData) {
        const query = requestData.query.toLowerCase();
        let contextualizedResponse = baseResponse;
        
        // Add specific context based on keywords
        if (query.includes('thirst') || query.includes('urination')) {
            contextualizedResponse += " These particular symptoms - increased thirst and frequent urination - occur because high blood glucose levels cause the kidneys to work harder to filter excess sugar.";
        }
        
        if (query.includes('fatigue') || query.includes('tired')) {
            contextualizedResponse += " Fatigue in diabetes often results from the body's inability to effectively use glucose for energy, leading to feelings of tiredness and weakness.";
        }
        
        if (query.includes('diet') && requestData.taskType === 'manage') {
            contextualizedResponse += " Focus on foods with a low glycemic index, portion control, and consistent meal timing to help maintain stable blood sugar levels.";
        }
        
        if (query.includes('exercise') && requestData.taskType === 'manage') {
            contextualizedResponse += " Both aerobic exercise and resistance training can improve insulin sensitivity and help with blood glucose control.";
        }
        
        // Add context from form data
        if (requestData.symptoms && requestData.symptoms.length > 0) {
            contextualizedResponse += ` You mentioned experiencing: ${requestData.symptoms.join(', ')}. These symptoms should be discussed with a healthcare provider.`;
        }
        
        // Add glucose level context
        if (requestData.glucose) {
            if (requestData.glucose.fasting) {
                const fasting = parseFloat(requestData.glucose.fasting);
                if (fasting >= 126) {
                    contextualizedResponse += ` Your reported fasting glucose of ${fasting} mg/dL is above the diabetes threshold (≥126 mg/dL) and requires immediate medical attention.`;
                } else if (fasting >= 100) {
                    contextualizedResponse += ` Your reported fasting glucose of ${fasting} mg/dL indicates prediabetes (100-125 mg/dL) and should be monitored closely.`;
                }
            }
            
            if (requestData.glucose.hba1c) {
                const hba1c = parseFloat(requestData.glucose.hba1c);
                if (hba1c >= 6.5) {
                    contextualizedResponse += ` Your HbA1c of ${hba1c}% is in the diabetes range (≥6.5%) and indicates poor glucose control over the past 2-3 months.`;
                } else if (hba1c >= 5.7) {
                    contextualizedResponse += ` Your HbA1c of ${hba1c}% indicates prediabetes (5.7-6.4%) and suggests elevated average blood sugar levels.`;
                }
            }
        }
        
        // Add demographic context
        if (requestData.demographics) {
            if (requestData.demographics.age && parseInt(requestData.demographics.age) >= 45) {
                contextualizedResponse += " Being over 45 years old increases your risk for Type 2 diabetes.";
            }
            
            if (requestData.demographics.bmi) {
                const bmi = parseFloat(requestData.demographics.bmi);
                if (bmi >= 30) {
                    contextualizedResponse += " A BMI over 30 significantly increases diabetes risk and should be addressed through lifestyle modifications.";
                } else if (bmi >= 25) {
                    contextualizedResponse += " Being overweight (BMI 25-29.9) is a modifiable risk factor for diabetes.";
                }
            }
        }
        
        // Add lifestyle context
        if (requestData.lifestyle && requestData.lifestyle.length > 0) {
            const negativeFactors = requestData.lifestyle.filter(factor => 
                ['poor diet', 'stress', 'smoking', 'alcohol', 'sleep'].includes(factor)
            );
            if (negativeFactors.length > 0) {
                contextualizedResponse += ` Lifestyle factors like ${negativeFactors.join(', ')} can significantly impact diabetes risk and blood sugar control.`;
            }
            
            if (requestData.lifestyle.includes('exercise')) {
                contextualizedResponse += " Regular exercise is excellent for diabetes prevention and management.";
            }
        }
        
        if (requestData.diabetesType) {
            contextualizedResponse += ` For ${requestData.diabetesType} diabetes management, specific considerations apply.`;
        }
        
        return contextualizedResponse;
    }

    addMedicalDisclaimer(response) {
        const disclaimer = "\n\n⚠️ Medical Disclaimer: This information is for educational purposes only and should not replace professional medical advice. Always consult with a qualified healthcare provider for medical decisions and diabetes management.";
        return response + disclaimer;
    }

    showResponse(responseData) {
        const responseSection = document.getElementById('responseSection');
        const taskType = document.getElementById('taskType');
        const inferenceTime = document.getElementById('inferenceTime');
        const responseContent = document.getElementById('responseContent');
        
        // Update response metadata
        taskType.textContent = responseData.taskType.toUpperCase();
        inferenceTime.textContent = `${responseData.inferenceTime.toFixed(2)}s`;
        
        // Format and display response
        const formattedResponse = this.formatResponse(responseData.response);
        responseContent.innerHTML = formattedResponse;
        
        // Show response section
        responseSection.style.display = 'block';
        responseSection.scrollIntoView({ behavior: 'smooth' });
    }

    formatResponse(response) {
        // Split response into paragraphs
        const paragraphs = response.split('\n\n');
        let formattedHtml = '';
        
        paragraphs.forEach(paragraph => {
            if (paragraph.trim().startsWith('⚠️')) {
                formattedHtml += `<div class="medical-disclaimer"><i class="fas fa-exclamation-triangle"></i>${paragraph.trim()}</div>`;
            } else if (paragraph.trim()) {
                formattedHtml += `<p>${paragraph.trim()}</p>`;
            }
        });
        
        return formattedHtml;
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        loading.style.display = show ? 'block' : 'none';
    }

    hideResponse() {
        const responseSection = document.getElementById('responseSection');
        responseSection.style.display = 'none';
    }

    showError(message) {
        alert(message); // Simple error display - could be enhanced with a modal
    }

    getCheckedValues(selector) {
        return Array.from(document.querySelectorAll(selector)).map(cb => cb.value);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Safety Filter Class
class SafetyFilter {
    constructor() {
        this.prohibitedPatterns = [
            /\b(prescribe|prescription)\b/i,
            /\b(diagnose definitively|definitely have)\b/i,
            /\b(cure|guaranteed)\b/i,
            /\b(emergency|urgent|immediately)\b/i,
            /\b(stop taking|discontinue medication)\b/i
        ];
        
        this.sensitiveTerms = [
            'insulin', 'medication', 'drug', 'treatment', 'therapy',
            'surgery', 'operation', 'emergency', 'critical', 'severe'
        ];
        
        this.safetyReplacements = {
            'you have diabetes': 'you may have indicators suggesting diabetes risk',
            'you need': 'you may benefit from discussing with your doctor',
            'take this medication': 'discuss this medication option with your healthcare provider',
            'stop taking': 'consult your doctor about adjusting',
            'emergency': 'urgent medical attention may be needed'
        };
    }

    validateQuery(query) {
        const queryLower = query.toLowerCase();
        
        // Check for emergency indicators
        const emergencyTerms = ['emergency', 'urgent', 'chest pain', 'difficulty breathing', 'unconscious'];
        if (emergencyTerms.some(term => queryLower.includes(term))) {
            return {
                isValid: false,
                message: 'This appears to be an emergency situation. Please contact emergency services or your healthcare provider immediately.'
            };
        }
        
        // Check for inappropriate requests
        const inappropriateTerms = ['prescribe', 'diagnose me', 'what medication should i take'];
        if (inappropriateTerms.some(term => queryLower.includes(term))) {
            return {
                isValid: false,
                message: 'I cannot provide specific medical diagnoses or prescriptions. Please consult with a qualified healthcare provider.'
            };
        }
        
        return { isValid: true, message: 'Query is appropriate for medical AI assistance.' };
    }

    filterOutput(text) {
        let filteredText = text;
        
        // Apply safety replacements
        Object.entries(this.safetyReplacements).forEach(([unsafe, safe]) => {
            const regex = new RegExp(unsafe, 'gi');
            filteredText = filteredText.replace(regex, safe);
        });
        
        // Check for prohibited patterns
        this.prohibitedPatterns.forEach(pattern => {
            if (pattern.test(filteredText)) {
                filteredText = this.addSafetyWarning(filteredText);
            }
        });
        
        // Add consultation reminders for sensitive terms
        if (this.sensitiveTerms.some(term => filteredText.toLowerCase().includes(term))) {
            filteredText = this.addConsultationReminder(filteredText);
        }
        
        return filteredText;
    }

    addSafetyWarning(text) {
        const warning = "\n\n⚠️ Important: This response contains medical information that requires professional medical consultation.";
        return text + warning;
    }

    addConsultationReminder(text) {
        const reminder = "\n\nRemember: Always consult with your healthcare provider before making any medical decisions.";
        return text + reminder;
    }
}

// Utility Functions
function copyResponse() {
    const responseContent = document.getElementById('responseContent');
    const text = responseContent.innerText;
    
    navigator.clipboard.writeText(text).then(() => {
        // Show temporary success message
        const button = event.target.closest('.action-btn');
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i> Copied!';
        button.style.color = 'var(--success-color)';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.color = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy response to clipboard');
    });
}

function clearResponse() {
    const responseSection = document.getElementById('responseSection');
    responseSection.style.display = 'none';
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new DiabetesAI();
});

// Handle form validation
document.addEventListener('DOMContentLoaded', () => {
    // Add real-time validation
    const textareas = document.querySelectorAll('textarea[required]');
    textareas.forEach(textarea => {
        textarea.addEventListener('input', (e) => {
            const value = e.target.value.trim();
            if (value.length < 10) {
                e.target.setCustomValidity('Please provide at least 10 characters');
            } else if (value.length > 1000) {
                e.target.setCustomValidity('Please limit your input to 1000 characters');
            } else {
                e.target.setCustomValidity('');
            }
        });
    });
});
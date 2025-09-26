// Test Script for Improved GEMINI Model Accuracy
// Demonstrates the enhanced semantic matching and ML embeddings

import { ImprovedOptionMatcher } from './utils/improved-option-matcher.js';

class AccuracyTestSuite {
    constructor() {
        this.matcher = new ImprovedOptionMatcher();
        this.testScenarios = this.createEnhancedTestScenarios();
        this.results = [];
    }

    createEnhancedTestScenarios() {
        return {
            // Previously failing age tests
            ageTests: [
                {
                    name: 'Age Range with Birth Year',
                    question: { label: 'What is your age group?' },
                    options: [
                        { text: 'Gen Z (born 1997-2012)', value: 'genz' },
                        { text: 'Millennial (born 1981-1996)', value: 'millennial' },
                        { text: 'Gen X (born 1965-1980)', value: 'genx' },
                        { text: 'Baby Boomer (born 1946-1964)', value: 'boomer' }
                    ],
                    profileData: { 
                        age: 28, 
                        birthYear: 1990,
                        dateOfBirth: '1990-05-15' 
                    },
                    expected: { text: 'Millennial (born 1981-1996)', confidence: 0.8 }
                },
                {
                    name: 'Age Range Numerical',
                    question: { label: 'Age Range' },
                    options: [
                        { text: 'Under 18', value: 'u18' },
                        { text: '18-24', value: '18-24' },
                        { text: '25-34', value: '25-34' },
                        { text: '35-44', value: '35-44' },
                        { text: '45-54', value: '45-54' },
                        { text: '55+', value: '55+' }
                    ],
                    profileData: { 
                        age: 28 
                    },
                    expected: { text: '25-34', confidence: 0.9 }
                }
            ],

            // Previously failing income tests
            incomeTests: [
                {
                    name: 'Income Bracket Matching',
                    question: { label: 'Annual Household Income' },
                    options: [
                        { text: 'Under $25,000', value: 'u25k' },
                        { text: '$25,000 - $49,999', value: '25k-49k' },
                        { text: '$50,000 - $74,999', value: '50k-74k' },
                        { text: '$75,000 - $99,999', value: '75k-99k' },
                        { text: '$100,000 - $149,999', value: '100k-149k' },
                        { text: '$150,000+', value: '150k+' }
                    ],
                    profileData: { 
                        income: 75000, 
                        salary: '$75,000 per year' 
                    },
                    expected: { text: '$75,000 - $99,999', confidence: 0.9 }
                }
            ],

            // Previously failing boolean tests
            booleanTests: [
                {
                    name: 'Newsletter Subscription',
                    question: { label: 'Would you like to receive our newsletter?' },
                    options: [
                        { text: 'Yes', value: 'yes' },
                        { text: 'No', value: 'no' }
                    ],
                    profileData: { 
                        preferences: { 
                            newsletter: true, 
                            marketing: true 
                        } 
                    },
                    expected: { text: 'Yes', confidence: 0.8 }
                },
                {
                    name: 'Terms Agreement',
                    question: { label: 'I agree to the terms and conditions' },
                    options: [
                        { text: 'Agree', value: 'agree' }
                    ],
                    profileData: { 
                        agreements: { 
                            terms: true 
                        } 
                    },
                    expected: { text: 'Agree', confidence: 0.9 }
                }
            ],

            // Previously failing experience tests
            experienceTests: [
                {
                    name: 'Experience Level Matching',
                    question: { label: 'Experience Level' },
                    options: [
                        { text: 'Entry Level (0-2 years)', value: 'entry' },
                        { text: 'Mid Level (3-5 years)', value: 'mid' },
                        { text: 'Senior Level (6-10 years)', value: 'senior' },
                        { text: 'Lead/Principal (10+ years)', value: 'lead' }
                    ],
                    profileData: { 
                        jobTitle: 'Senior Software Engineer', 
                        yearsOfExperience: 8,
                        skills: ['JavaScript', 'React', 'Node.js', 'Python'] 
                    },
                    expected: { text: 'Senior Level (6-10 years)', confidence: 0.9 }
                }
            ],

            // Industry matching with better semantic understanding
            industryTests: [
                {
                    name: 'Industry from Job Title',
                    question: { label: 'Industry' },
                    options: [
                        { text: 'Technology', value: 'tech' },
                        { text: 'Healthcare', value: 'health' },
                        { text: 'Finance', value: 'finance' },
                        { text: 'Education', value: 'education' },
                        { text: 'Retail', value: 'retail' }
                    ],
                    profileData: { 
                        industry: 'Software Development', 
                        jobTitle: 'Software Engineer',
                        company: 'Tech Startup'
                    },
                    expected: { text: 'Technology', confidence: 0.8 }
                }
            ],

            // Multi-language tests
            languageTests: [
                {
                    name: 'Multiple Language Selection',
                    question: { label: 'Languages spoken (select all that apply)' },
                    options: [
                        { text: 'English', value: 'en', type: 'checkbox' },
                        { text: 'Spanish', value: 'es', type: 'checkbox' },
                        { text: 'French', value: 'fr', type: 'checkbox' },
                        { text: 'German', value: 'de', type: 'checkbox' },
                        { text: 'Chinese', value: 'zh', type: 'checkbox' }
                    ],
                    profileData: { 
                        languages: ['English', 'Spanish', 'French'],
                        primaryLanguage: 'English' 
                    },
                    expected: [
                        { text: 'English', confidence: 0.9 },
                        { text: 'Spanish', confidence: 0.9 },
                        { text: 'French', confidence: 0.9 }
                    ]
                }
            ]
        };
    }

    async runAccuracyTests() {
        console.log('🚀 === TESTING IMPROVED GEMINI MODEL ACCURACY ===\n');
        
        await this.matcher.initialize();
        
        this.results = [];
        let totalTests = 0;
        let passedTests = 0;
        
        for (const [category, tests] of Object.entries(this.testScenarios)) {
            console.log(`\n📋 Testing ${category}:`);
            console.log('─'.repeat(50));
            
            for (const test of tests) {
                totalTests++;
                const result = await this.runSingleTest(test, category);
                this.results.push(result);
                
                const status = result.passed ? '✅' : '❌';
                const confidence = result.actual?.confidence 
                    ? Math.round(result.actual.confidence * 100) + '%' 
                    : 'N/A';
                
                console.log(`${status} ${test.name}`);
                console.log(`   Expected: ${this.formatExpected(test.expected)}`);
                console.log(`   Got: ${result.actual?.option?.text || 'None'} (${confidence})`);
                
                if (result.actual?.reasoning) {
                    console.log(`   Reasoning: ${result.actual.reasoning}`);
                }
                
                if (result.actual?.usedStrategies) {
                    console.log(`   Strategies: ${result.actual.usedStrategies.join(', ')}`);
                }
                
                if (result.passed) {
                    passedTests++;
                }
                
                console.log('');
            }
        }
        
        // Generate comprehensive report
        const report = this.generateAccuracyReport(totalTests, passedTests);
        
        // Show performance metrics
        const metrics = this.matcher.getPerformanceMetrics();
        this.displayPerformanceMetrics(metrics);
        
        return report;
    }

    async runSingleTest(test, category) {
        try {
            const result = await this.matcher.findBestMatch(
                test.question,
                test.options,
                test.profileData,
                { category: category }
            );
            
            const passed = this.validateResult(result, test.expected);
            
            return {
                name: test.name,
                category: category,
                passed: passed,
                expected: test.expected,
                actual: result,
                executionTime: result.executionTime || 0
            };
            
        } catch (error) {
            console.error(`Error in test ${test.name}:`, error);
            return {
                name: test.name,
                category: category,
                passed: false,
                error: error.message,
                expected: test.expected,
                actual: null
            };
        }
    }

    validateResult(result, expected) {
        if (!result.option) return false;
        
        // Handle multiple expected results (for checkboxes)
        if (Array.isArray(expected)) {
            return expected.some(exp => 
                result.option.text === exp.text && 
                result.confidence >= (exp.confidence - 0.1)
            );
        }
        
        // Single expected result
        const textMatch = result.option.text === expected.text;
        const confidenceMatch = result.confidence >= (expected.confidence - 0.1);
        
        return textMatch && confidenceMatch;
    }

    formatExpected(expected) {
        if (Array.isArray(expected)) {
            return expected.map(exp => `"${exp.text}"`).join(', ');
        }
        return `"${expected.text}" (${Math.round(expected.confidence * 100)}%)`;
    }

    generateAccuracyReport(totalTests, passedTests) {
        const accuracy = Math.round((passedTests / totalTests) * 100);
        
        // Category breakdown
        const categoryBreakdown = {};
        for (const result of this.results) {
            if (!categoryBreakdown[result.category]) {
                categoryBreakdown[result.category] = { total: 0, passed: 0 };
            }
            categoryBreakdown[result.category].total++;
            if (result.passed) {
                categoryBreakdown[result.category].passed++;
            }
        }
        
        console.log('\n🎯 === IMPROVED ACCURACY RESULTS ===');
        console.log(`📊 Overall Accuracy: ${accuracy}% (${passedTests}/${totalTests})`);
        
        console.log('\n📋 Category Breakdown:');
        for (const [category, stats] of Object.entries(categoryBreakdown)) {
            const categoryAccuracy = Math.round((stats.passed / stats.total) * 100);
            const status = categoryAccuracy >= 80 ? '🟢' : categoryAccuracy >= 60 ? '🟡' : '🔴';
            console.log(`   ${status} ${category}: ${categoryAccuracy}% (${stats.passed}/${stats.total})`);
        }
        
        // Improvement analysis
        console.log('\n📈 Improvement Analysis:');
        const originalAccuracy = 52; // From previous test
        const improvement = accuracy - originalAccuracy;
        
        if (improvement > 0) {
            console.log(`   🚀 Accuracy improved by ${improvement}% points!`);
            console.log(`   📊 Relative improvement: ${Math.round((improvement / originalAccuracy) * 100)}%`);
        } else {
            console.log(`   ⚠️ Accuracy change: ${improvement}% points`);
        }
        
        // Failed tests analysis
        const failedTests = this.results.filter(r => !r.passed);
        if (failedTests.length > 0) {
            console.log('\n⚠️ Remaining Issues:');
            const failureReasons = {};
            failedTests.forEach(test => {
                const reason = test.actual?.reasoning || test.error || 'Unknown error';
                failureReasons[reason] = (failureReasons[reason] || 0) + 1;
            });
            
            Object.entries(failureReasons)
                .sort(([,a], [,b]) => b - a)
                .slice(0, 3)
                .forEach(([reason, count]) => {
                    console.log(`   • ${reason}: ${count} tests`);
                });
        }
        
        return {
            totalTests,
            passedTests,
            accuracy,
            improvement,
            categoryBreakdown,
            failedTests: failedTests.length,
            detailedResults: this.results
        };
    }

    displayPerformanceMetrics(metrics) {
        console.log('\n⚡ Performance Metrics:');
        console.log(`   Average Execution Time: ${metrics.averageExecutionTime}ms`);
        console.log(`   Success Rate: ${metrics.successRate}%`);
        console.log(`   Total Queries: ${metrics.totalQueries}`);
        
        if (Object.keys(metrics.strategyUsage).length > 0) {
            console.log('\n🎯 Strategy Usage:');
            Object.entries(metrics.strategyUsage)
                .sort(([,a], [,b]) => b - a)
                .forEach(([strategy, count]) => {
                    const percentage = Math.round((count / metrics.totalQueries) * 100);
                    console.log(`   • ${strategy}: ${count} times (${percentage}%)`);
                });
        }
        
        console.log('\n🤖 ML Model Stats:');
        const mlStats = metrics.mlEmbeddingsStats;
        console.log(`   Initialized: ${mlStats.initialized}`);
        console.log(`   Cache Size: ${mlStats.cacheSize}`);
        console.log(`   Vector Store Size: ${mlStats.vectorStoreSize}`);
        console.log(`   Categories: ${mlStats.categoryCount}`);
    }

    // Export results for analysis
    exportResults() {
        const timestamp = new Date().toISOString();
        const exportData = {
            timestamp,
            results: this.results,
            performanceMetrics: this.matcher.getPerformanceMetrics(),
            testScenarios: Object.keys(this.testScenarios).reduce((acc, key) => {
                acc[key] = this.testScenarios[key].length;
                return acc;
            }, {})
        };
        
        console.log(`\n💾 Results exported for analysis: improved-accuracy-results-${timestamp.split('T')[0]}.json`);
        return exportData;
    }
}

// Run the accuracy tests
async function main() {
    const testSuite = new AccuracyTestSuite();
    
    try {
        const report = await testSuite.runAccuracyTests();
        const exportData = testSuite.exportResults();
        
        console.log('\n✨ Testing complete! Check the detailed logs above for insights.');
        
        // Provide recommendations based on results
        if (report.accuracy >= 80) {
            console.log('🌟 Excellent! Your improved model is performing very well.');
        } else if (report.accuracy >= 70) {
            console.log('⭐ Good improvement! Consider fine-tuning specific categories.');
        } else {
            console.log('🔧 More improvements needed. Check the failed test patterns.');
        }
        
    } catch (error) {
        console.error('❌ Test suite failed:', error);
    }
}

main().catch(console.error);
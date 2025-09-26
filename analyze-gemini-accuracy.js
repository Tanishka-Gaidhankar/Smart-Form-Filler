// Comprehensive GEMINI Model Accuracy Analysis and Improvement Guide
import fs from 'fs/promises';
import { FormFillTester } from './tests/form-fill-tests.js';
import { GeminiAPI } from './utils/gemini.js';
import { LocalModelManager } from './utils/local-model.js';

class GeminiAccuracyAnalyzer {
    constructor() {
        this.tester = new FormFillTester();
        this.geminiAPI = new GeminiAPI();
        this.localModel = new LocalModelManager();
        this.results = null;
    }

    async analyzeAccuracy() {
        console.log('🔬 === COMPREHENSIVE GEMINI MODEL ANALYSIS ===\n');

        // Run the test suite
        console.log('1️⃣ Running accuracy evaluation...');
        this.results = await this.tester.runCompleteSuite();
        
        // Current performance
        this.displayCurrentPerformance();
        
        // Detailed failure analysis
        await this.analyzeFailurePatterns();
        
        // Confidence analysis
        this.analyzeConfidenceDistribution();
        
        // Generate improvement recommendations
        this.generateImprovementPlan();
        
        // Export comprehensive report
        await this.exportDetailedReport();
        
        return this.results;
    }

    displayCurrentPerformance() {
        const { overallSummary, unitTests, navigationTests, performanceTests } = this.results;
        
        console.log('\n📊 === CURRENT PERFORMANCE METRICS ===');
        console.log(`🎯 Overall Accuracy: ${overallSummary.overallPassRate}%`);
        console.log(`📈 Total Tests: ${overallSummary.totalTests}`);
        console.log(`✅ Passed: ${overallSummary.totalPassed}`);
        console.log(`❌ Failed: ${overallSummary.totalTests - overallSummary.totalPassed}`);
        
        console.log('\n🏆 === ACCURACY BY COMPONENT ===');
        console.log(`🧠 Form Field Matching: ${unitTests.summary.passRate}%`);
        console.log(`🖱️  UI Navigation: ${Math.round((navigationTests.summary.passed/navigationTests.summary.total)*100)}%`);
        console.log(`⚡ Performance: ${Math.round((performanceTests.summary.passed/performanceTests.summary.total)*100)}%`);
        
        console.log('\n📋 === FIELD TYPE PERFORMANCE ===');
        Object.entries(unitTests.categoryBreakdown).forEach(([category, stats]) => {
            const emoji = this.getCategoryEmoji(category);
            const status = stats.passRate >= 80 ? '🟢' : stats.passRate >= 60 ? '🟡' : '🔴';
            console.log(`   ${status} ${emoji} ${category}: ${stats.passRate}% (${stats.passed}/${stats.total})`);
        });
    }

    async analyzeFailurePatterns() {
        console.log('\n🔍 === FAILURE PATTERN ANALYSIS ===');
        
        const failedTests = this.results.unitTests.failedTests;
        
        if (failedTests.length === 0) {
            console.log('   🎉 No failures detected! Your model is performing excellently.');
            return;
        }
        
        // Group failures by type
        const failureTypes = {
            'No matches found': 0,
            'Low confidence': 0,
            'Wrong selection': 0,
            'Semantic mismatch': 0,
            'Category mismatch': 0
        };
        
        const problematicCategories = {};
        
        failedTests.forEach(test => {
            // Categorize failure
            if (test.actual?.confidence === 0) {
                failureTypes['No matches found']++;
            } else if (test.actual?.confidence < 0.5) {
                failureTypes['Low confidence']++;
            } else {
                failureTypes['Wrong selection']++;
            }
            
            // Track problematic categories
            if (!problematicCategories[test.category]) {
                problematicCategories[test.category] = [];
            }
            problematicCategories[test.category].push(test.name);
        });
        
        console.log('   📊 Failure Distribution:');
        Object.entries(failureTypes).forEach(([type, count]) => {
            if (count > 0) {
                const percentage = Math.round((count / failedTests.length) * 100);
                console.log(`      • ${type}: ${count} tests (${percentage}%)`);
            }
        });
        
        console.log('\n   🎯 Most Problematic Categories:');
        Object.entries(problematicCategories)
            .sort(([,a], [,b]) => b.length - a.length)
            .slice(0, 5)
            .forEach(([category, tests]) => {
                console.log(`      🔴 ${category}: ${tests.length} failures`);
                tests.slice(0, 2).forEach(test => {
                    console.log(`         - ${test}`);
                });
            });
    }

    analyzeConfidenceDistribution() {
        console.log('\n📈 === CONFIDENCE DISTRIBUTION ANALYSIS ===');
        
        const allResults = this.results.unitTests.detailedResults;
        const confidenceRanges = {
            'Very High (0.9-1.0)': 0,
            'High (0.7-0.89)': 0,
            'Medium (0.5-0.69)': 0,
            'Low (0.3-0.49)': 0,
            'Very Low (0-0.29)': 0
        };
        
        allResults.forEach(result => {
            if (!result.actual?.confidence) return;
            
            const conf = result.actual.confidence;
            if (conf >= 0.9) confidenceRanges['Very High (0.9-1.0)']++;
            else if (conf >= 0.7) confidenceRanges['High (0.7-0.89)']++;
            else if (conf >= 0.5) confidenceRanges['Medium (0.5-0.69)']++;
            else if (conf >= 0.3) confidenceRanges['Low (0.3-0.49)']++;
            else confidenceRanges['Very Low (0-0.29)']++;
        });
        
        Object.entries(confidenceRanges).forEach(([range, count]) => {
            const percentage = Math.round((count / allResults.length) * 100);
            console.log(`   ${range}: ${count} tests (${percentage}%)`);
        });
    }

    generateImprovementPlan() {
        console.log('\n🚀 === IMPROVEMENT RECOMMENDATIONS ===');
        
        const accuracy = this.results.overallSummary.overallPassRate;
        const failedTests = this.results.unitTests.failedTests;
        
        console.log('\n   🎯 Priority Actions:');
        
        // High-level recommendations
        if (accuracy < 60) {
            console.log('   🔴 CRITICAL: Core matching algorithm needs major revision');
            console.log('      - Review and enhance semantic matching logic');
            console.log('      - Improve category-based matching patterns');
            console.log('      - Add more comprehensive training data');
        } else if (accuracy < 80) {
            console.log('   🟡 IMPORTANT: Moderate improvements needed');
            console.log('      - Fine-tune confidence thresholds');
            console.log('      - Enhance specific category handlers');
        } else {
            console.log('   🟢 OPTIMIZATION: Fine-tuning for excellence');
            console.log('      - Address edge cases in specific categories');
            console.log('      - Optimize performance and response time');
        }
        
        // Specific category improvements
        console.log('\n   🔧 Specific Improvements:');
        
        const categoryFailures = {};
        failedTests.forEach(test => {
            if (!categoryFailures[test.category]) categoryFailures[test.category] = 0;
            categoryFailures[test.category]++;
        });
        
        Object.entries(categoryFailures)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 3)
            .forEach(([category, failures]) => {
                console.log(`   • ${category} (${failures} failures):`);
                this.getCategorySpecificRecommendations(category).forEach(rec => {
                    console.log(`     - ${rec}`);
                });
            });
        
        // Technical improvements
        console.log('\n   ⚙️ Technical Enhancements:');
        console.log('   • Implement fuzzy string matching for better similarity detection');
        console.log('   • Add contextual analysis using surrounding form elements');
        console.log('   • Integrate machine learning model for pattern recognition');
        console.log('   • Implement A/B testing for different matching strategies');
        console.log('   • Add user feedback loop for continuous improvement');
    }

    getCategorySpecificRecommendations(category) {
        const recommendations = {
            'ageTests': [
                'Add age calculation logic from date of birth',
                'Implement age range mapping algorithms',
                'Handle multiple age format inputs (year, range, generation)'
            ],
            'incomeTests': [
                'Add numerical range matching for income brackets',
                'Implement currency format normalization',
                'Add fuzzy matching for income descriptions'
            ],
            'booleanTests': [
                'Enhance yes/no pattern recognition',
                'Add preference-based boolean logic',
                'Implement contextual checkbox handling'
            ],
            'contextualTests': [
                'Add multi-field context analysis',
                'Implement role/experience correlation logic',
                'Add industry-specific pattern matching'
            ],
            'languageTests': [
                'Implement multi-language selection handling',
                'Add language code mapping (ISO 639)',
                'Support comma-separated language lists'
            ],
            'employmentTests': [
                'Add job title to industry mapping',
                'Implement employment status inference',
                'Add role-based classification'
            ]
        };
        
        return recommendations[category] || ['Add specialized handling for this category'];
    }

    getCategoryEmoji(category) {
        const emojis = {
            'countryTests': '🌍',
            'stateTests': '🗺️',
            'educationTests': '🎓',
            'employmentTests': '💼',
            'genderTests': '👤',
            'ageTests': '🎂',
            'languageTests': '🗣️',
            'incomeTests': '💰',
            'booleanTests': '☑️',
            'contextualTests': '🧠'
        };
        return emojis[category] || '📝';
    }

    async exportDetailedReport() {
        const timestamp = new Date().toISOString();
        const report = {
            timestamp,
            summary: {
                overallAccuracy: this.results.overallSummary.overallPassRate,
                totalTests: this.results.overallSummary.totalTests,
                totalPassed: this.results.overallSummary.totalPassed,
                totalFailed: this.results.overallSummary.totalTests - this.results.overallSummary.totalPassed
            },
            categoryBreakdown: this.results.unitTests.categoryBreakdown,
            failedTests: this.results.unitTests.failedTests,
            performance: {
                averageTime: this.results.performanceTests?.summary?.averageDuration || 'N/A',
                navigationAccuracy: Math.round((this.results.navigationTests.summary.passed/this.results.navigationTests.summary.total)*100)
            },
            recommendations: this.generateRecommendationsObject()
        };
        
        const filename = `gemini-detailed-report-${timestamp.split('T')[0]}.json`;
        await fs.writeFile(filename, JSON.stringify(report, null, 2));
        
        console.log(`\n💾 === REPORT EXPORTED ===`);
        console.log(`   📄 Detailed report saved to: ${filename}`);
        console.log(`   📊 Report includes: accuracy metrics, failure analysis, recommendations`);
    }

    generateRecommendationsObject() {
        const accuracy = this.results.overallSummary.overallPassRate;
        return {
            priority: accuracy < 60 ? 'CRITICAL' : accuracy < 80 ? 'HIGH' : 'MEDIUM',
            immediateActions: [
                'Review failed test cases',
                'Enhance semantic matching algorithms',
                'Implement category-specific handlers',
                'Add more comprehensive test coverage'
            ],
            technicalImprovements: [
                'Implement fuzzy string matching',
                'Add contextual form analysis',
                'Integrate ML-based pattern recognition',
                'Add user feedback mechanisms'
            ],
            dataImprovements: [
                'Expand training dataset',
                'Add more edge case examples',
                'Include diverse form formats',
                'Add real-world test scenarios'
            ]
        };
    }
}

// Run the analysis
async function main() {
    const analyzer = new GeminiAccuracyAnalyzer();
    try {
        await analyzer.analyzeAccuracy();
        console.log('\n✨ Analysis complete! Check the exported report for detailed insights.');
    } catch (error) {
        console.error('❌ Analysis failed:', error);
    }
}

main().catch(console.error);
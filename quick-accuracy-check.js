// Quick GEMINI Model Accuracy Check
import { FormFillTester } from './tests/form-fill-tests.js';

async function quickAccuracyCheck() {
    console.log('⚡ Quick GEMINI Accuracy Check\n');
    
    const tester = new FormFillTester();
    const results = await tester.runAllTests();
    
    const accuracy = results.summary.passRate;
    const status = accuracy >= 80 ? '🟢 EXCELLENT' : accuracy >= 60 ? '🟡 GOOD' : '🔴 NEEDS WORK';
    
    console.log(`${status} - Overall Accuracy: ${accuracy}%`);
    console.log(`📊 ${results.summary.passed}/${results.summary.totalTests} tests passed\n`);
    
    // Show top performing and problematic categories
    const categories = Object.entries(results.categoryBreakdown)
        .sort(([,a], [,b]) => b.passRate - a.passRate);
    
    console.log('🏆 Best Performing:');
    categories.slice(0, 3).forEach(([name, stats]) => {
        console.log(`   ${stats.passRate >= 80 ? '🟢' : '🟡'} ${name}: ${stats.passRate}%`);
    });
    
    console.log('\n🔧 Needs Attention:');
    categories.slice(-3).forEach(([name, stats]) => {
        console.log(`   ${stats.passRate < 50 ? '🔴' : '🟡'} ${name}: ${stats.passRate}%`);
    });
    
    if (accuracy < 70) {
        console.log('\n⚠️ Recommendation: Run full analysis with analyze-gemini-accuracy.js');
    }
}

quickAccuracyCheck().catch(console.error);
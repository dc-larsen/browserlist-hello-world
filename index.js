const browserlist = require('browserlist');

console.log('🌎 Hello World - Browserlist Demo!');
console.log('=====================================');

try {
    // Get browser list from the browserlist package
    const browsers = browserlist.getBrowserList();

    console.log('📋 Browser List:');
    if (Array.isArray(browsers) && browsers.length > 0) {
        browsers.forEach((browser, index) => {
            console.log(`  ${index + 1}. ${browser}`);
        });
        console.log(`\n✅ Total browsers found: ${browsers.length}`);
    } else {
        console.log('  📝 Browser list is empty or not an array');
        console.log('  🔍 Raw response:', browsers);
    }

    console.log('\n🎉 Demo completed successfully!');
    console.log('💡 This demonstrates the browserlist package functionality');

} catch (error) {
    console.error('❌ Error occurred while getting browser list:');
    console.error(error.message);
    console.error('\nStack trace:');
    console.error(error.stack);
}

console.log('\n🚀 Thank you for using browserlist-hello-world!');
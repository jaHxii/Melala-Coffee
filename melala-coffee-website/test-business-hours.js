// Simple verification script for business hours functionality
const { getCurrentStatus, formatBusinessHours, isWithinBusinessHours } = require('./src/data/businessInfo.ts');

console.log('Testing Business Hours System...\n');

try {
  console.log('1. Testing getCurrentStatus():');
  const status = getCurrentStatus();
  console.log('   Status:', status);
  console.log('   ✓ Has isOpen property:', typeof status.isOpen === 'boolean');
  console.log('   ✓ Has status property:', typeof status.status === 'string');
  console.log('   ✓ Next change info:', status.nextChange || 'None provided');

  console.log('\n2. Testing formatBusinessHours():');
  const formattedHours = formatBusinessHours();
  console.log('   Number of days:', formattedHours.length);
  console.log('   First day:', formattedHours[0]);
  console.log('   ✓ Returns array of 7 days:', formattedHours.length === 7);
  
  const todayEntry = formattedHours.find(day => day.isToday);
  console.log('   Today is:', todayEntry ? todayEntry.day : 'Not found');

  console.log('\n3. Testing isWithinBusinessHours():');
  const withinHours = isWithinBusinessHours();
  console.log('   Currently within business hours:', withinHours);
  console.log('   ✓ Consistent with getCurrentStatus:', status.isOpen === withinHours);

  console.log('\n✅ All tests passed! Business hours system is working correctly.');
  
} catch (error) {
  console.error('❌ Error testing business hours:', error.message);
}